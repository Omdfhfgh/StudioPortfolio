import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';

export async function Hero({ locale }: { locale: Locale }) {
  const copy = await getTranslations('home');
  const t = await getTranslations('common');
  const rtl = locale === 'ar';
  return <section className="hero hero--midnight" aria-labelledby="hero-title" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="hero__glow" aria-hidden="true" />
    <div className="hero__inner shell">
      <p className="eyebrow hero__eyebrow">{copy('eyebrow')}</p>
      <h1 id="hero-title" className="display-title hero__title">
        <span className="display-title__line">{copy('line1')}</span>
        <span className="display-title__line display-title__line--accent">{copy('line2')}</span>
      </h1>
      <p className="hero__intro">{copy('intro')}</p>
      <div className="hero__actions">
        <Link className="button button--light" href="/contact"><span>{t('startProject')}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
        <Link className="button button--ghost" href="/work"><span>{t('viewWork')}</span><ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </div>
    <a className="hero__scroll" href="#featured-strip"><span>{rtl ? 'اكتشف' : 'Scroll to explore'}</span><ArrowDown size={15} aria-hidden="true" /></a>
  </section>;
}
