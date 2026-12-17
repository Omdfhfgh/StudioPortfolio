import Link from 'next/link';
import type { Project } from '@/content/projects';
import { categories } from '@/content/projects';
import { saveProjectAction } from '@/app/(admin)/admin/actions';

function Field({ label, name, value = '', textarea = false, rows = 3, required = false, hint }: { label: string; name: string; value?: string; textarea?: boolean; rows?: number; required?: boolean; hint?: string }) {
  return <div className="admin-field">
    <label htmlFor={name}>{label}{hint && <span className="admin-hint">{hint}</span>}</label>
    {textarea
      ? <textarea id={name} name={name} rows={rows} defaultValue={value} required={required} />
      : <input id={name} name={name} defaultValue={value} required={required} />}
  </div>;
}

export function ProjectForm({ project, error }: { project?: Project; error?: string }) {
  const value = (key: keyof Project, locale: 'en' | 'ar') => {
    if (!project) return '';
    const field = project[key];
    return typeof field === 'object' && field && locale in field ? String((field as Record<string, string>)[locale]) : '';
  };
  const listValue = (key: 'features' | 'contributions', locale: 'en' | 'ar') => (project ? project[key][locale].join('\n') : '');

  return <form className="admin-form" action={saveProjectAction} encType="multipart/form-data">
    {error && <p className="admin-error">Rejected: {error}</p>}
    <input type="hidden" name="id" value={project?.id || ''} />

    <section>
      <h2>Basics</h2>
      <div className="admin-row">
        <Field label="Slug" name="slug" value={project?.slug || ''} required hint="lowercase-with-dashes" />
        <Field label="Category" name="category" value={project?.category || 'web'} hint={categories.join(' · ')} />
      </div>
      <div className="admin-row">
        <Field label="Title (AR)" name="titleAr" value={value('title', 'ar')} required />
        <Field label="Title (EN)" name="titleEn" value={value('title', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label="One-line description (AR)" name="descriptionAr" value={value('description', 'ar')} required />
        <Field label="One-line description (EN)" name="descriptionEn" value={value('description', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label="Technologies" name="technologies" value={project?.technologies.join(', ') || ''} hint="comma separated" />
        <Field label="Accent colour" name="color" value={project?.color || '#E6E2D9'} hint="#RRGGBB" />
      </div>
    </section>

    <section>
      <h2>Images</h2>
      <div className="admin-row">
        <div className="admin-field"><label htmlFor="cover">Cover image</label><input id="cover" name="cover" type="file" accept="image/*" /><input type="hidden" name="coverPath" value={project?.cover || ''} /></div>
        <div className="admin-field"><label htmlFor="gallery1">Gallery image 1</label><input id="gallery1" name="gallery1" type="file" accept="image/*" /><input type="hidden" name="gallery1Path" value={project?.gallery[0]?.src || ''} /></div>
        <div className="admin-field"><label htmlFor="gallery2">Gallery image 2</label><input id="gallery2" name="gallery2" type="file" accept="image/*" /><input type="hidden" name="gallery2Path" value={project?.gallery[1]?.src || ''} /></div>
      </div>
    </section>

    <section>
      <h2>Case study copy</h2>
      <div className="admin-row">
        <Field label="Overview (AR)" name="overviewAr" value={value('overview', 'ar')} textarea rows={4} required />
        <Field label="Overview (EN)" name="overviewEn" value={value('overview', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label="Challenge (AR)" name="challengeAr" value={value('challenge', 'ar')} textarea rows={4} required />
        <Field label="Challenge (EN)" name="challengeEn" value={value('challenge', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label="Approach (AR)" name="solutionAr" value={value('solution', 'ar')} textarea rows={4} required />
        <Field label="Approach (EN)" name="solutionEn" value={value('solution', 'en')} textarea rows={4} required />
      </div>
      <div className="admin-row">
        <Field label="Features (AR)" name="featuresAr" value={listValue('features', 'ar')} textarea rows={4} hint="one per line" required />
        <Field label="Features (EN)" name="featuresEn" value={listValue('features', 'en')} textarea rows={4} hint="one per line" required />
      </div>
      <div className="admin-row">
        <Field label="What I did (AR)" name="contributionsAr" value={listValue('contributions', 'ar')} textarea rows={3} hint="one per line" required />
        <Field label="What I did (EN)" name="contributionsEn" value={listValue('contributions', 'en')} textarea rows={3} hint="one per line" required />
      </div>
    </section>

    <section>
      <h2>SEO and visibility</h2>
      <div className="admin-row">
        <Field label="SEO title (AR)" name="seoTitleAr" value={value('seoTitle', 'ar')} required />
        <Field label="SEO title (EN)" name="seoTitleEn" value={value('seoTitle', 'en')} required />
      </div>
      <div className="admin-row">
        <Field label="SEO description (AR)" name="seoDescriptionAr" value={value('seoDescription', 'ar')} textarea rows={2} required />
        <Field label="SEO description (EN)" name="seoDescriptionEn" value={value('seoDescription', 'en')} textarea rows={2} required />
      </div>
      <div className="admin-row admin-checks">
        <label><input type="checkbox" name="featured" defaultChecked={project?.featured ?? true} /> Show on the home page</label>
        <label><input type="checkbox" name="sample" defaultChecked={project?.sample ?? false} /> Mark as a sample project</label>
      </div>
    </section>

    <div className="admin-submit">
      <button className="admin-button" type="submit">Save project</button>
      <Link className="admin-link" href="/admin">Cancel</Link>
    </div>
  </form>;
}
