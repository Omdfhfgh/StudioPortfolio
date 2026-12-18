import type { Locale } from '@/config/site';

const arabicDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
export function toArabicDigits(value: number) {
  return String(value).split('').map((digit) => arabicDigits[Number(digit)] ?? digit).join('');
}

/**
 * A gallery image's description. Saved descriptions win, except the ones the old save path
 * generated from the slug: those read as an internal identifier, so they are replaced with
 * the project title and the image's position.
 */
export function galleryAlt(
  project: { slug: string; title: Record<Locale, string>; gallery: { alt: Record<Locale, string> }[] },
  index: number,
  locale: Locale,
) {
  const stored = project.gallery[index]?.alt?.[locale]?.trim() ?? '';
  if (stored && !stored.includes(project.slug)) return stored;
  return locale === 'ar'
    ? `صورة من ${project.title.ar} (${toArabicDigits(index + 1)})`
    : `Image ${index + 1} from ${project.title.en}`;
}
