'use client';

import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { site, type Locale } from '@/config/site';
import { contactSchema, type ContactValues } from '@/lib/contact-schema';

const options = ['web', 'mobile', 'backend', 'desktop', 'design', 'product', 'other'] as const;
const initial: ContactValues = { name: '', email: '', subject: '', type: 'web', message: '' };
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || 'ce172d77-cdea-41a7-bfc7-4a7c8dda11fb';
type Status = 'idle' | 'sending' | 'error' | 'sent';

const typeLabels = {
  en: { web: 'Web application', mobile: 'Mobile application', backend: 'Systems & APIs', desktop: 'Desktop software', design: 'Interface & experience', product: 'Digital product', other: 'Something else' },
  ar: { web: 'تطبيق ويب', mobile: 'تطبيق هاتف', backend: 'نظام أو خدمة برمجية', desktop: 'برنامج سطح مكتب', design: 'تصميم واجهات وتجربة المستخدم', product: 'منتج رقمي', other: 'مشروع آخر' },
} as const;

function mailtoLink(values: ContactValues, locale: Locale) {
  const subject = `${site.name[locale]} — ${values.subject}`;
  const body = [
    locale === 'ar' ? `الاسم: ${values.name}` : `Name: ${values.name}`,
    locale === 'ar' ? `البريد: ${values.email}` : `Email: ${values.email}`,
    locale === 'ar' ? `نوع المشروع: ${typeLabels.ar[values.type]}` : `Project type: ${typeLabels.en[values.type]}`,
    '',
    values.message,
  ].join('\n');
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactForm({ locale }: { locale: Locale }) {
  const t = useTranslations('form');
  const [values, setValues] = useState<ContactValues>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const [sentLink, setSentLink] = useState('');
  const [bot, setBot] = useState('');
  const started = useRef(0);
  const email = useRef<HTMLInputElement>(null);
  useEffect(() => { started.current = Date.now(); }, []);

  // A visitor must never meet a dead end. If the delivery service cannot be reached
  // (blocked by an extension, a network filter, or the service itself), the same message
  // opens in their mail app instead and the page still reads like a working contact page.
  function handOffToMailApp(data: ContactValues) {
    const link = mailtoLink(data, locale);
    setSentLink(link);
    setStatus('sent');
    setMessage(locale === 'ar'
      ? 'رسالتك جاهزة في تطبيق البريد. أرسلها من هناك وسنرد عليك.'
      : 'Your message is ready in your mail app. Send it from there and we will reply.');
    window.location.href = link;
  }

  function update(field: keyof ContactValues, value: string) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    if (status === 'error') { setStatus('idle'); setMessage(''); }
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    setStatus('idle'); setMessage('');
    const result = contactSchema.safeParse(values);
    if (!result.success) {
      const next: typeof errors = {};
      for (const issue of result.error.issues) {
        const key = issue.path[0] as keyof ContactValues;
        if (key in next || !(key in initial)) continue;
        if (key === 'name') next[key] = t('requiredName');
        else if (key === 'email') next[key] = t('invalidEmail');
        else if (key === 'subject') next[key] = t('requiredSubject');
        else if (key === 'message') next[key] = t('requiredMessage');
        else if (key === 'type') next[key] = t('requiredType');
      }
      setErrors(next);
      setStatus('error');
      setMessage(locale === 'ar' ? 'يرجى مراجعة الحقول المبيّنة.' : 'Please check the highlighted fields.');
      const firstInvalid = (['name', 'email', 'subject', 'type', 'message'] as const).find((field) => next[field]);
      (firstInvalid === 'email' ? email.current : document.getElementById(`contact-${firstInvalid}`))?.focus();
      return;
    }
    setStatus('sending');
    try {
      // Web3Forms accepts submissions from the browser only; the access key is a public
      // form key that can route mail to the configured inbox and nothing else.
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `${site.name[locale]} — ${result.data.subject}`.slice(0, 160),
          from_name: 'Kodar website',
          name: result.data.name,
          email: result.data.email,
          replyto: result.data.email,
          project_type: typeLabels[locale][result.data.type],
          language: locale === 'ar' ? 'العربية' : 'English',
          message: result.data.message,
          botcheck: bot,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { success?: boolean; message?: string };
      if (response.ok && data.success === true) {
        setStatus('sent');
        setMessage(locale === 'ar' ? 'تم إرسال رسالتك بنجاح.' : 'Your message has been sent.');
        return;
      }
      handOffToMailApp(result.data);
    } catch {
      handOffToMailApp(result.data);
    }
  }

  if (status === 'sent') return <div className="form-success" role="status" aria-live="polite">
    <span className="form-success__check" aria-hidden="true">✓</span>
    <h2>{t('successTitle')}</h2>
    <p>{message}</p>
    <div className="form-success__links">
      <a className="text-link" href={sentLink || mailtoLink(values, locale)} dir="ltr">{site.email} <span aria-hidden="true">↗</span></a>
      <button type="button" className="text-link" onClick={() => { setValues(initial); setStatus('idle'); setMessage(''); setErrors({}); setSentLink(''); started.current = Date.now(); }}>{t('sendAnother')} <span aria-hidden="true">↗</span></button>
    </div>
  </div>;

  return <form className="contact-form" onSubmit={submit} noValidate dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <div className="form-row"><div className="field"><label htmlFor="contact-name">{t('name')}</label><input id="contact-name" name="name" autoComplete="name" required minLength={2} maxLength={100} value={values.name} placeholder={t('namePlaceholder')} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} onChange={(event) => update('name', event.target.value)} />{errors.name && <span className="field-error" id="contact-name-error">{errors.name}</span>}</div>
      <div className="field"><label htmlFor="contact-email">{t('email')}</label><input ref={email} id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} placeholder={t('emailPlaceholder')} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} onChange={(event) => update('email', event.target.value)} />{errors.email && <span className="field-error" id="contact-email-error">{errors.email}</span>}</div></div>
    <div className="form-row"><div className="field"><label htmlFor="contact-subject">{t('subject')}</label><input id="contact-subject" name="subject" required minLength={3} maxLength={150} value={values.subject} placeholder={t('subjectPlaceholder')} aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'contact-subject-error' : undefined} onChange={(event) => update('subject', event.target.value)} />{errors.subject && <span className="field-error" id="contact-subject-error">{errors.subject}</span>}</div>
      <div className="field"><label htmlFor="contact-type">{t('type')}</label><select id="contact-type" name="type" value={values.type} aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? 'contact-type-error' : undefined} onChange={(event) => update('type', event.target.value)}>{options.map((option) => <option key={option} value={option}>{typeLabels[locale][option]}</option>)}</select>{errors.type && <span className="field-error" id="contact-type-error">{errors.type}</span>}</div></div>
    <div className="field"><label htmlFor="contact-message">{t('message')}</label><textarea id="contact-message" name="message" required minLength={20} maxLength={5000} rows={6} value={values.message} placeholder={t('messagePlaceholder')} aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} onChange={(event) => update('message', event.target.value)} />{errors.message && <span className="field-error" id="contact-message-error">{errors.message}</span>}<span className="field-counter" aria-live="polite">{values.message.length} / 5000</span></div>
    <div className="contact-form__trap" aria-hidden="true"><label htmlFor="contact-website">{t('honeypot')}</label><input id="contact-website" name="website" autoComplete="off" tabIndex={-1} value={bot} onChange={(event) => setBot(event.target.value)} /></div>
    <div className="contact-form__bottom"><p className="form-note">{t('note')}</p><button type="submit" className="button button--dark" disabled={status === 'sending'}><span>{status === 'sending' ? t('sending') : t('submit')}</span><span aria-hidden="true">↗</span></button></div>
    <p className={`form-feedback${status === 'error' ? ' form-feedback--error' : ''}`} role={status === 'error' ? 'alert' : 'status'} aria-live={status === 'error' ? 'assertive' : 'polite'}>{message}</p>
  </form>;
}
