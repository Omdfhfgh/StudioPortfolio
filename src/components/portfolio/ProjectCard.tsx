import Image from 'next/image';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { Project } from '@/content/projects';
import { isRuntimeImage } from '@/lib/images';
import type { Locale } from '@/config/site';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Reveal } from '@/components/motion/Reveal';

export function ProjectCard({ project, locale, index = 0 }: { project: Project; locale: Locale; index?: number }) {
  const t = useTranslations('common');
  const categories = useTranslations('categories');
  const rtl = locale === 'ar';
  const Arrow = rtl ? ArrowUpLeft : ArrowUpRight;
  const primary = project.gallery.at(0) ?? { src: project.cover, alt: project.title };
  return <Reveal className={`project-card project-card--${index % 3}`} delay={(index % 3) * 0.055}>
    <Link href={`/work/${project.slug}`} className="project-card__link">
      <div className="project-card__image" style={{ '--project-color': project.color } as React.CSSProperties}>
        <Image src={project.cover} unoptimized={isRuntimeImage(project.cover)} width={1440} height={900} alt={project.title[locale]} sizes="(max-width: 680px) 100vw, (max-width: 1060px) 50vw, 43vw" className="project-card__cover" />
        <span className="project-card__go" aria-hidden="true"><Arrow size={19} strokeWidth={1.5} /></span>
        {project.sample && <span className="project-card__sample">{t('sample')}</span>}
      </div>
      <div className="project-card__meta"><div><p className="project-card__category">{categories(project.category)}</p><h3 dir={rtl ? 'rtl' : 'ltr'}>{project.title[locale]}</h3><p className="project-card__description" dir={rtl ? 'rtl' : 'ltr'}>{project.description[locale]}</p></div><Arrow className="project-card__arrow" aria-hidden="true" size={18} strokeWidth={1.5} /></div>
      {project.technologies.length > 0 && <ul className="tag-list" aria-label={t('technologies')}>{project.technologies.slice(0, 3).map((tech) => <li key={tech}>{tech}</li>)}</ul>}
    </Link>
  </Reveal>;
}
