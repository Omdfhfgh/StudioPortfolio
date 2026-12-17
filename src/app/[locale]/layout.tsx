import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getMessages } from 'next-intl/server';
import { NextIntlClientProvider } from 'next-intl';
import { isLocale, locales, site, type Locale } from '@/config/site';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Preloader } from '@/components/motion/Preloader';
import '@/styles/globals.css';

export const metadata: Metadata = { metadataBase: new URL(site.url), title: { default: 'Studio — Thoughtful design. Considered code.', template: '%s — Studio' }, description: 'An independent digital studio for considered design and software engineering.', icons: { icon: '/favicon.svg', shortcut: '/favicon.svg', apple: '/favicon.svg' } };

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function LocaleLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const messages = await getMessages();
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  return <html lang={locale} dir={dir} data-scroll-behavior="smooth"><body><NextIntlClientProvider messages={messages} locale={locale}><div id="top" className="site-shell" data-locale={locale}><Preloader /><Header locale={locale} /><main id="main">{children}</main><Footer locale={locale} /></div></NextIntlClientProvider></body></html>;
}
