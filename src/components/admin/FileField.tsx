'use client';

import { useState } from 'react';

export function FileField({ id, name, label, choose, empty }: { id: string; name: string; label: string; choose: string; empty: string }) {
  const [picked, setPicked] = useState('');
  return <div className="admin-field">
    <label htmlFor={id}>{label}</label>
    <div className="admin-file">
      <input id={id} name={name} type="file" accept="image/*" onChange={(event) => setPicked(event.target.files?.[0]?.name || '')} />
      <span className="admin-file__button" aria-hidden="true">{choose}</span>
      <span className="admin-file__name">{picked || empty}</span>
    </div>
  </div>;
}
