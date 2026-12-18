import { redirect } from 'next/navigation';
import { adminConfigured, isSignedIn } from '@/lib/admin/auth';
import { getAdminLocale } from '@/lib/admin/locale';
import { adminStrings } from '@/lib/admin/strings';
import { signInAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isSignedIn()) redirect('/admin');
  const { error } = await searchParams;
  const locale = await getAdminLocale();
  const t = adminStrings[locale];
  const configured = adminConfigured();
  return <main className="admin-login">
    <div className="admin-login__card">
      <div className="admin-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kodar-mark.svg" alt="" width={40} height={40} />
        <span>Kodar<span className="admin-dot">.</span> <small>{t.adminTag}</small></span>
      </div>
      <h1>{t.signIn}</h1>
      <p className="admin-muted">{t.loginIntro}</p>
      {!configured && <p className="admin-error">{t.notConfigured}</p>}
      {error && configured && <p className="admin-error">{t.wrongPassword}</p>}
      <form action={signInAction}>
        <label htmlFor="password">{t.password}</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required disabled={!configured} />
        <button type="submit" className="admin-button" disabled={!configured}>{t.signInButton}</button>
      </form>
    </div>
  </main>;
}
