import Link from 'next/link';
import { requireAdmin } from '@/lib/admin/auth';
import { getAdminLocale } from '@/lib/admin/locale';
import { adminStrings, fieldLabel } from '@/lib/admin/strings';
import { listProjects, storageMode, storageReady } from '@/lib/admin/store';
import { signOutAction } from './actions';
import { DeleteProjectButton } from '@/components/admin/DeleteProjectButton';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; error?: string }> }) {
  await requireAdmin();
  const { saved, deleted, error } = await searchParams;
  const locale = await getAdminLocale();
  const t = adminStrings[locale];
  const projects = await listProjects();
  const mode = storageMode();
  const storage = storageReady();
  return <main className="admin-shell">
    <header className="admin-top">
      <div className="admin-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kodar-mark.svg" alt="" width={34} height={34} />
        <span>Kodar<span className="admin-dot">.</span> <small>{t.adminTag}</small></span>
      </div>
      <form action={signOutAction}><button className="admin-link" type="submit">{t.signOut}</button></form>
    </header>

    <div className="admin-head">
      <div>
        <h1>{t.work}</h1>
        <p className="admin-muted">{projects.length} {t.entries} · {mode === 'github' ? t.storageGithub : t.storageLocal}</p>
      </div>
      <Link className="admin-button" href="/admin/projects/new">{t.addProject}</Link>
    </div>

    {saved && <p className="admin-note">{t.saved}</p>}
    {deleted && <p className="admin-note">{t.deleted}</p>}
    {!storage.ok && <p className="admin-error" role="alert">{t.storageFailed}</p>}
    {error && <p className="admin-error" role="alert">{t.rejected} {error === 'storage' ? '' : error === 'cover' ? `— ${t.coverRequired}` : `— ${t.rejectedField}: ${fieldLabel(error, t)}`}</p>}
    {mode === 'local' && <p className="admin-note admin-note--warn">{t.localNote}</p>}

    {projects.length === 0 ? <p className="admin-note">{t.empty}</p> : <table className="admin-table">
      <thead><tr><th>{t.tableTitle}</th><th>{t.tableSlug}</th><th>{t.tableCategory}</th><th>{t.tableFlags}</th><th /></tr></thead>
      <tbody>
        {projects.map((project) => <tr key={project.id}>
          <td><strong>{project.title.ar}</strong>{project.draft === true && <span className="admin-draft">{t.draftBadge}</span>}<br /><span className="admin-muted">{project.title.en}</span></td>
          <td className="admin-mono">{project.slug}</td>
          <td>{project.category}</td>
          <td className="admin-muted">{[project.featured ? t.featured : '', project.sample ? t.sample : ''].filter(Boolean).join(' · ')}</td>
          <td className="admin-actions">
            <Link className="admin-link" href={`/admin/projects/${project.id}`}>{t.edit}</Link>
            <DeleteProjectButton id={project.id} name={project.title[locale]} labels={{ del: t.del, cancel: t.cancelDelete, title: t.deleteTitle, question: t.deleteConfirm }} />
          </td>
        </tr>)}
      </tbody>
    </table>}
    <p className="admin-muted admin-foot">{t.foot}</p>
  </main>;
}
