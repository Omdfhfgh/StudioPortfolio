import Link from 'next/link';
import { requireAdmin } from '@/lib/admin/auth';
import { listProjects, storageMode, storageReady } from '@/lib/admin/store';
import { signOutAction, deleteProjectAction } from './actions';

export const dynamic = 'force-dynamic';

export default async function AdminDashboard({ searchParams }: { searchParams: Promise<{ saved?: string; deleted?: string; error?: string }> }) {
  await requireAdmin();
  const { saved, deleted, error } = await searchParams;
  const projects = await listProjects();
  const mode = storageMode();
  const storage = storageReady();
  return <main className="admin-shell">
    <header className="admin-top">
      <div className="admin-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kodar-mark.svg" alt="" width={34} height={34} />
        <span>Kodar<span className="admin-dot">.</span> <small>admin</small></span>
      </div>
      <form action={signOutAction}><button className="admin-link" type="submit">Sign out</button></form>
    </header>

    <div className="admin-head">
      <div>
        <h1>Work</h1>
        <p className="admin-muted">{projects.length} entries · storage: {mode === 'github' ? 'GitHub repository' : 'local data/projects.json'}</p>
      </div>
      <Link className="admin-button" href="/admin/projects/new">Add a project</Link>
    </div>

    {saved && <p className="admin-note">Saved. The site updates immediately.</p>}
    {deleted && <p className="admin-note">Deleted.</p>}
    {!storage.ok && <p className="admin-error" role="alert">{storage.message}</p>}
    {error && <p className="admin-error">Something was rejected: {error}</p>}
    {mode === 'local' && <p className="admin-note admin-note--warn">Local storage: uploads land in public/uploads and entries in data/projects.json on this machine only. A deployed serverless host needs the GitHub storage mode (see the storage proposal).</p>}

    <table className="admin-table">
      <thead><tr><th>Title</th><th>Slug</th><th>Category</th><th>Flags</th><th /></tr></thead>
      <tbody>
        {projects.map((project) => <tr key={project.id}>
          <td><strong>{project.title.ar}</strong><br /><span className="admin-muted">{project.title.en}</span></td>
          <td className="admin-mono">{project.slug}</td>
          <td>{project.category}</td>
          <td className="admin-muted">{project.featured ? 'featured ' : ''}{project.sample ? 'sample' : ''}</td>
          <td className="admin-actions">
            <Link className="admin-link" href={`/admin/projects/${project.id}`}>Edit</Link>
            <form action={deleteProjectAction}><input type="hidden" name="id" value={project.id} /><button className="admin-link admin-link--danger" type="submit">Delete</button></form>
          </td>
        </tr>)}
      </tbody>
    </table>
    <p className="admin-muted admin-foot">Seed projects come from src/content/projects.ts. Editing one saves an override in the store; deleting an override restores the seed copy.</p>
  </main>;
}
