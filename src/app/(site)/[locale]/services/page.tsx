import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { ArrowUpRight, PenTool, Smartphone, Boxes, Monitor, Layers, Code2 } from 'lucide-react';
import { PageIntro } from '@/components/sections/PageIntro';
import { ContactCta } from '@/components/sections/ContactCta';
import { Reveal } from '@/components/motion/Reveal';
import { Link } from '@/i18n/navigation';
import { isLocale, type Locale } from '@/config/site';
import { services, serviceText } from '@/content/services';
import { getProject } from '@/content/projects';
import { pageMetadata, breadcrumbJsonLd } from '@/lib/metadata';

const icons = { web: Layers, mobile: Smartphone, backend: Code2, desktop: Monitor, design: PenTool, product: Boxes } as const;
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> { const { locale: raw } = await params; if (!isLocale(raw)) return {}; const t = await getTranslations({ locale: raw, namespace: 'services' }); return pageMetadata({ locale: raw as Locale, pathname: '/services', title: t('title'), description: t('intro') }); }
export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) { const { locale: raw } = await params; if (!isLocale(raw)) notFound(); const locale = raw as Locale; const t = await getTranslations('services'); return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd(locale, [{ label: locale === 'ar' ? 'الرئيسية' : 'Home', href: '/' }, { label: locale === 'ar' ? 'خدماتنا' : 'Services', href: '/services' }])) }} /><PageIntro locale={locale} eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} /><section className="services-index section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="services-index__list">{services.map((service, index) => { const Icon = icons[service.icon]; const copy = serviceText(service, locale); const project = getProject(service.project); return <Reveal key={service.id} delay={index * 0.035}><article className="service-detail"><div className="service-detail__head"><span className="service-detail__number">0{index + 1}</span><span className="service-detail__icon"><Icon size={24} strokeWidth={1.2} aria-hidden="true" /></span><h2>{copy.title}</h2></div><div className="service-detail__body"><p className="service-detail__description">{copy.description}</p><div className="service-detail__deliverables"><p className="eyebrow">{t('deliverables')}</p><ul>{copy.deliverables.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul></div><div className="service-detail__tools"><p className="eyebrow">{t('technologies')}</p><ul className="tag-list">{service.technologies.map((item) => <li key={item}>{item}</li>)}</ul></div>{project && <Link className="text-link" href={`/work/${project.slug}`}>{t('example')}: {project.title[locale]} <ArrowUpRight size={15} aria-hidden="true" /></Link>}</div></article></Reveal>; })}</div><p className="service-index__note">{t('note')}</p></section><ContactCta locale={locale} /></>; }
