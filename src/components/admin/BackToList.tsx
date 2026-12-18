'use client';

import { useEffect } from 'react';
import Link from 'next/link';

/** Back to the list, with a warning if the form has unsaved typing. */
export function BackToList({ label, confirmText }: { label: string; confirmText: string }) {
  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('.admin-form');
    if (!form) return;
    const mark = () => { form.dataset.dirty = '1'; };
    form.addEventListener('input', mark);
    form.addEventListener('change', mark);
    return () => { form.removeEventListener('input', mark); form.removeEventListener('change', mark); };
  }, []);

  return <Link href="/admin" className="admin-back" onClick={(event) => {
    const form = document.querySelector<HTMLFormElement>('.admin-form');
    if (form?.dataset.dirty === '1' && !window.confirm(confirmText)) event.preventDefault();
  }}><span aria-hidden="true">←</span> {label}</Link>;
}
