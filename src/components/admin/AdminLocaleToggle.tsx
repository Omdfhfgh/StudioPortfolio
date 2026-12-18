'use client';

import { useEffect } from 'react';
import type { AdminLocale } from '@/lib/admin/locale';

const ADMIN_LOCALE_COOKIE = 'admin-locale';
const DRAFT_KEY = 'kodar-admin-draft:';

type Draft = Record<string, string | boolean>;

function formElement() {
  return document.querySelector<HTMLFormElement>('.admin-form');
}

/** Everything the visitor typed, so switching language never costs them their copy. */
function saveDraft() {
  const form = formElement();
  if (!form) return;
  const draft: Draft = {};
  form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>('input, textarea, select').forEach((field) => {
    const name = field.name;
    // Files cannot be serialised, and the image rows keep their own state; those stay as they are.
    if (!name || field.type === 'file' || name === 'coverPath' || name === 'galleryPath' || name === 'id') return;
    draft[name] = field.type === 'checkbox' ? (field as HTMLInputElement).checked : field.value;
  });
  try { sessionStorage.setItem(DRAFT_KEY + location.pathname, JSON.stringify(draft)); } catch { /* storage can be blocked */ }
}

function restoreDraft() {
  const form = formElement();
  if (!form) return;
  let draft: Draft | null = null;
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY + location.pathname);
    if (!raw) return;
    sessionStorage.removeItem(DRAFT_KEY + location.pathname);
    draft = JSON.parse(raw) as Draft;
  } catch { return; }
  if (!draft) return;
  let restored = 0;
  Object.entries(draft).forEach(([name, value]) => {
    const field = form.querySelector<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(`[name="${CSS.escape(name)}"]`);
    if (!field) return;
    if (typeof value === 'boolean') (field as HTMLInputElement).checked = value;
    else field.value = value;
    restored += 1;
  });
  if (restored > 0) form.dataset.dirty = '1';
}

export function AdminLocaleToggle({ locale, label }: { locale: AdminLocale; label: string }) {
  useEffect(() => { restoreDraft(); }, []);

  function swap() {
    const next: AdminLocale = locale === 'ar' ? 'en' : 'ar';
    saveDraft();
    document.cookie = `${ADMIN_LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    window.location.reload();
  }

  return <button type="button" className="admin-locale" onClick={swap} lang={locale === 'ar' ? 'en' : 'ar'}>{label}</button>;
}
