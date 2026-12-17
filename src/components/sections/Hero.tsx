'use client';

import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';

export function Hero({ locale }: { locale: Locale }) {
  const copy = useTranslations('home');
  const t = useTranslations('common');
  const reduced = useReducedMotion();
  const rtl = locale === 'ar';
  return <section className="hero shell" aria-labelledby="hero-title" dir={rtl ? 'rtl' : 'ltr'}>
    <div className="hero__copy">
      <motion.p className="eyebrow" initial={reduced ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.1 }}>{copy('eyebrow')}</motion.p>
      <h1 id="hero-title" className="display-title"><span className="display-title__line">{copy('line1')}</span><span className="display-title__line display-title__line--indent">{copy('line2')}</span></h1>
      <motion.div className="hero__bottom" initial={reduced ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.5, delay: reduced ? 0 : 0.25 }}>
        <p className="hero__intro">{copy('intro')}</p>
        <div className="hero__actions"><Link className="button button--dark" href="/work"><span>{t('viewWork')}</span><ArrowUpRight size={16} aria-hidden="true" /></Link><Link className="text-link" href="/contact">{t('talk')} <ArrowUpRight size={15} aria-hidden="true" /></Link></div>
      </motion.div>
    </div>
    <motion.div className="hero-art" aria-hidden="true" initial={reduced ? false : { opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduced ? 0 : 0.75, delay: reduced ? 0 : 0.12 }}>
      <div className="hero-art__frame"><div className="hero-art__ring hero-art__ring--one" /><div className="hero-art__ring hero-art__ring--two" /><div className="hero-art__core"><span>02</span><i /></div><div className="hero-art__axis hero-art__axis--x" /><div className="hero-art__axis hero-art__axis--y" /><div className="hero-art__note hero-art__note--top">{copy('visualLabel')}</div><div className="hero-art__note hero-art__note--bottom">{copy('visualSub')}</div><div className="hero-art__dot hero-art__dot--a" /><div className="hero-art__dot hero-art__dot--b" /></div>
    </motion.div>
    <a className="hero__scroll" href="#selected-work"><span>{locale === 'ar' ? 'اكتشف' : 'Scroll to explore'}</span><ArrowDown size={15} aria-hidden="true" /></a>
  </section>;
}
