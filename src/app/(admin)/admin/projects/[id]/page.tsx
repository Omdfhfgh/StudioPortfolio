import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import { listProjects } from '@/lib/admin/store';
import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function EditProject({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const projects = await listProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <main className="admin-shell">
    <div className="admin-head"><h1>Edit · {project.title.ar}</h1></div>
    <ProjectForm project={project} error={error} />
  </main>;
}
