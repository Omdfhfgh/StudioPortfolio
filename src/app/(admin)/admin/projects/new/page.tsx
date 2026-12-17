import { requireAdmin } from '@/lib/admin/auth';
import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function NewProject({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  return <main className="admin-shell">
    <div className="admin-head"><h1>New project</h1></div>
    <ProjectForm error={error} />
  </main>;
}
