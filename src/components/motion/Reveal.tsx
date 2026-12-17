'use client';

import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

export function Reveal({ children, className, delay = 0, as = 'div' }: { children: ReactNode; className?: string; delay?: number; as?: 'div' | 'section' | 'li' }) {
  const reduced = useReducedMotion();
  const Component = as === 'section' ? motion.section : as === 'li' ? motion.li : motion.div;
  return <Component className={className} initial={reduced ? false : { y: 18 }} animate={reduced ? { y: 0 } : undefined} whileInView={{ y: 0 }} viewport={{ once: true, amount: 0.08 }} transition={{ duration: reduced ? 0 : 0.48, delay: reduced ? 0 : delay, ease: [0.21, 0.61, 0.35, 1] }}>{children}</Component>;
}

export function Rule({ className = '' }: { className?: string }) { return <div className={`rule ${className}`} aria-hidden="true" />; }
