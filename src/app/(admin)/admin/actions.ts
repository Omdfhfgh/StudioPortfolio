'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { endSession, startSession, verifyPassword } from '@/lib/admin/auth';
import { deleteProject, listProjects, saveUpload, storageReady, upsertProject } from '@/lib/admin/store';
import { categories, projectSchema } from '@/content/projects';
import { toArabicDigits } from '@/lib/gallery';

/** Lowercase, spaces to dashes, nothing but a-z0-9 and dashes, no repeats, no edges. */
function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9\s-]/g, '').replace(/[\s-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';
}

/** A generated slug never collides with a saved one: a short numeric suffix settles it. */
async function uniqueSlug(base: string, currentId: string) {
  const taken = new Set((await listProjects()).filter((project) => project.id !== currentId).map((project) => project.slug));
  if (!taken.has(base)) return base;
  let index = 2;
  while (taken.has(`${base}-${index}`)) index += 1;
  return `${base}-${index}`;
}

const lines = (value: string) => value.split('\n').map((line) => line.trim()).filter(Boolean);
const list = (value: string) => value.split(',').map((item) => item.trim()).filter(Boolean);

export async function signInAction(formData: FormData) {
  const password = String(formData.get('password') || '');
  if (!(await verifyPassword(password))) redirect('/admin/login?error=1');
  await startSession();
  redirect('/admin');
}

export async function signOutAction() {
  await endSession();
  redirect('/admin/login');
}

export async function saveProjectAction(formData: FormData) {
  const postedId = String(formData.get('id') || '').trim();
  const typedSlug = String(formData.get('slug') || '').trim();
  const titleEn = String(formData.get('titleEn') || '');
  const slug = typedSlug || await uniqueSlug(slugify(titleEn), postedId);
  // A new project is identified by its slug, so two saves can never overwrite each other.
  const id = postedId || slug;
  const category = String(formData.get('category') || 'web');
  if (!categories.includes(category as (typeof categories)[number])) redirect('/admin?error=category');

  if (!storageReady().ok) redirect(`/admin/projects/${id}?error=storage`);

  const coverFile = formData.get('cover');
  let cover = String(formData.get('coverPath') || '');
  if (coverFile instanceof File && coverFile.size > 0) {
    if (coverFile.size > 4_000_000) redirect(`/admin/projects/${id}?error=size`);
    cover = await saveUpload(coverFile, slug);
  }
  if (!cover) redirect(`/admin/projects/${postedId || 'new'}?error=cover`);

  const galleryPaths = formData.getAll('galleryPath').map((value) => String(value)).filter(Boolean);
  const galleryFiles = formData.getAll('gallery').filter((value): value is File => value instanceof File && value.size > 0);
  const resolvedGallery: { src: string; alt: { en: string; ar: string } }[] = [];
  const titleAr = String(formData.get('titleAr') || '');
  const galleryAltText = (position: number) => ({
    en: `Image ${position} from ${titleEn}`,
    ar: `صورة من ${titleAr} (${toArabicDigits(position)})`,
  });
  for (const path of galleryPaths) resolvedGallery.push({ src: path, alt: galleryAltText(resolvedGallery.length + 1) });
  for (const file of galleryFiles) {
    if (file.size > 4_000_000) redirect(`/admin/projects/${postedId || 'new'}?error=gallery`);
    const src = await saveUpload(file, slug);
    resolvedGallery.push({ src, alt: galleryAltText(resolvedGallery.length + 1) });
  }
  const gallery = resolvedGallery.filter((item, index, all) => all.findIndex((other) => other.src === item.src) === index);
  if (gallery.length === 0) gallery.push({ src: cover, alt: { en: `${slug} cover`, ar: 'صورة الغلاف' } });

  const candidate = {
    id,
    slug,
    title: { en: String(formData.get('titleEn') || ''), ar: String(formData.get('titleAr') || '') },
    description: { en: String(formData.get('descriptionEn') || ''), ar: String(formData.get('descriptionAr') || '') },
    category,
    cover,
    gallery,
    technologies: list(String(formData.get('technologies') || '')),
    features: { en: lines(String(formData.get('featuresEn') || '')), ar: lines(String(formData.get('featuresAr') || '')) },
    overview: { en: String(formData.get('overviewEn') || ''), ar: String(formData.get('overviewAr') || '') },
    challenge: { en: String(formData.get('challengeEn') || ''), ar: String(formData.get('challengeAr') || '') },
    solution: { en: String(formData.get('solutionEn') || ''), ar: String(formData.get('solutionAr') || '') },
    contributions: { en: lines(String(formData.get('contributionsEn') || '')), ar: lines(String(formData.get('contributionsAr') || '')) },
    featured: formData.get('featured') === 'on',
    sample: formData.get('sample') === 'on',
    draft: String(formData.get('intent') || 'publish') === 'draft',
    color: String(formData.get('color') || '#E6E2D9'),
    // Nothing on the page shows these; they follow the title and the one-line description.
    seoTitle: { en: String(formData.get('seoTitleEn') || '') || String(formData.get('titleEn') || ''), ar: String(formData.get('seoTitleAr') || '') || String(formData.get('titleAr') || '') },
    seoDescription: { en: String(formData.get('seoDescriptionEn') || '') || String(formData.get('descriptionEn') || ''), ar: String(formData.get('seoDescriptionAr') || '') || String(formData.get('descriptionAr') || '') },
  };

  const parsed = projectSchema.safeParse(candidate);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    redirect(`/admin/projects/${postedId || 'new'}?error=${encodeURIComponent(first.path.join('.'))}`);
  }
  try {
    await upsertProject(parsed.data);
  } catch {
    redirect(`/admin/projects/${postedId || 'new'}?error=storage`);
  }
  revalidatePath('/', 'layout');
  redirect('/admin?saved=1');
}

export async function deleteProjectAction(formData: FormData) {
  const id = String(formData.get('id') || '');
  if (id) {
    try { await deleteProject(id); } catch {
      redirect('/admin?error=storage');
    }
  }
  revalidatePath('/', 'layout');
  redirect('/admin?deleted=1');
}
