import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/sections/PageIntro';
import { Reveal } from '@/components/motion/Reveal';
import { isLocale, type Locale } from '@/config/site';
import { pageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale: raw } = await params; if (!isLocale(raw)) return {}; const t = await getTranslations({ locale: raw, namespace: 'privacy' }); return pageMetadata({ locale: raw as Locale, pathname: '/privacy', title: t('title'), description: t('intro') }); }
export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const locale = raw as Locale; const t = await getTranslations('privacy'); const sections = t.raw('sections') as Array<{ title: string; text: string }>; return <><PageIntro locale={locale} eyebrow={locale === 'ar' ? 'الخصوصية' : 'Privacy'} title={t('title')} intro={t('intro')} /><section className="privacy-index section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}>{sections.map((section, index) => <Reveal key={section.title} delay={index * .04}><article><span className="privacy-index__number">0{index + 1}</span><div><h2>{section.title}</h2><p>{section.text}</p></div></article></Reveal>)}</section></>; }
