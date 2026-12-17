import type { Metadata } from 'next';
import '@/styles/globals.css';

export const metadata: Metadata = { title: 'Kodar — admin', robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" dir="ltr"><body className="admin">{children}</body></html>;
}
