import Link from 'next/link';
import type { Project } from '@/content/projects';
import { categories } from '@/content/projects';
import { saveProjectAction } from '@/app/(admin)/admin/actions';
import { adminStrings, fieldLabel } from '@/lib/admin/strings';
import type { AdminLocale } from '@/lib/admin/locale';
import { ImageSlot } from '@/components/admin/ImageSlot';
import { GalleryField } from '@/components/admin/GalleryField';

function Field({ label, name, value = '', textarea = false, rows = 3, required = false, hint, options }: { label: string; name: string; value?: string; textarea?: boolean; rows?: number; required?: boolean; hint?: string; options?: readonly string[] }) {
  return <div className="admin-field">
    <label htmlFor={name}>{label}{hint && <span className="admin-hint">{hint}</span>}</label>
    {options
      ? <select id={name} name={name} defaultValue={value}>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select>
      : textarea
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
  const listValue = (key: 'features', side: 'en' | 'ar') => (project ? project[key][side].join('\n') : '');

  return <form className="admin-form" action={saveProjectAction}>
    {error && <p className="admin-error" role="alert">{t.rejected} {error === 'storage' ? '' : error === 'cover' ? `— ${t.coverRequired}` : `— ${t.rejectedField}: ${fieldLabel(error, t)}`}</p>}
    <input type="hidden" name="id" value={project?.id || ''} />

    <section>
      <h2>{t.basics}</h2>
      <div className="admin-row">
        <Field label={t.slug} name="slug" value={project?.slug || ''} hint={t.slugHint} />
        <Field label={t.category} name="category" value={project?.category || 'web'} options={categories} />
      </div>
      <div className="admin-row">
        <Field label={t.titleAr} name="titleAr" value={value('title', 'ar')} required />
        <Field label={t.titleEn} name="titleEn" value={value('title', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label={t.descriptionAr} name="descriptionAr" value={value('description', 'ar')} required />
        <Field label={t.descriptionEn} name="descriptionEn" value={value('description', 'en')} required />
      </div>
    </section>

    <section>
      <h2>{t.images}</h2>
      <div className="admin-row">
        <ImageSlot id="cover" name="cover" pathName="coverPath" label={t.cover} choose={t.chooseImage} empty={t.noFile} clearLabel={t.clearImage} initialPath={project?.cover || ''} />
      </div>
      <div>
        <GalleryField label={t.gallery} add={t.addImage} clearLabel={t.clearImage} choose={t.chooseImage} empty={t.noFile} saved={project?.gallery.map((item) => item.src) || []} />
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
        <Field label={t.featuresAr} name="featuresAr" value={listValue('features', 'ar')} textarea rows={4} hint={t.onePerLine} required />
        <Field label={t.featuresEn} name="featuresEn" value={listValue('features', 'en')} textarea rows={4} hint={t.onePerLine} required />
      </div>
    </section>

    <section>
      <h2>{t.seo}</h2>
      <div className="admin-row admin-checks">
        <label><input type="checkbox" name="featured" defaultChecked={project?.featured ?? true} /> {t.featuredCheck}</label>
        <label><input type="checkbox" name="sample" defaultChecked={project?.sample ?? false} /> {t.sampleCheck}</label>
      </div>
    </section>

    <div className="admin-submit">
      <button className="admin-button" type="submit" name="intent" value="publish">{t.save}</button>
      <button className="admin-button admin-button--quiet" type="submit" name="intent" value="draft">{t.saveDraft}</button>
      <Link className="admin-link" href="/admin">{t.cancel}</Link>
    </div>
  </form>;
}
