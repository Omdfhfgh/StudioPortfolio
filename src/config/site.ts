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

// Egyptian mobile numbers are entered locally (0XXXXXXXXXX) and dialled internationally.
function international(local: string) {
  const digits = local.replace(/\D/g, '');
  if (digits.startsWith('20')) return `+${digits}`;
  return `+20${digits.replace(/^0+/, '')}`;
}

const phoneNumbers = (process.env.NEXT_PUBLIC_CONTACT_PHONES || '01155284244,01030270143')
  .split(',')
  .map((value) => value.trim())
  .filter(Boolean);

export type Phone = { local: string; intl: string; display: string; wa: string };

export const phones: Phone[] = phoneNumbers.map((local) => {
  const intl = international(local);
  const digits = intl.replace(/\D/g, '');
  const display = `${intl.slice(0, 3)} ${digits.slice(2, 5)} ${digits.slice(5, 8)} ${digits.slice(8)}`;
  return { local, intl, display, wa: `https://wa.me/${digits}` };
});

const email = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'techkodar@gmail.com').trim();

export const site = {
  name: {
    en: process.env.NEXT_PUBLIC_STUDIO_NAME_EN || 'Kodar',
    ar: process.env.NEXT_PUBLIC_STUDIO_NAME_AR || 'كودر',
  },
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  indexable: process.env.NEXT_PUBLIC_SITE_INDEXABLE === 'true',
  logo: process.env.NEXT_PUBLIC_BRAND_LOGO?.startsWith('/') ? process.env.NEXT_PUBLIC_BRAND_LOGO : '/brand/kodar-mark.svg',
  email,
  emailHref: `mailto:${email}`,
  phones,
  whatsapp: phones[0]?.wa,
  linkedin: publicUrl(process.env.NEXT_PUBLIC_LINKEDIN_URL, 'linkedin.com'),
  github: publicUrl(process.env.NEXT_PUBLIC_GITHUB_URL, 'github.com'),
};

export const technologyGroups = [
  { en: 'Interfaces', ar: 'الواجهات', items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { en: 'Applications', ar: 'التطبيقات', items: ['React Native', 'Flutter', 'Electron'] },
  { en: 'Behind the scenes', ar: 'البنية الخلفية', items: ['Node.js', 'PostgreSQL', 'REST APIs', 'Docker'] },
];
