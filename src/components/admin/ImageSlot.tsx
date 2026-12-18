'use client';

import { useRef, useState } from 'react';

export function ImageSlot({ id, name, pathName, label, choose, empty, clearLabel, initialPath = '' }: {
  id: string; name: string; pathName: string; label: string; choose: string; empty: string; clearLabel: string; initialPath?: string;
}) {
  const [picked, setPicked] = useState('');
  const [preview, setPreview] = useState('');
  const [path, setPath] = useState(initialPath);
  const [cleared, setCleared] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const shown = preview || (cleared ? '' : path);

  function clear() {
    setPicked(''); setPreview(''); setPath(''); setCleared(true);
    if (input.current) input.current.value = '';
  }

  return <div className="admin-field">
    <label htmlFor={id}>{label}</label>
    <div className="admin-image">
      {shown && <span className="admin-image__thumb">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={shown} alt="" width={46} height={34} />
      </span>}
      <div className="admin-file">
        <input ref={input} id={id} name={name} type="file" accept="image/*" onChange={(event) => {
          const file = event.target.files?.[0];
          if (!file) return;
          setPicked(file.name); setPreview(URL.createObjectURL(file)); setCleared(false);
        }} />
        <span className="admin-file__button" aria-hidden="true">{choose}</span>
        <span className="admin-file__name">{picked || (cleared ? empty : (path ? path.split('/').pop() : empty))}</span>
      </div>
      {shown && <button type="button" className="admin-image__clear" onClick={clear}>{clearLabel}</button>}
    </div>
    <input type="hidden" name={pathName} value={cleared ? '' : path} />
  </div>;
}
