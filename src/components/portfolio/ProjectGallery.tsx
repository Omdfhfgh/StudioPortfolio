'use client';

import Image from 'next/image';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useCallback, useEffect, useRef, useState } from 'react';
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
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const previousFocus = useRef<HTMLElement | null>(null);
  const touchStart = useRef<number | null>(null);

  const goTo = useCallback((next: number) => {
    const target = (next + gallery.length) % gallery.length;
    setIndex(target);
    const element = track.current;
    if (element) {
      const slide = element.scrollWidth / gallery.length;
      element.scrollTo({ left: target * slide, behavior: reduced ? 'auto' : 'smooth' });
    }
  }, [gallery.length, reduced]);

  function onScroll() {
    const element = track.current;
    if (!element) return;
    const slide = element.scrollWidth / gallery.length;
    if (!slide) return;
    const position = Math.round(Math.abs(element.scrollLeft) / slide);
    if (position !== index && position < gallery.length) setIndex(position);
  }

  const image = open === null ? null : gallery[open];
  const move = (delta: number) => setOpen((current) => current === null ? null : (current + delta + gallery.length) % gallery.length);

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
  const many = gallery.length > 1;

  return <>
    <div className="project-gallery" dir={rtl ? 'rtl' : 'ltr'}>
      <div className="project-gallery__viewport" ref={track} onScroll={onScroll} tabIndex={many ? 0 : -1}
        role={many ? 'group' : undefined} aria-label={many ? t('gallery') : undefined}
        onKeyDown={(event) => {
          if (!many) return;
          if (event.key === 'ArrowRight') { event.preventDefault(); goTo(index + (rtl ? -1 : 1)); }
          if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(index + (rtl ? 1 : -1)); }
        }}>
        {gallery.map((item, position) => <figure className="project-gallery__slide" key={item.src} aria-hidden={position !== index}>
          <button type="button" className="project-gallery__open" onClick={() => setOpen(position)} aria-label={`${t('openImage')}: ${galleryAlt(project, position, locale)}`}>
            <Image src={item.src} unoptimized={isRuntimeImage(item.src)} width={1440} height={900} alt={galleryAlt(project, position, locale)} sizes="(max-width: 720px) 92vw, 78vw" priority={position === 0} loading="eager" />
          </button>
        </figure>)}
      </div>
      {many && <div className="project-gallery__bar">
        <button type="button" className="project-gallery__arrow" onClick={() => goTo(index - 1)} aria-label={t('previousImage')}><Prev aria-hidden="true" size={18} /></button>
        <ul className="project-gallery__dots">{gallery.map((item, position) => <li key={item.src}><button type="button" className={position === index ? 'is-current' : undefined} onClick={() => goTo(position)} aria-label={`${t('imageCount', { current: String(position + 1), total: String(gallery.length) })}`} aria-current={position === index} /></li>)}</ul>
        <p className="project-gallery__count" aria-live="polite">{t('imageCount', { current: String(index + 1), total: String(gallery.length) })}</p>
        <button type="button" className="project-gallery__arrow" onClick={() => goTo(index + 1)} aria-label={t('nextImage')}><Next aria-hidden="true" size={18} /></button>
      </div>}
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
