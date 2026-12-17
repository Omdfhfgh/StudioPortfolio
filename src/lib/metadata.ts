import type { Metadata } from 'next';
import type { Locale } from '@/config/site';
import { getPathname } from '@/i18n/navigation';
import { site } from '@/config/site';

export function localizedPath(locale: Locale, pathname: string) {
  return getPathname({ locale, href: pathname as never });
}

export function pageMetadata(input: {
  locale: Locale; pathname: string; title: string; description: string; image?: string; noIndex?: boolean;
}): Metadata {
  const { locale, pathname, title, description, image = '/images/share.png', noIndex = false } = input;
  const canonical = new URL(localizedPath(locale, pathname), site.url).toString();
  const imageUrl = new URL(image, site.url).toString();
  const languageAlternates: Record<string, string> = {};
  for (const alternate of ['en', 'ar'] as const) {
    languageAlternates[alternate] = new URL(localizedPath(alternate, pathname), site.url).toString();
  }
  languageAlternates['x-default'] = languageAlternates.en;
  const robots = !site.indexable || noIndex ? { index: false, follow: false } : undefined;
  return {
    metadataBase: new URL(site.url),
    title, description,
    alternates: { canonical, languages: languageAlternates },
    robots,
    openGraph: { type: 'website', title, description, url: canonical, siteName: site.name[locale], locale: locale === 'ar' ? 'ar_SA' : 'en_US', alternateLocale: [locale === 'ar' ? 'en_US' : 'ar_SA'], images: [{ url: imageUrl, width: 1200, height: 630, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [imageUrl] },
  };
}

export function organizationJsonLd() {
  const sameAs = [site.github, site.linkedin].filter(Boolean);
  return {
    '@context': 'https://schema.org', '@type': 'Organization', '@id': `${site.url}/#studio`,
    name: site.name.en, alternateName: site.name.ar, url: site.url,
    logo: site.logo ? new URL(site.logo, site.url).toString() : undefined,
    email: site.email, sameAs: sameAs.length ? sameAs : undefined,
    description: 'Kodar is an independent design and development studio building clear, useful digital products.',
  };
}

export function breadcrumbJsonLd(locale: Locale, items: Array<{ label: string; href: string }>) {
  return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.label, item: new URL(localizedPath(locale, item.href), site.url).toString() })) };
}
