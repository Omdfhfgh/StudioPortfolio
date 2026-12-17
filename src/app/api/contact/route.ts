import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { Resend } from 'resend';
import { RateLimitUnavailable, enforceContactRateLimit } from '@/lib/security';
import { PayloadTooLarge, readJsonBody } from '@/lib/request-body';

export const runtime = 'nodejs';
export const maxDuration = 10;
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
const strings = {
  en: { invalid: 'Please check the form and try again.', rate: 'You have sent several messages. Please try again in an hour.', unavailable: 'Message delivery is not available right now. Please try a direct contact channel.', failed: 'Your message could not be sent. Please try again.', success: 'Your message has been sent.' },
  ar: { invalid: 'يرجى مراجعة البيانات والمحاولة مجددًا.', rate: 'وصلتنا عدة رسائل منك. يرجى المحاولة بعد ساعة.', unavailable: 'إرسال الرسائل غير متاح حاليًا. يرجى استخدام قناة تواصل مباشرة.', failed: 'تعذّر إرسال الرسالة. يرجى المحاولة مجددًا.', success: 'تم إرسال رسالتك بنجاح.' },
};
const reply = (locale: 'en' | 'ar', key: keyof typeof strings.en, status: number, headers?: HeadersInit) => NextResponse.json({ message: strings[locale][key] }, { status, headers: { 'Cache-Control': 'no-store', 'Content-Type': 'application/json; charset=utf-8', ...headers } });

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
  try { raw = await readJsonBody(request); } catch (error) { return reply('en', 'invalid', error instanceof PayloadTooLarge ? 413 : 400); }
  const parsed = bodySchema.safeParse(raw);
  if (!parsed.success) return reply(raw && typeof raw === 'object' && 'locale' in raw && raw.locale === 'ar' ? 'ar' : 'en', 'invalid', 400);
  const { locale, website, elapsed, ...contact } = parsed.data;
  if (website || elapsed < 1_500) return reply(locale, 'success', 200);

  let allowed: boolean;
  try { allowed = await enforceContactRateLimit(request); }
  catch (error) {
    if (error instanceof RateLimitUnavailable) return reply(locale, 'unavailable', 503);
    return reply(locale, 'unavailable', 503);
  }
  if (!allowed) return reply(locale, 'rate', 429, { 'Retry-After': '3600' });

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !from || !to || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(from) || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return reply(locale, 'unavailable', 503);
  const resend = new Resend(apiKey);
  const safe = (value: string) => value.replace(/[\r\n\u0000-\u001f\u007f]+/g, ' ').trim();
  try {
    const result = await resend.emails.send({
      from, to, replyTo: safe(contact.email), subject: `[Studio enquiry] ${safe(contact.subject).slice(0, 150)}`,
      text: [`Language: ${locale}`, `Name: ${safe(contact.name)}`, `Email: ${safe(contact.email)}`, `Project type: ${contact.type}`, '', safe(contact.message)].join('\n'),
    });
    if (result.error) return reply(locale, 'failed', 502);
    return reply(locale, 'success', 200);
  } catch { return reply(locale, 'failed', 502); }
}

export async function GET() { return NextResponse.json({ error: 'Method not allowed.' }, { status: 405, headers: { Allow: 'POST', 'Cache-Control': 'no-store' } }); }
