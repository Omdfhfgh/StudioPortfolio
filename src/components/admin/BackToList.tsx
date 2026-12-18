'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export function BackToList({ label, strings }: { label: string; strings: { title: string; saveDraft: string; leave: string; stay: string } }) {
  const [asking, setAsking] = useState(false);
  const stay = useRef<HTMLButtonElement>(null);
  const router = useRouter();

  useEffect(() => {
    const form = document.querySelector<HTMLFormElement>('.admin-form');
    if (!form) return;
    const mark = () => { form.dataset.dirty = '1'; };
    form.addEventListener('input', mark);
    form.addEventListener('change', mark);
    return () => { form.removeEventListener('input', mark); form.removeEventListener('change', mark); };
  }, []);

  useEffect(() => {
    if (!asking) return;
    stay.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setAsking(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [asking]);

  function isDirty() {
    return document.querySelector<HTMLFormElement>('.admin-form')?.dataset.dirty === '1';
  }

  function saveDraft() {
    const button = document.querySelector<HTMLButtonElement>('.admin-form button[name=intent][value=draft]');
    setAsking(false);
    button?.click();
  }

  return <>
    <Link href="/admin" className="admin-back" onClick={(event) => {
      if (isDirty()) { event.preventDefault(); setAsking(true); }
    }}><span aria-hidden="true">←</span> {label}</Link>
    {asking && <div className="admin-modal" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setAsking(false); }}>
      <div className="admin-modal__card" role="dialog" aria-modal="true" aria-labelledby="unsaved-title">
        <p className="admin-modal__eyebrow">{strings.title}</p>
        <p className="admin-modal__text">{strings.saveDraft}؟</p>
        <div className="admin-modal__actions">
          <button ref={stay} type="button" className="admin-button admin-button--quiet" onClick={() => setAsking(false)}>{strings.stay}</button>
          <button type="button" className="admin-button admin-button--quiet" onClick={() => { setAsking(false); router.push('/admin'); }}>{strings.leave}</button>
          <button type="button" className="admin-button" onClick={saveDraft}>{strings.saveDraft}</button>
        </div>
      </div>
    </div>}
  </>;
}
