import { promises as fs } from 'node:fs';
import { randomUUID } from 'node:crypto';
import path from 'node:path';
import { projectSchema, projects as seed, type Project } from '@/content/projects';
import { githubConfigured, githubRawUrl, githubReadText, githubWrite, missingGithubEnv } from '@/lib/admin/github';

const file = path.join(process.cwd(), 'data', 'projects.json');
const repoPath = 'data/projects.json';
const removedFile = path.join(process.cwd(), 'data', 'removed.json');
const removedRepoPath = 'data/removed.json';

export type StorageMode = 'local' | 'github';

/**
 * Where admin-managed projects are kept.
 * `local` writes data/projects.json on the machine running the server (development, or a
 * self-hosted Node deployment with a writable disk). `github` is the production path on Vercel:
 * it commits the same JSON file and the uploaded images to the repository through the GitHub API.
 */
export function storageMode(): StorageMode {
  return process.env.ADMIN_STORAGE === 'github' ? 'github' : 'local';
}

/** True when the configured storage can actually save. Surfaced in the admin UI. */
export function storageReady(): { ok: boolean; message?: string } {
  if (storageMode() === 'local') return { ok: true };
  if (githubConfigured()) return { ok: true };
  const missing = missingGithubEnv();
  return { ok: false, message: `Saving is switched off: project storage is set to GitHub but ${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} not set. Add ${missing.join(' and ')} to the environment (Contents read and write on the repository) and reload this page. Nothing you save now would be kept.` };
}

export async function readStored(): Promise<Project[]> {
  try {
    if (storageMode() === 'github') {
      const raw = await githubReadText(repoPath);
      if (!raw) return [];
      return projectSchema.array().parse(JSON.parse(raw));
    }
    const raw = await fs.readFile(file, 'utf8');
    return projectSchema.array().parse(JSON.parse(raw));
  } catch {
    return [];
  }
}

/** Ids removed from the admin. Seed projects live in code, so a removal is remembered here. */
export async function readRemoved(): Promise<string[]> {
  try {
    const raw = storageMode() === 'github' ? await githubReadText(removedRepoPath) : await fs.readFile(removedFile, 'utf8');
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

async function writeRemoved(ids: string[], message: string) {
  const body = `${JSON.stringify([...new Set(ids)], null, 2)}\n`;
  if (storageMode() === 'github') {
    await githubWrite(removedRepoPath, body, message);
    return;
  }
  await fs.mkdir(path.dirname(removedFile), { recursive: true });
  await fs.writeFile(removedFile, body, 'utf8');
}

export async function listProjects(): Promise<Project[]> {
  const stored = await readStored();
  const removed = new Set(await readRemoved());
  const storedIds = new Set(stored.map((project) => project.id));
  return [...seed.filter((project) => !storedIds.has(project.id) && !removed.has(project.id)), ...stored.filter((project) => !removed.has(project.id))];
}

/** Everything the public site may show: drafts stay out until they are published. */
export async function listPublishedProjects(): Promise<Project[]> {
  return (await listProjects()).filter((project) => project.draft !== true);
}

export async function getPublishedProjectBySlug(slug: string): Promise<Project | undefined> {
  return (await listPublishedProjects()).find((project) => project.slug === slug);
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const all = await listProjects();
  return all.find((project) => project.slug === slug);
}

async function writeStored(projects: Project[], message: string) {
  const body = `${JSON.stringify(projects, null, 2)}\n`;
  if (storageMode() === 'github') {
    await githubWrite(repoPath, body, message);
    return;
  }
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, body, 'utf8');
}

export async function upsertProject(project: Project) {
  const stored = await readStored();
  const removed = await readRemoved();
  if (removed.includes(project.id)) await writeRemoved(removed.filter((id) => id !== project.id), `admin: restore project ${project.id}`);
  const index = stored.findIndex((item) => item.id === project.id);
  const isNew = index < 0;
  if (isNew) stored.push(project);
  else stored[index] = project;
  await writeStored(dedupe(stored), `admin: ${isNew ? 'add' : 'update'} project ${project.slug}`);
}

export async function deleteProject(id: string) {
  const stored = await readStored();
  await writeStored(stored.filter((project) => project.id !== id), `admin: remove project ${id}`);
  const removed = await readRemoved();
  if (!removed.includes(id)) await writeRemoved([...removed, id], `admin: hide project ${id}`);
}

function dedupe(items: Project[]) {
  const seen = new Set<string>();
  return items.filter((item) => {
    if (seen.has(item.id)) return false;
    seen.add(item.id);
    return true;
  });
}

export async function saveUpload(file: File, slug: string): Promise<string> {
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = (file.name.split('.').pop() || 'webp').toLowerCase().replace(/[^a-z0-9]/g, '');
  const safeSlug = slug.replace(/[^a-z0-9-]/g, '') || 'project';
  const name = `${safeSlug}-${randomUUID().slice(0, 8)}.${extension}`;
  if (storageMode() === 'github') {
    await githubWrite(`public/uploads/${name}`, bytes, `admin: upload ${name}`);
    return githubRawUrl(`public/uploads/${name}`);
  }
  const dir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), bytes);
  return `/uploads/${name}`;
}
