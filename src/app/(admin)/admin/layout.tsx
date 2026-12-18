import type { Metadata } from 'next';
import '@/styles/globals.css';
import { getAdminLocale } from '@/lib/admin/locale';
import { adminStrings } from '@/lib/admin/strings';
import { AdminLocaleToggle } from '@/components/admin/AdminLocaleToggle';

export const metadata: Metadata = { title: 'Kodar — admin', robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const locale = await getAdminLocale();
  const t = adminStrings[locale];
  return <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'}><body className="admin">
    <div className="admin-locale-wrap"><AdminLocaleToggle locale={locale} label={t.language} /></div>
    {children}
  </body></html>;
}
