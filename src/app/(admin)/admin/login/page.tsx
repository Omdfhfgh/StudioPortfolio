import { redirect } from 'next/navigation';
import { adminConfigured, isSignedIn } from '@/lib/admin/auth';
import { signInAction } from '../actions';

export const dynamic = 'force-dynamic';

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isSignedIn()) redirect('/admin');
  const { error } = await searchParams;
  const configured = adminConfigured();
  return <main className="admin-login">
    <div className="admin-login__card">
      <div className="admin-brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/kodar-mark.svg" alt="" width={40} height={40} />
        <span>Kodar<span className="admin-dot">.</span></span>
      </div>
      <h1>Sign in</h1>
      <p className="admin-muted">The admin area lets you add and edit work without touching code.</p>
      {!configured && <p className="admin-error">Set ADMIN_PASSWORD (8+ characters) in the environment before signing in.</p>}
      {error && configured && <p className="admin-error">That password did not match.</p>}
      <form action={signInAction}>
        <label htmlFor="password">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required disabled={!configured} />
        <button type="submit" className="admin-button" disabled={!configured}>Sign in</button>
      </form>
    </div>
  </main>;
}
