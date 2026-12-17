import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

const COOKIE = 'kodar_admin';
const MAX_AGE = 60 * 60 * 8;

function secret(): string | null {
  const value = process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD;
  return value && value.length >= 16 ? value : null;
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.length >= 8 && secret());
}

function sign(expiry: number) {
  const key = secret();
  return key ? createHmac('sha256', key).update(`admin:${expiry}`).digest('hex') : '';
}

export async function verifyPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const provided = Buffer.from(input);
  const target = Buffer.from(expected);
  if (provided.length !== target.length) return false;
  return timingSafeEqual(provided, target);
}

export async function startSession() {
  const expiry = Date.now() + MAX_AGE * 1000;
  const jar = await cookies();
  jar.set(COOKIE, `${expiry}.${sign(expiry)}`, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isSignedIn() {
  if (!secret()) return false;
  const raw = (await cookies()).get(COOKIE)?.value;
  if (!raw) return false;
  const [expiry, mac] = raw.split('.');
  const expires = Number(expiry);
  if (!Number.isFinite(expires) || expires < Date.now() || !mac) return false;
  const expected = sign(expires);
  if (mac.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(mac), Buffer.from(expected));
}

export async function requireAdmin() {
  if (!(await isSignedIn())) redirect('/admin/login');
}
