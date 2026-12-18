import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/sections/PageIntro';
import { ProjectGrid } from '@/components/portfolio/ProjectGrid';
import { listPublishedProjects } from '@/lib/admin/store';
import { isLocale, type Locale } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale: raw } = await params; if (!isLocale(raw)) return {}; const t = await getTranslations({ locale: raw, namespace: 'work' }); return pageMetadata({ locale: raw as Locale, pathname: '/work', title: t('title'), description: t('intro') }); }
export default async function WorkPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const locale = raw as Locale; const t = await getTranslations('work'); const projects = await listPublishedProjects(); return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(locale, [{ label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' }, { label: locale === 'ar' ? 'أعمالنا' : 'Work', href: '/work' }])) }} /><PageIntro locale={locale} eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')}><span className="page-intro__note">{t('notice')}</span></PageIntro><section className="work-index section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}><ProjectGrid projects={projects} locale={locale} /></section></>; }
