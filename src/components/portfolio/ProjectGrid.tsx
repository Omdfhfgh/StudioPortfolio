'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useMemo, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Project } from '@/content/projects';
import { ProjectCard } from '@/components/portfolio/ProjectCard';
import type { Locale } from '@/config/site';
import { categories } from '@/content/projects';

export function ProjectGrid({ projects, locale }: { projects: Project[]; locale: Locale }) {
  const t = useTranslations('common');
  const category = useTranslations('categories');
  const reduced = useReducedMotion();
  const [selected, setSelected] = useState<string>('all');
  const shown = useMemo(() => selected === 'all' ? projects : projects.filter((project) => project.category === selected), [selected, projects]);
  return <>
    <div className="filter-list" role="group" aria-label={locale === 'ar' ? 'تصفية المشاريع حسب النوع' : 'Filter projects by category'}>
      <button type="button" className={`filter-button${selected === 'all' ? ' is-selected' : ''}`} aria-pressed={selected === 'all'} onClick={() => setSelected('all')}>{t('all')}<span>{projects.length.toString().padStart(2, '0')}</span></button>
      {categories.map((key) => { const count = projects.filter((project) => project.category === key).length; if (!count) return null; return <button type="button" key={key} className={`filter-button${selected === key ? ' is-selected' : ''}`} aria-pressed={selected === key} onClick={() => setSelected(key)}>{category(key)}<span>{count.toString().padStart(2, '0')}</span></button>; })}
    </div>
    <p className="sr-only" role="status" aria-live="polite">{t('projectCount', { count: shown.length })}</p>
    <div className="project-grid">
      <AnimatePresence mode="popLayout" initial={false}>
        {shown.map((project, index) => <motion.div key={project.id} layout={!reduced} initial={reduced ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, scale: 0.985 }} transition={{ duration: reduced ? 0 : 0.24 }}><ProjectCard project={project} locale={locale} index={index} /></motion.div>)}
      </AnimatePresence>
    </div>
  </>;
}
