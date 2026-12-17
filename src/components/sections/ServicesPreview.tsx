import { ArrowUpRight, PenTool, Smartphone, Boxes, Monitor, Layers, Code2 } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';
import { services } from '@/content/services';
import { Reveal, Rule } from '@/components/motion/Reveal';
import { serviceText } from '@/content/services';

const icons = { web: Layers, mobile: Smartphone, backend: Code2, desktop: Monitor, design: PenTool, product: Boxes } as const;
export async function ServicesPreview({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  return <section className="services-preview section section--warm" dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="services-preview-title"><div className="shell"><div className="section-heading"><p className="eyebrow">{t('servicesLabel')}</p><Rule /><span className="section-number">02</span></div><div className="services-preview__top"><h2 id="services-preview-title" className="section-title">{t('servicesTitle')}</h2><Link href="/services" className="text-link">{t('servicesLink')} <ArrowUpRight size={15} aria-hidden="true" /></Link></div><div className="service-list">{services.slice(0, 4).map((service, index) => { const Icon = icons[service.icon]; const copy = serviceText(service, locale); return <Reveal key={service.id} delay={index * 0.04}><Link href="/services" className="service-row"><span className="service-row__number">0{index + 1}</span><span className="service-row__icon"><Icon size={21} strokeWidth={1.25} aria-hidden="true" /></span><span className="service-row__title">{copy.title}</span><span className="service-row__description">{copy.description}</span><ArrowUpRight className="service-row__arrow" size={19} strokeWidth={1.4} aria-hidden="true" /></Link></Reveal>; })}</div></div></section>;
}
