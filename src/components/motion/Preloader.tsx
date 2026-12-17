'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useTranslations } from 'next-intl';

export function Preloader() {
  const t = useTranslations('common');
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    try {
      if (window.sessionStorage.getItem('studio-intro-seen') === '1') return;
      window.sessionStorage.setItem('studio-intro-seen', '1');
      const showTimer = window.setTimeout(() => setVisible(true), 0);
      const hideTimer = window.setTimeout(() => setVisible(false), reduced ? 120 : 720);
      return () => { window.clearTimeout(showTimer); window.clearTimeout(hideTimer); };
    } catch { return undefined; }
  }, [reduced]);
  return <AnimatePresence>{visible && <motion.div className="preloader" aria-hidden="true" initial={{ opacity: 1 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : .35 }}><span className="preloader__mark">{`{·}`}</span><span className="preloader__label">{t('loading')}</span></motion.div>}</AnimatePresence>;
}
