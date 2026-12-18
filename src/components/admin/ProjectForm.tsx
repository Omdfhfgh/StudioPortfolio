import Link from 'next/link';
import type { Project } from '@/content/projects';
import { categories } from '@/content/projects';
import { saveProjectAction } from '@/app/(admin)/admin/actions';
import { adminStrings, fieldLabel } from '@/lib/admin/strings';
import type { AdminLocale } from '@/lib/admin/locale';
import { FileField } from '@/components/admin/FileField';

function Field({ label, name, value = '', textarea = false, rows = 3, required = false, hint }: { label: string; name: string; value?: string; textarea?: boolean; rows?: number; required?: boolean; hint?: string }) {
  return <div className="admin-field">
    <label htmlFor={name}>{label}{hint && <span className="admin-hint">{hint}</span>}</label>
    {textarea
      ? <textarea id={name} name={name} rows={rows} defaultValue={value} required={required} />
      : <input id={name} name={name} defaultValue={value} required={required} />}
  </div>;
}

export function ProjectForm({ project, error, locale }: { project?: Project; error?: string; locale: AdminLocale }) {
  const t = adminStrings[locale];
  const value = (key: keyof Project, side: 'en' | 'ar') => {
    if (!project) return '';
    const field = project[key];
    return typeof field === 'object' && field && side in field ? String((field as Record<string, string>)[side]) : '';
  };
  const listValue = (key: 'features' | 'contributions', side: 'en' | 'ar') => (project ? project[key][side].join('\n') : '');

  return <form className="admin-form" action={saveProjectAction}>
    {error && <p className="admin-error" role="alert">{t.rejected} {error === 'storage' ? '' : `— ${t.rejectedField}: ${fieldLabel(error, t)}`}</p>}
    <input type="hidden" name="id" value={project?.id || ''} />

    <section>
      <h2>{t.basics}</h2>
      <div className="admin-row">
        <Field label={t.slug} name="slug" value={project?.slug || ''} required hint={t.slugHint} />
        <Field label={t.category} name="category" value={project?.category || 'web'} hint={categories.join(' · ')} />
      </div>
      <div className="admin-row">
        <Field label={t.titleAr} name="titleAr" value={value('title', 'ar')} required />
        <Field label={t.titleEn} name="titleEn" value={value('title', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label={t.descriptionAr} name="descriptionAr" value={value('description', 'ar')} required />
        <Field label={t.descriptionEn} name="descriptionEn" value={value('description', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label={t.technologies} name="technologies" value={project?.technologies.join(', ') || ''} hint={t.commaSeparated} />
        <Field label={t.color} name="color" value={project?.color || '#E6E2D9'} hint={t.hex} />
      </div>
    </section>

    <section>
      <h2>{t.images}</h2>
      <div className="admin-row">
        <div><FileField id="cover" name="cover" label={t.cover} choose={t.chooseImage} empty={t.noFile} /><input type="hidden" name="coverPath" value={project?.cover || ''} /></div>
        <div><FileField id="gallery1" name="gallery1" label={t.gallery1} choose={t.chooseImage} empty={t.noFile} /><input type="hidden" name="gallery1Path" value={project?.gallery[0]?.src || ''} /></div>
        <div><FileField id="gallery2" name="gallery2" label={t.gallery2} choose={t.chooseImage} empty={t.noFile} /><input type="hidden" name="gallery2Path" value={project?.gallery[1]?.src || ''} /></div>
      </div>
    </section>

    <section>
      <h2>{t.caseStudy}</h2>
      <div className="admin-row">
        <Field label={t.overviewAr} name="overviewAr" value={value('overview', 'ar')} textarea rows={4} required />
        <Field label={t.overviewEn} name="overviewEn" value={value('overview', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label={t.challengeAr} name="challengeAr" value={value('challenge', 'ar')} textarea rows={4} required />
        <Field label={t.challengeEn} name="challengeEn" value={value('challenge', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label={t.approachAr} name="solutionAr" value={value('solution', 'ar')} textarea rows={4} required />
        <Field label={t.approachEn} name="solutionEn" value={value('solution', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label={t.featuresAr} name="featuresAr" value={listValue('features', 'ar')} textarea rows={4} hint={t.onePerLine} required />
        <Field label={t.featuresEn} name="featuresEn" value={listValue('features', 'en')} textarea rows={4} hint={t.onePerLine} required />
      </div>
      <div className="admin-row">
        <Field label={t.contributionsAr} name="contributionsAr" value={listValue('contributions', 'ar')} textarea rows={3} hint={t.onePerLine} required />
        <Field label={t.contributionsEn} name="contributionsEn" value={listValue('contributions', 'en')} textarea rows={3} hint={t.onePerLine} required />
      </div>
    </section>

    <section>
      <h2>{t.seo}</h2>
      <div className="admin-row">
        <Field label={t.seoTitleAr} name="seoTitleAr" value={value('seoTitle', 'ar')} required />
        <Field label={t.seoTitleEn} name="seoTitleEn" value={value('seoTitle', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label={t.seoDescriptionAr} name="seoDescriptionAr" value={value('seoDescription', 'ar')} textarea rows={2} required />
        <Field label={t.seoDescriptionEn} name="seoDescriptionEn" value={value('seoDescription', 'en')} textarea rows={2} required />
      </div>
      <div className="admin-row admin-checks">
        <label><input type="checkbox" name="featured" defaultChecked={project?.featured ?? true} /> {t.featuredCheck}</label>
        <label><input type="checkbox" name="sample" defaultChecked={project?.sample ?? false} /> {t.sampleCheck}</label>
      </div>
    </section>

    <div className="admin-submit">
      <button className="admin-button" type="submit">{t.save}</button>
      <Link className="admin-link" href="/admin">{t.cancel}</Link>
    </div>
  </form>;
}
