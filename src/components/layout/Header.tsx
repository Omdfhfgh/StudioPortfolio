'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, MoveUpRight, X } from 'lucide-react';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';
import { Logo } from '@/components/brand/Logo';
import type { Locale } from '@/config/site';
import type { Theme } from '@/lib/theme';
import { containDialogFocus } from '@/lib/dialog-focus';
import { ThemeToggle } from '@/components/layout/ThemeToggle';

const items = [ ['/', 'home'], ['/work', 'work'], ['/services', 'services'], ['/about', 'about'] ] as const;
export function Header({ locale, theme = 'light' }: { locale: Locale; theme?: Theme }) {
  const t = useTranslations('nav');
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuId = useId();
  const other = locale === 'en' ? 'ar' : 'en';
  const rtl = locale === 'ar';
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    element?.showModal();
    element?.querySelector<HTMLElement>('a')?.focus();
    const original = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { element?.close(); document.body.style.overflow = original; previousFocus?.focus(); };
  }, [open]);
  function switchLanguage() {
    router.replace(pathname, { locale: other });
    setOpen(false);
  }
  return <>
    <a href="#main" className="skip-link">{t('skip')}</a>
    <header className="header" data-menu-open={open} data-scrolled={scrolled}>
      <div className="header__inner">
        <Link href="/" aria-label={`${t('home')} — ${locale === 'en' ? 'Kodar' : 'كودر'}`} className="brand-link" onClick={() => setOpen(false)}><Logo locale={locale} /></Link>
        <nav className="header__nav" aria-label={t('home')}>
          {items.map(([href, key]) => <Link key={href} href={href} className="nav-link" aria-current={pathname === href ? 'page' : undefined}>{t(key)}</Link>)}
        </nav>
        <div className="header__actions">
          <ThemeToggle label={t('theme')} initial={theme} />
          <button className="locale-toggle" onClick={switchLanguage} lang={other} aria-label={`${other === 'ar' ? 'عربي' : 'EN'} — ${t('language')}`}>{other === 'ar' ? 'عربي' : 'EN'} <MoveUpRight aria-hidden="true" size={13} strokeWidth={1.6} /></button>
          <Link href="/contact" className={`button button--nav${pathname === '/contact' ? ' button--active' : ''}`}><span>{t('contact')}</span><ArrowUpRight size={15} aria-hidden="true" /></Link>
          <button className="menu-button" type="button" aria-label={open ? t('close') : t('menu')} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((v) => !v)}>
            <AnimatePresence mode="wait" initial={false}>{open ? <motion.span key="close" initial={{ opacity: 0, rotate: -30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: 30 }}><X aria-hidden="true" size={21} /></motion.span> : <motion.span key="open" initial={{ opacity: 0, rotate: 30 }} animate={{ opacity: 1, rotate: 0 }} exit={{ opacity: 0, rotate: -30 }}><Menu aria-hidden="true" size={21} /></motion.span>}</AnimatePresence>
          </button>
        </div>
      </div>
    </header>
    <AnimatePresence>
      {open && <motion.dialog ref={dialog} id={menuId} className="mobile-menu" aria-label={t('menu')} dir={rtl ? 'rtl' : 'ltr'} initial={{ opacity: 0, y: reduced ? 0 : -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : 0.22, ease: 'easeOut' }} onCancel={(event) => { event.preventDefault(); setOpen(false); }} onKeyDown={containDialogFocus}>
        <nav aria-label={t('home')} className="mobile-menu__nav">
          {items.map(([href, key], i) => <Link key={href} href={href} className="mobile-menu__link" onClick={() => setOpen(false)}><span className="mobile-menu__index">0{i + 1}</span><span>{t(key)}</span><ArrowUpRight size={19} aria-hidden="true" /></Link>)}
          <Link href="/contact" className="mobile-menu__link" onClick={() => setOpen(false)}><span className="mobile-menu__index">05</span><span>{t('contact')}</span><ArrowUpRight size={19} aria-hidden="true" /></Link>
          <ThemeToggle label={t('theme')} variant="menu" initial={theme} />
          <button className="mobile-menu__language" onClick={switchLanguage}>{t('language')} <ArrowUpRight size={16} aria-hidden="true" /></button>
        </nav>
        <button type="button" className="mobile-menu__close" aria-label={t('close')} onClick={() => setOpen(false)}><X size={21} aria-hidden="true" /></button>
      </motion.dialog>}
    </AnimatePresence>
  </>;
}
