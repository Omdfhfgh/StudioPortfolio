import { ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';

export async function ContactCta({ locale }: { locale: Locale }) {
  const t = await getTranslations('cta');
  return <section className="cta-section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="cta-section__inner"><p className="eyebrow">{t('eyebrow')}</p><h2 className="cta-section__title">{t('title')}</h2><div className="cta-section__bottom"><p>{t('text')}</p><Link className="button button--light" href="/contact"><span>{t('button')}</span><ArrowUpRight size={16} aria-hidden="true" /></Link></div><span className="cta-section__glyph" aria-hidden="true">✳</span></div></section>;
}
