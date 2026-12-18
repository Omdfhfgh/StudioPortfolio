import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Hero } from '@/components/sections/Hero';
import { Marquee } from '@/components/sections/Marquee';
import { HeroStrip } from '@/components/sections/HeroStrip';
import { StudioIntro } from '@/components/sections/StudioIntro';
import { ServicesPreview } from '@/components/sections/ServicesPreview';
import { TechStack } from '@/components/sections/TechStack';
import { ContactCta } from '@/components/sections/ContactCta';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import { listPublishedProjects } from '@/lib/admin/store';
import { pageMetadata, organizationJsonLd } from '@/lib/metadata';
import { isLocale, type Locale } from '@/config/site';
import { notFound } from 'next/navigation';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await params; if (!isLocale(raw)) return {};
  const t = await getTranslations({ locale: raw, namespace: 'home' });
  return pageMetadata({ locale: raw as Locale, pathname: '/', title: `${t('line1')} ${t('line2')}`, description: t('intro') });
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const locale = raw as Locale; const t = await getTranslations('home'); const projects = await listPublishedProjects();
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }} /><Hero locale={locale} /><HeroStrip locale={locale} project={(projects.find((project) => project.featured) ?? projects[0])!} /><Marquee locale={locale} /><section id="selected-work" className="work-preview section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="selected-work-title"><div className="section-heading"><p className="eyebrow">{t('selected')}</p><div className="rule" aria-hidden="true" /><span className="section-number">00</span></div><div className="work-preview__intro"><h2 id="selected-work-title" className="section-title">{t('selectedTitle')}</h2><p className="body-copy">{t('selectedIntro')}</p></div><div className="preview-grid">{projects.filter((project) => project.featured).map((project, index) => <ProjectCard key={project.id} project={project} locale={locale} index={index} />)}</div></section><StudioIntro locale={locale} /><ServicesPreview locale={locale} /><TechStack locale={locale} /><ContactCta locale={locale} /></>;
}
