import Image from 'next/image';
import { ArrowDown, ArrowUpLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Locale } from '@/config/site';
import type { Project } from '@/content/projects';
import { ProjectGallery } from '@/components/portfolio/ProjectGallery';
import { Reveal, Rule } from '@/components/motion/Reveal';

export async function CaseStudy({ project, locale, related }: { project: Project; locale: Locale; related?: Project }) {
  const t = await getTranslations('common');
  const categories = await getTranslations('categories');
  const rtl = locale === 'ar';
  const copy = (key: 'overview' | 'challenge' | 'solution') => project[key][locale];
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;
  return <article className="case-study" dir={rtl ? 'rtl' : 'ltr'}>
    <header className="case-hero shell"><div className="case-hero__copy"><Link href="/work" className="back-link"><ArrowUpLeft size={15} aria-hidden="true" /> {t('back')}</Link><p className="eyebrow">{categories(project.category)} <span>·</span> {project.sample ? t('sample') : project.publishedAt}</p><h1 className="case-hero__title">{project.title[locale]}</h1><p className="case-hero__intro">{project.description[locale]}</p></div><div className="case-hero__image"><Image src={project.cover} width={1440} height={900} priority alt={project.gallery[0].alt[locale]} sizes="(max-width: 900px) 100vw, 58vw" /></div><a href="#case-overview" className="case-hero__scroll"><span>{locale === 'ar' ? 'استكشف القصة' : 'Explore the story'}</span><ArrowDown size={15} aria-hidden="true" /></a></header>
    <section id="case-overview" className="case-overview shell"><div className="case-overview__label"><p className="eyebrow">{t('overview')}</p><Rule /></div><Reveal><p className="case-overview__text">{copy('overview')}</p></Reveal></section>
    <section className="case-narrative shell"><div className="case-narrative__item"><p className="eyebrow">01 / {t('challenge')}</p><p>{copy('challenge')}</p></div><div className="case-narrative__item"><p className="eyebrow">02 / {t('solution')}</p><p>{copy('solution')}</p></div></section>
    <section className="case-features section section--warm"><div className="shell"><div className="section-heading"><p className="eyebrow">{t('features')}</p><Rule /><span className="section-number">03</span></div><div className="case-features__grid"><h2 className="section-title">{locale === 'ar' ? 'مصمّم\nللاستخدام.' : 'Made for\nreal use.'}</h2><ul className="feature-list">{project.features[locale].map((feature, index) => <Reveal as="li" key={feature} delay={index * 0.05}><span>0{index + 1}</span>{feature}</Reveal>)}</ul></div></div></section>
    <section className="case-gallery section shell"><div className="section-heading"><p className="eyebrow">{t('gallery')}</p><Rule /><span className="section-number">04</span></div><ProjectGallery project={project} locale={locale} /></section>
    <section className="case-stack section shell"><div className="case-stack__copy"><p className="eyebrow">{t('technologies')}</p><h2 className="section-title">{locale === 'ar' ? 'اختيارات\nمدروسة.' : 'Considered\nchoices.'}</h2></div><div><p className="body-copy">{project.sample ? (locale === 'ar' ? 'هذه اختيارات تقنية مقترحة لهذا النموذج. يحدد المشروع الفعلي التقنيات النهائية بعد فهم متطلباته.' : 'These are proposed technical choices for this concept. A real project would determine its final stack after its requirements are understood.') : ''}</p><ul className="case-tech-list">{project.technologies.map((item) => <li key={item}>{item}</li>)}</ul></div></section>
    <section className="case-contribution section section--blue"><div className="shell"><div className="section-heading"><p className="eyebrow">{t('contribution')}</p><Rule /><span className="section-number">05</span></div><div className="case-contribution__grid"><h2 className="section-title">{locale === 'ar' ? 'فكرة،\nبكل تفاصيلها.' : 'A thought,\nfully formed.'}</h2><ul className="contribution-list">{project.contributions[locale].map((item) => <li key={item}><span aria-hidden="true">✳</span>{item}</li>)}</ul></div></div></section>
    <section className="case-links shell">{project.liveUrl || project.githubUrl || project.documentationUrl ? <div className="case-links__list">{project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">{t('demo')} <ExternalLink size={15} aria-hidden="true" /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">{t('source')} <ExternalLink size={15} aria-hidden="true" /></a>}{project.documentationUrl && <a href={project.documentationUrl} target="_blank" rel="noopener noreferrer">{t('documentation')} <ExternalLink size={15} aria-hidden="true" /></a>}</div> : <p className="case-links__pending">{t('linksPending')}</p>}</section>
    {related && <section className="next-project shell"><div><p className="eyebrow">{t('next')}</p><h2>{related.title[locale]}</h2><p>{related.description[locale]}</p></div><Link href={`/work/${related.slug}`} className="next-project__image"><Image src={related.cover} alt={related.gallery[0].alt[locale]} width={1440} height={900} sizes="(max-width: 650px) 100vw, 42vw" /><Arrow size={20} aria-hidden="true" /></Link></section>}
  </article>;
}
