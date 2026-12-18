'use client';

import type { AdminLocale } from '@/lib/admin/locale';

const ADMIN_LOCALE_COOKIE = 'admin-locale';

export function AdminLocaleToggle({ locale, label }: { locale: AdminLocale; label: string }) {
  function swap() {
    const next: AdminLocale = locale === 'ar' ? 'en' : 'ar';
    document.cookie = `${ADMIN_LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }
  return <button type="button" className="admin-locale" onClick={swap} lang={locale === 'ar' ? 'en' : 'ar'}>{label}</button>;
}
