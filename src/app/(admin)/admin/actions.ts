'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { endSession, startSession, verifyPassword } from '@/lib/admin/auth';
import { deleteProject, saveUpload, storageReady, upsertProject } from '@/lib/admin/store';
import { categories, projectSchema } from '@/content/projects';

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
  const slug = String(formData.get('slug') || '').trim();
  const id = String(formData.get('id') || slug).trim();
  const category = String(formData.get('category') || 'web');
  if (!categories.includes(category as (typeof categories)[number])) redirect('/admin?error=category');

  if (!storageReady().ok) redirect(`/admin/projects/${id}?error=storage`);

  const coverFile = formData.get('cover');
  let cover = String(formData.get('coverPath') || '');
  if (coverFile instanceof File && coverFile.size > 0) {
    if (coverFile.size > 4_000_000) redirect(`/admin/projects/${id}?error=size`);
    cover = await saveUpload(coverFile, slug);
  }
  if (!cover) cover = '/projects/forma-cover.webp';

  const gallery = [1, 2].map((index) => {
    const file = formData.get(`gallery${index}`);
    const existing = String(formData.get(`gallery${index}Path`) || '');
    return { file, existing };
  });

  const resolvedGallery: { src: string; alt: { en: string; ar: string } }[] = [];
  for (const [index, item] of gallery.entries()) {
    let src = item.existing;
    if (item.file instanceof File && item.file.size > 0) src = await saveUpload(item.file, slug);
    if (!src) continue;
    resolvedGallery.push({ src, alt: { en: `${slug} image ${index + 1}`, ar: `صورة ${index + 1}` } });
  }
  if (resolvedGallery.length < 2) resolvedGallery.push({ src: cover, alt: { en: `${slug} cover`, ar: 'صورة الغلاف' } });
  if (resolvedGallery.length < 2) resolvedGallery.push({ src: cover, alt: { en: `${slug} cover`, ar: 'صورة الغلاف' } });

  const candidate = {
    id,
    slug,
    title: { en: String(formData.get('titleEn') || ''), ar: String(formData.get('titleAr') || '') },
    description: { en: String(formData.get('descriptionEn') || ''), ar: String(formData.get('descriptionAr') || '') },
    category,
    cover,
    gallery: resolvedGallery.slice(0, 4),
    technologies: list(String(formData.get('technologies') || '')),
    features: { en: lines(String(formData.get('featuresEn') || '')), ar: lines(String(formData.get('featuresAr') || '')) },
    overview: { en: String(formData.get('overviewEn') || ''), ar: String(formData.get('overviewAr') || '') },
    challenge: { en: String(formData.get('challengeEn') || ''), ar: String(formData.get('challengeAr') || '') },
    solution: { en: String(formData.get('solutionEn') || ''), ar: String(formData.get('solutionAr') || '') },
    contributions: { en: lines(String(formData.get('contributionsEn') || '')), ar: lines(String(formData.get('contributionsAr') || '')) },
    featured: formData.get('featured') === 'on',
    sample: formData.get('sample') === 'on',
    color: String(formData.get('color') || '#E6E2D9'),
    seoTitle: { en: String(formData.get('seoTitleEn') || ''), ar: String(formData.get('seoTitleAr') || '') },
    seoDescription: { en: String(formData.get('seoDescriptionEn') || ''), ar: String(formData.get('seoDescriptionAr') || '') },
  };

  const parsed = projectSchema.safeParse(candidate);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    redirect(`/admin/projects/${id || 'new'}?error=${encodeURIComponent(`${first.path.join('.')}: ${first.message}`)}`);
  }
  try {
    await upsertProject(parsed.data);
  } catch (cause) {
    const reason = cause instanceof Error ? cause.message : 'unknown error';
    redirect(`/admin/projects/${id || 'new'}?error=${encodeURIComponent(reason.slice(0, 240))}`);
  }
  revalidatePath('/', 'layout');
  redirect('/admin?saved=1');
}

export async function deleteProjectAction(formData: FormData) {
  const id = String(formData.get('id') || '');
  if (id) {
    try { await deleteProject(id); } catch (cause) {
      const reason = cause instanceof Error ? cause.message : 'unknown error';
      redirect(`/admin?error=${encodeURIComponent(reason.slice(0, 240))}`);
    }
  }
  revalidatePath('/', 'layout');
  redirect('/admin?deleted=1');
}
