import { ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';
import { Reveal, Rule } from '@/components/motion/Reveal';

export async function StudioIntro({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  return <section className="intro-section section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="intro-title"><div className="section-heading"><p className="eyebrow">{t('studioLabel')}</p><Rule /><span className="section-number">01</span></div><div className="intro-section__grid"><Reveal><h2 id="intro-title" className="section-title section-title--large">{t('studioTitle')}</h2></Reveal><Reveal delay={0.08} className="intro-section__body"><p className="lede">{t('studioText')}</p><Link href="/about" className="text-link">{t('studioLink')} <ArrowUpRight size={15} aria-hidden="true" /></Link></Reveal></div></section>;
}
