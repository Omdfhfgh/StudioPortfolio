export const locales = ['en', 'ar'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);

function publicUrl(value: string | undefined, host?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== 'https:' || (host && url.hostname !== host && url.hostname !== `www.${host}`)) return undefined;
    return url.href;
  } catch { return undefined; }
}

export const site = {
  name: {
    en: process.env.NEXT_PUBLIC_STUDIO_NAME_EN || 'Studio',
    ar: process.env.NEXT_PUBLIC_STUDIO_NAME_AR || 'ستوديو',
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true',
  logo: process.env.NEXT_PUBLIC_BRAND_LOGO?.startsWith('/brand/') ? process.env.NEXT_PUBLIC_BRAND_LOGO : '/brand/official-logo.svg',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(process.env.NEXT_PUBLIC_CONTACT_EMAIL || '') ? process.env.NEXT_PUBLIC_CONTACT_EMAIL : undefined,
  whatsapp: /^\d{8,15}$/.test(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '') ? `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}` : undefined,
  linkedin: publicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL, 'linkedin.com'),
  github: publicUrl(process.env.NEXT_PUBLIC_GITHUB_URL, 'github.com'),
};

export const technologyGroups = [
  { en: 'Interfaces', ar: 'الواجهات', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { en: 'Applications', ar: 'التطبيقات', items: ['React Native', 'Flutter', 'Electron'] },
  { en: 'Behind the scenes', ar: 'البنية الخلفية', items: ['Node.js', 'PostgreSQL', 'REST APIs', 'Docker'] },
];
