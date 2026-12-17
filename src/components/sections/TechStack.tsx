import { getTranslations } from 'next-intl/server';
import type { Locale } from '@/config/site';
import { technologyGroups } from '@/config/site';
import { Reveal, Rule } from '@/components/motion/Reveal';

export async function TechStack({ locale }: { locale: Locale }) {
  const t = await getTranslations('home');
  return <section className="tech-section section shell" dir={locale === 'ar' ? 'rtl' : 'ltr'} aria-labelledby="tech-title"><div className="section-heading"><p className="eyebrow">{t('techLabel')}</p><Rule /><span className="section-number">03</span></div><div className="tech-section__intro"><h2 id="tech-title" className="section-title">{t('techTitle')}</h2><p className="body-copy">{t('techNote')}</p></div><div className="tech-groups">{technologyGroups.map((group, index) => <Reveal key={group.en} delay={index * 0.06}><div className="tech-group"><p className="eyebrow">{locale === 'ar' ? group.ar : group.en}</p><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></div></Reveal>)}</div></section>;
}
