import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { readJsonBody, PayloadTooLarge } from '@/lib/request-body';

export const runtime = 'nodejs';
export const maxDuration = 15;

const DEFAULT_FORMSPREE_ENDPOINT = 'https://formspree.io/f/xyejdpyo';

const bodySchema = z.object({
  locale: z.enum(['en', 'ar']),
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  subject: z.string().trim().min(3).max(150),
  type: z.enum(['web', 'mobile', 'backend', 'desktop', 'design', 'product', 'other']),
  message: z.string().trim().min(20).max(5000),
  website: z.string().max(0),
  elapsed: z.number().int().min(0).max(86_400_000),
}).strict();

const typeLabels = {
  en: { web: 'Web application', mobile: 'Mobile application', backend: 'Systems & APIs', desktop: 'Desktop software', design: 'Interface & experience', product: 'Digital product', other: 'Something else' },
  ar: { web: 'تطبيق ويب', mobile: 'تطبيق هاتف', backend: 'نظام أو خدمة برمجية', desktop: 'برنامج سطح مكتب', design: 'تصميم واجهات وتجربة المستخدم', product: 'منتج رقمي', other: 'مشروع آخر' },
} as const;

const strings = {
  en: {
    invalid: 'Please check the form and try again.',
    failed: 'Your message could not be sent.',
    success: 'Your message has been sent.',
  },
  ar: {
    invalid: 'يرجى مراجعة البيانات والمحاولة مجددًا.',
    failed: 'تعذّر إرسال الرسالة.',
    success: 'تم إرسال رسالتك بنجاح.',
  },
};

const reply = (locale: 'en' | 'ar', key: keyof typeof strings.en, status: number) => NextResponse.json(
  { message: strings[locale][key] },
  { status, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json; charset=utf-8' } },
);

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin) {
    try { if (new URL(origin).host !== host) return reply('en', 'invalid', 403); }
    catch { return reply('en', 'invalid', 403); }
  }
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) return reply('en', 'invalid', 415);

  let raw: unknown;
  try { raw = await readJsonBody(request); }
  catch (error) { return reply('en', 'invalid', error instanceof PayloadTooLarge ? 413 : 400); }

  const parsed = bodySchema.safeParse(raw);
  const locale = raw && typeof raw === 'object' && 'locale' in raw && raw.locale === 'ar' ? 'ar' : 'en';
  if (!parsed.success) return reply(locale, 'invalid', 400);

  const { name, email, subject, type, message, website, elapsed } = parsed.data;
  // Silent pass for the honeypot and for submissions that arrive too fast to be human.
  if (website || elapsed < 1_500) return reply(locale, 'success', 200);

  const endpoint = process.env.FORMSPREE_ENDPOINT || DEFAULT_FORMSPREE_ENDPOINT;
  const safe = (value: string) => value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').trim();
  const payload = {
    _subject: `Kodar — ${safe(subject).slice(0, 150)}`,
    name: safe(name),
    email: safe(email),
    subject: safe(subject),
    project_type: typeLabels[locale][type],
    language: locale === 'ar' ? 'العربية' : 'English',
    message: safe(message),
  };

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    });
    const text = await response.text();
    console.log('[contact] formspree', response.status, text.slice(0, 200));
    if (!response.ok) return reply(locale, 'failed', 502);
    return reply(locale, 'success', 200);
  } catch (error) {
    console.log('[contact] formspree request failed', error instanceof Error ? error.message : 'unknown');
    return reply(locale, 'failed', 502);
  }
}

export async function GET() {
  return NextResponse.json({ error: 'Method not allowed.' }, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } });
}
