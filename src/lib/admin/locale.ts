import { cookies } from 'next/headers';

export const ADMIN_LOCALE_COOKIE = 'admin-locale';
export type AdminLocale = 'ar' | 'en';

/** Arabic is the default; the toggle stores the choice in a cookie. */
export function parseAdminLocale(value?: string | null): AdminLocale {
  return value === 'en' ? 'en' : 'ar';
}

export async function getAdminLocale(): Promise<AdminLocale> {
  return parseAdminLocale((await cookies()).get(ADMIN_LOCALE_COOKIE)?.value);
}
