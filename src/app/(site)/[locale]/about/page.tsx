import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { PageIntro } from '@/components/sections/PageIntro';
import { ContactCta } from '@/components/sections/ContactCta';
import { Reveal, Rule } from '@/components/motion/Reveal';
import { isLocale, type Locale } from '@/config/site';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale: raw } = await params; if (!isLocale(raw)) return {}; const t = await getTranslations({ locale: raw, namespace: 'about' }); return pageMetadata({ locale: raw as Locale, pathname: '/about', title: t('title').replace(/\\n/g, ' '), description: t('intro') }); }
export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const dir = locale === 'ar' ? 'rtl' : 'ltr';
  const t = await getTranslations('about');
  const principles = t.raw('principles') as Array<{ title: string; body: string }>;
  const steps = t.raw('steps') as Array<{ title: string; text: string }>;
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(locale, [{ label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' }, { label: locale === 'ar' ? 'عن الاستوديو' : 'About', href: '/about' }])) }} />
    <PageIntro locale={locale} eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
    <section className="manifesto section shell" dir={dir}>
      <Reveal><p className="manifesto__quote">{t('manifesto')}</p></Reveal><div className="manifesto__text"><p>{t('philosophy')}</p></div>
    </section>
    <section className="about-facts section section--warm" dir={dir}>
      <div className="shell about-facts__grid"><div><p className="eyebrow">{t('missionTitle')}</p><h2 className="section-title">{t('mission')}</h2></div><div><p className="eyebrow">{t('visionTitle')}</p><h2 className="section-title section-title--small">{t('vision')}</h2></div></div>
    </section>
    <section className="principles section shell" dir={dir}>
      <div className="section-heading"><p className="eyebrow">{t('principlesLabel')}</p><Rule /><span className="section-number">01</span></div>
      <h2 className="section-title">{t('principlesTitle')}</h2>
      <div className="principles__grid">{principles.map((item, index) => <Reveal key={item.title} delay={index * .04}><article><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p></article></Reveal>)}</div>
    </section>
    <section className="workflow section section--blue" dir={dir}>
      <div className="shell">
        <div className="section-heading"><p className="eyebrow">{t('workflowLabel')}</p><Rule /><span className="section-number">02</span></div>
        <h2 className="section-title">{t('workflowTitle')}</h2>
        <ol className="workflow__list">{steps.map((step, index) => <Reveal as="li" key={step.title} delay={index * .04}><span>0{index + 1}</span><div><h3>{step.title}</h3><p>{step.text}</p></div></Reveal>)}</ol>
      </div>
    </section>
    <section className="quality section shell" dir={dir}><div><p className="eyebrow">{t('qualityTitle')}</p></div><p className="quality__text">{t('quality')}</p></section>
    <ContactCta locale={locale} />
  </>;
}
