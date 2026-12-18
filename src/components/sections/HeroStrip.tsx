import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/i18n/navigation';
import type { Project } from '@/content/projects';
import { isRuntimeImage } from '@/lib/images';
import type { Locale } from '@/config/site';

export async function HeroStrip({ locale, project }: { locale: Locale; project: Project }) {
  const t = await getTranslations('common');
  const categories = await getTranslations('categories');
  const rtl = locale === 'ar';
  return <Link href={`/work/${project.slug}`} id="featured-strip" className="feature-strip" aria-label={`${t('viewProject')} — ${project.title[locale]}`}>
    <div className="feature-strip__media">
      <Image src={project.cover} unoptimized={isRuntimeImage(project.cover)} alt={(project.gallery[0]?.alt[locale] ?? project.title[locale])} fill priority sizes="100vw" className="feature-strip__image" />
      <span className="feature-strip__shade" aria-hidden="true" />
      <div className="feature-strip__caption" dir={rtl ? 'rtl' : 'ltr'}>
        <div className="feature-strip__meta">
          <p className="feature-strip__kicker">{categories(project.category)}{project.sample ? ` · ${t('sample')}` : ''}</p>
          <p className="feature-strip__title">{project.title[locale]}</p>
        </div>
        <span className="feature-strip__go">{t('viewProject')} <ArrowUpRight size={16} aria-hidden="true" /></span>
      </div>
    </div>
  </Link>;
}
