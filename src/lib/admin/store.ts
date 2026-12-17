import { promises as fs } from 'node:fs';
import path from 'node:path';
import { projectSchema, projects as seed, type Project } from '@/content/projects';

const file = path.join(process.cwd(), 'data', 'projects.json');

export type StorageMode = 'local' | 'github';

/**
 * Where admin-managed projects are kept.
 * `local` writes data/projects.json on the machine running the server (fine for development
 * and for a self-hosted Node deployment with a writable disk). `github` is the production path:
 * it commits the same JSON file and the uploaded images to the repository through the GitHub API.
 */
export function storageMode(): StorageMode {
  return process.env.ADMIN_STORAGE === 'github' ? 'github' : 'local';
}

export async function readStored(): Promise<Project[]> {
  try {
    const raw = await fs.readFile(file, 'utf8');
    return projectSchema.array().parse(JSON.parse(raw));
  } catch {
    return [];
  }
}

export async function listProjects(): Promise<Project[]> {
  const stored = await readStored();
  const storedIds = new Set(stored.map((project) => project.id));
  return [...seed.filter((project) => !storedIds.has(project.id)), ...stored];
}

export async function getProjectBySlug(slug: string): Promise<Project | undefined> {
  const all = await listProjects();
  return all.find((project) => project.slug === slug);
}

async function writeStored(projects: Project[]) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, `${JSON.stringify(projects, null, 2)}\n`, 'utf8');
}

export async function upsertProject(project: Project) {
  const stored = await readStored();
  const index = stored.findIndex((item) => item.id === project.id);
  if (index >= 0) stored[index] = project;
  else stored.push(project);
  await writeStored(projects__dedupe(stored));
}

export async function deleteProject(id: string) {
  const stored = await readStored();
  await writeStored(stored.filter((project) => project.id !== id));
}

function projects__dedupe(items: Project[]) {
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
  const name = `${safeSlug}-${Date.now().toString(36)}.${extension}`;
  const dir = path.join(process.cwd(), 'public', 'uploads');
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), bytes);
  return `/uploads/${name}`;
}
