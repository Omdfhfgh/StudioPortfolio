import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages } from 'next-intl/server';
import { cookies } from 'next/headers';
import { NextIntlClientProvider } from 'next-intl';
import { isLocale, locales, site, type Locale } from '@/config/site';
import { THEME_COOKIE, parseTheme } from '@/lib/theme';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/motion/Preloader';
import { ScrollProgress } from '@/components/motion/ScrollProgress';
import '@/styles/globals.css';

const tagline = {
  en: 'Design and development studio',
  ar: 'استوديو تصميم وتطوير رقمي',
} as const;

const description = {
  en: 'Kodar is an independent design and development studio. Websites, applications and digital products, built with care.',
  ar: 'كودر استوديو مستقل للتصميم والتطوير. مواقع وتطبيقات ومنتجات رقمية تُبنى بعناية.',
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params;
  const locale: Locale = isLocale(raw) ? raw : 'en';
  const name = site.name[locale];
  return {
    metadataBase: new URL(site.url),
    title: { default: `${name} — ${tagline[locale]}`, template: `%s — ${name}` },
    description: description[locale],
    applicationName: name,
    icons: {
      icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }, { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }],
      shortcut: '/favicon.svg',
      apple: '/icons/apple-touch-icon.png',
    },
  };
}

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  return <html lang={locale} dir={dir} data-theme={theme} data-scroll-behavior="smooth"><body><NextIntlClientProvider messages={messages} locale={locale}><div id="top" className="site-shell" data-locale={locale}><Preloader /><ScrollProgress /><Header locale={locale} theme={theme} /><main id="main">{children}</main><Footer locale={locale} /></div></NextIntlClientProvider></body></html>;
}
