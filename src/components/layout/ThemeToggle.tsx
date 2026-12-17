'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { THEME_COOKIE, type Theme } from '@/lib/theme';

export function ThemeToggle({ label, variant = 'icon' }: { label: string; variant?: 'icon' | 'menu' }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
  }, []);

  function toggle() {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    try { window.localStorage.setItem(THEME_COOKIE, next); } catch { /* storage can be blocked */ }
    setTheme(next);
  }

  const icon = theme === 'dark' ? <Sun size={16} strokeWidth={1.7} aria-hidden="true" /> : <Moon size={16} strokeWidth={1.7} aria-hidden="true" />;

  if (variant === 'menu') {
    return <button type="button" className="mobile-menu__theme" onClick={toggle}>{icon}<span>{label}</span></button>;
  }
  return <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} aria-pressed={theme === 'light'}>{icon}</button>;
}
