import { notFound } from 'next/navigation';
import { requireAdmin } from '@/lib/admin/auth';
import { getAdminLocale } from '@/lib/admin/locale';
import { adminStrings } from '@/lib/admin/strings';
import { BackToList } from '@/components/admin/BackToList';
import { listProjects } from '@/lib/admin/store';
import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function EditProject({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const { error } = await searchParams;
  const locale = await getAdminLocale();
  const t = adminStrings[locale];
  const projects = await listProjects();
  const project = projects.find((item) => item.id === id);
  if (!project) notFound();
  return <main className="admin-shell">
    <div className="admin-head"><div className="admin-head__top"><BackToList label={t.back} strings={{ title: t.unsavedTitle, saveDraft: t.saveDraft, leave: t.leaveWithoutSaving, stay: t.stay }} /></div><h1>{t.editProject} · {project.title[locale]}</h1></div>
    <ProjectForm project={project} error={error} locale={locale} />
  </main>;
}
