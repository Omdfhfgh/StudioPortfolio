'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { Project } from '@/content/projects';
import type { Locale } from '@/config/site';
import { containDialogFocus } from '@/lib/dialog-focus';
import { isRuntimeImage } from '@/lib/images';
import { galleryAlt } from '@/lib/gallery';

export function ProjectGallery({ project, locale }: { project: Project; locale: Locale }) {
  const t = useTranslations('common');
  const rtl = locale === 'ar';
  const reduced = useReducedMotion();
  const gallery = project.gallery;
  const [open, setOpen] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const resume = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const image = open === null ? null : gallery[open];
  const move = (delta: number) => setOpen((current) => current === null ? null : (current + delta + gallery.length) % gallery.length);

  // A touch or a drag pauses the drift, and it resumes a moment after the hand leaves.
  function pause() {
    if (resume.current) clearTimeout(resume.current);
    setPaused(true);
  }
  function scheduleResume() {
    if (resume.current) clearTimeout(resume.current);
    resume.current = setTimeout(() => setPaused(false), 1200);
  }
  useEffect(() => () => { if (resume.current) clearTimeout(resume.current); }, []);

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
  const copies = reduced || gallery.length < 2 ? 1 : 2;
  const duration = `${Math.max(18, gallery.length * 7)}s`;

  return <>
    <div className={`project-banner${paused ? ' is-paused' : ''}`} dir={rtl ? 'rtl' : 'ltr'}
      onMouseEnter={pause} onMouseLeave={() => setPaused(false)}
      onTouchStart={pause} onTouchEnd={scheduleResume} onPointerDown={pause} onPointerUp={scheduleResume}>
      <div className="project-banner__track" style={{ '--banner-duration': duration } as React.CSSProperties}>
        {Array.from({ length: copies }, (_, copy) => gallery.map((item, position) => <figure className="project-banner__item" key={`${copy}-${item.src}`} aria-hidden={copy === 1 || undefined}>
          <button type="button" className="project-banner__open" onClick={() => setOpen(position)} tabIndex={copy === 1 ? -1 : 0} aria-label={`${t('openImage')}: ${galleryAlt(project, position, locale)}`}>
            <Image src={item.src} unoptimized={isRuntimeImage(item.src)} width={1440} height={900} alt={copy === 1 ? '' : galleryAlt(project, position, locale)} sizes="(max-width: 720px) 70vw, 40vw" loading={copy === 0 && position === 0 ? 'eager' : 'lazy'} priority={copy === 0 && position === 0} />
          </button>
        </figure>))}
      </div>
    </div>
    <AnimatePresence>{image && <motion.dialog className="lightbox" dir={rtl ? 'rtl' : 'ltr'} aria-label={galleryAlt(project, open ?? 0, locale)} ref={dialog} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={reduced ? undefined : { opacity: 0 }} transition={{ duration: reduced ? 0 : 0.18 }} onCancel={(event) => { event.preventDefault(); setOpen(null); }} onClick={(event) => { if (event.target === event.currentTarget) setOpen(null); }} onKeyDown={containDialogFocus}
      onTouchStart={(event) => { touchStart.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (touchStart.current === null) return;
        const delta = event.changedTouches[0].clientX - touchStart.current;
        touchStart.current = null;
        if (Math.abs(delta) < 45) return;
        move(delta > 0 ? (rtl ? 1 : -1) : (rtl ? -1 : 1));
      }}>
      <button className="lightbox__close" onClick={() => setOpen(null)} type="button" aria-label={t('close')}><X aria-hidden="true" size={22} /></button>
      <button className="lightbox__arrow lightbox__arrow--prev" onClick={() => move(-1)} type="button" aria-label={t('previousImage')}><Prev aria-hidden="true" size={22} /></button>
      <figure className="lightbox__figure"><Image src={image.src} unoptimized={isRuntimeImage(image.src)} width={1440} height={900} alt={galleryAlt(project, open ?? 0, locale)} sizes="100vw" priority /><figcaption>{t('imageCount', { current: String(open! + 1), total: String(gallery.length) })} — {galleryAlt(project, open ?? 0, locale)}</figcaption></figure>
      <button className="lightbox__arrow lightbox__arrow--next" onClick={() => move(1)} type="button" aria-label={t('nextImage')}><Next aria-hidden="true" size={22} /></button>
    </motion.dialog>}</AnimatePresence>
  </>;
}
