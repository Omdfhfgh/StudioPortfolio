'use client';

import { useState } from 'react';
import { deleteProjectAction } from '@/app/(admin)/admin/actions';

export function DeleteProjectButton({ id, title, labels }: { id: string; title: string; labels: { del: string; confirm: string; cancel: string } }) {
  const [asking, setAsking] = useState(false);
  if (!asking) return <button type="button" className="admin-link admin-link--danger" onClick={() => setAsking(true)}>{labels.del}</button>;
  return <span className="admin-confirm" role="group" aria-label={labels.confirm.replace('{title}', title)}>
    <span className="admin-confirm__text">{labels.confirm.replace('{title}', title)}</span>
    <form action={deleteProjectAction}><input type="hidden" name="id" value={id} /><button className="admin-link admin-link--danger" type="submit">{labels.del}</button></form>
    <button type="button" className="admin-link" onClick={() => setAsking(false)} autoFocus>{labels.cancel}</button>
  </span>;
}
