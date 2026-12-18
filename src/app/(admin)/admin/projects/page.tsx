import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

/** `/admin/projects` has no page of its own; the list lives at /admin. */
export default function ProjectsIndex() {
  redirect('/admin');
}
