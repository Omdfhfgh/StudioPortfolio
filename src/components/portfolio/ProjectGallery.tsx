'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Project } from '@/content/projects';
import type { Locale } from '@/config/site';
import { containDialogFocus } from '@/lib/dialog-focus';

export function ProjectGallery({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations('common');
  const rtl = locale === 'ar';
  const reduced = useReducedMotion();
  const [open, setOpen] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const image = open === null ? null : project.gallery[open];
  const move = (delta: number) => setOpen((current) => current === null ? null : (current + delta + project.gallery.length) % project.gallery.length);
  useEffect(() => {
    if (open === null) return;
    previousFocus.current = document.activeElement as HTMLElement | null;
    const element = dialog.current;
    element?.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    function onKey(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') { event.preventDefault(); move(rtl ? -1 : 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); move(rtl ? 1 : -1); }
    }
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); element?.close(); document.body.style.overflow = original; previousFocus.current?.focus(); };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open === null, rtl]);
  const Prev = rtl ? ArrowRight : ArrowLeft;
  const Next = rtl ? ArrowLeft : ArrowRight;
  return <>
    <div className="gallery-grid" dir={rtl ? 'rtl' : 'ltr'}>{project.gallery.map((item, index) => <button className="gallery-item" key={item.src} type="button" onClick={() => setOpen(index)} aria-label={`${t('openImage')}: ${item.alt[locale]}`}><Image src={item.src} width={1440} height={900} alt={item.alt[locale]} sizes="(max-width: 720px) 100vw, 50vw" /><span className="gallery-item__expand" aria-hidden="true">↗</span></button>)}</div>
    <AnimatePresence>{image && <motion.dialog className="lightbox" dir={rtl ? 'rtl' : 'ltr'} aria-label={image.alt[locale]} ref={dialog} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: reduced ? 0 : 0.18 }} onCancel={(event) => { event.preventDefault(); setOpen(null); }} onClick={(event) => { if (event.target === event.currentTarget) setOpen(null); }} onKeyDown={containDialogFocus}>
      <button className="lightbox__close" onClick={() => setOpen(null)} type="button" aria-label={t('close')}><X aria-hidden="true" size={22} /></button>
      <button className="lightbox__arrow lightbox__arrow--prev" onClick={() => move(-1)} type="button" aria-label={t('previousImage')}><Prev aria-hidden="true" size={22} /></button>
      <figure className="lightbox__figure"><Image src={image.src} width={1440} height={900} alt={image.alt[locale]} sizes="100vw" priority /><figcaption>{t('imageCount', { current: String(open! + 1), total: String(project.gallery.length) })} — {image.alt[locale]}</figcaption></figure>
      <button className="lightbox__arrow lightbox__arrow--next" onClick={() => move(1)} type="button" aria-label={t('nextImage')}><Next aria-hidden="true" size={22} /></button>
    </motion.dialog>}</AnimatePresence>
  </>;
}
