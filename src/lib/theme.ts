export const THEME_COOKIE = 'kodar-theme';
export type Theme = 'dark' | 'light';

/** Light is the default a first-time visitor sees; dark is a choice they make. */
export const DEFAULT_THEME: Theme = 'light';

export function parseTheme(value?: string | null): Theme {
  if (value === 'light') return 'light';
  if (value === 'dark') return 'dark';
  return DEFAULT_THEME;
}
