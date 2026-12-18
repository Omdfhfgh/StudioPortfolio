'use client';

import { useRef, useState } from 'react';

type Saved = { path: string };

export function GalleryField({ label, add, clearLabel, choose, empty, saved: initialSaved }: {
  label: string; add: string; clearLabel: string; choose: string; empty: string; saved: string[];
}) {
  const [saved, setSaved] = useState<Saved[]>(initialSaved.map((path) => ({ path })));
  const [files, setFiles] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);
  const input = useRef<HTMLInputElement>(null);

  function syncInput(next: File[]) {
    if (!input.current) return;
    const transfer = new DataTransfer();
    next.forEach((file) => transfer.items.add(file));
    input.current.files = transfer.files;
  }

  function addFiles(picked: FileList | null) {
    if (!picked || picked.length === 0) return;
    const next = [...files, ...Array.from(picked)];
    setFiles(next);
    setPreviews(next.map((file) => URL.createObjectURL(file)));
    syncInput(next);
  }

  function removeFile(index: number) {
    const next = files.filter((_, position) => position !== index);
    setFiles(next);
    setPreviews(next.map((file) => URL.createObjectURL(file)));
    syncInput(next);
  }

  return <div className="admin-field admin-gallery">
    <label>{label}</label>
    <ul className="admin-gallery__list">
      {saved.map((item) => <li key={item.path} data-kind="saved">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.path} alt="" width={46} height={34} />
        <span className="admin-gallery__name">{item.path.split('/').pop()}</span>
        <button type="button" className="admin-image__clear" onClick={(event) => { event.preventDefault(); event.stopPropagation(); setSaved((current) => current.filter((entry) => entry.path !== item.path)); }}>{clearLabel}</button>
        <input type="hidden" name="galleryPath" value={item.path} />
      </li>)}
      {files.map((file, index) => <li key={`${file.name}-${index}`} data-kind="file">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={previews[index]} alt="" width={46} height={34} />
        <span className="admin-gallery__name">{file.name}</span>
        <button type="button" className="admin-image__clear" onClick={(event) => { event.preventDefault(); event.stopPropagation(); removeFile(index); }}>{clearLabel}</button>
      </li>)}
      {saved.length === 0 && files.length === 0 && <li className="admin-gallery__empty">{empty}</li>}
    </ul>
    <div className="admin-file admin-gallery__add">
      <input ref={input} id="gallery" name="gallery" type="file" accept="image/*" multiple aria-label={add} onChange={(event) => addFiles(event.target.files)} />
      <span className="admin-file__button" aria-hidden="true">{add}</span>
    </div>
  </div>;
}
