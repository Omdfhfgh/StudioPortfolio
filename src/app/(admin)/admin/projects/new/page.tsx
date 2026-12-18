import { requireAdmin } from '@/lib/admin/auth';
import { getAdminLocale } from '@/lib/admin/locale';
import { adminStrings } from '@/lib/admin/strings';
import { ProjectForm } from '@/components/admin/ProjectForm';

export const dynamic = 'force-dynamic';

export default async function NewProject({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  await requireAdmin();
  const { error } = await searchParams;
  const locale = await getAdminLocale();
  const t = adminStrings[locale];
  return <main className="admin-shell">
    <div className="admin-head"><h1>{t.newProject}</h1></div>
    <ProjectForm error={error} locale={locale} />
  </main>;
}
