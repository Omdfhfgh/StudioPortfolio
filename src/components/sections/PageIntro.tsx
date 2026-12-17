import type { ReactNode } from 'react';
import { Reveal, Rule } from '@/components/motion/Reveal';
import type { Locale } from '@/config/site';

export function PageIntro({ eyebrow, title, intro, locale, children }: { eyebrow: string; title: string; intro: string; locale: Locale; children?: ReactNode }) {
  return <section className="page-intro shell" dir={locale === 'ar' ? 'rtl' : 'ltr'}><div className="section-heading"><p className="eyebrow">{eyebrow}</p><Rule /><span className="section-number">{children ? '02' : '01'}</span></div><Reveal><h1 className="page-title">{title}</h1></Reveal><div className="page-intro__bottom"><p className="lede">{intro}</p>{children}</div></section>;
}
