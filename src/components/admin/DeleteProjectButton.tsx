'use client';

import { useEffect, useRef, useState } from 'react';
import { deleteProjectAction } from '@/app/(admin)/admin/actions';

type Labels = { del: string; cancel: string; title: string; question: string };

export function DeleteProjectButton({ id, name, labels }: { id: string; name: string; labels: Labels }) {
  const [asking, setAsking] = useState(false);
  const cancel = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!asking) return;
    cancel.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') { event.preventDefault(); setAsking(false); } };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; trigger.current?.focus(); };
  }, [asking]);

  return <>
    <button ref={trigger} type="button" className="admin-link admin-link--danger" onClick={() => setAsking(true)}>{labels.del}</button>
    {asking && <div className="admin-modal" role="presentation" onClick={(event) => { if (event.target === event.currentTarget) setAsking(false); }}>
      <div className="admin-modal__card" role="dialog" aria-modal="true" aria-labelledby={`delete-${id}`}>
        <p className="admin-modal__eyebrow">{labels.title}</p>
        <h2 id={`delete-${id}`}>{name}</h2>
        <p className="admin-modal__text">{labels.question}</p>
        <div className="admin-modal__actions">
          <button ref={cancel} type="button" className="admin-button admin-button--quiet" onClick={() => setAsking(false)}>{labels.cancel}</button>
          <form action={deleteProjectAction}><input type="hidden" name="id" value={id} /><button type="submit" className="admin-button admin-button--danger">{labels.del}</button></form>
        </div>
      </div>
    </div>}
  </>;
}
