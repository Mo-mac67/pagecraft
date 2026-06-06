import type { Theme } from '@/types/site';

const RADIUS: Record<Theme['radius'], string> = {
  none: '0px',
  sm: '0.25rem',
  md: '0.5rem',
  lg: '0.75rem',
  xl: '1.25rem',
};

/** Theme -> CSS custom-property declarations (the `:root { … }` body). */
export function themeVars(theme: Theme): string {
  const c = theme.colors;
  return [
    `--pc-primary:${c.primary}`,
    `--pc-secondary:${c.secondary}`,
    `--pc-accent:${c.accent}`,
    `--pc-bg:${c.bg}`,
    `--pc-surface:${c.surface}`,
    `--pc-text:${c.text}`,
    `--pc-muted:${c.muted}`,
    `--pc-border:${c.border}`,
    `--pc-font-heading:${theme.fonts.heading}`,
    `--pc-font-body:${theme.fonts.body}`,
    `--pc-radius:${RADIUS[theme.radius]}`,
  ].join(';');
}

/** A Google Fonts <link> URL for the theme's fonts, or null. */
export function googleFontsHref(theme: Theme): string | null {
  const fams = theme.fonts.googleFonts;
  if (!fams || !fams.length) return null;
  const q = fams
    .map((f) => 'family=' + encodeURIComponent(f).replace(/%20/g, '+') + ':wght@400;500;600;700;800')
    .join('&');
  return `https://fonts.googleapis.com/css2?${q}&display=swap`;
}

/** Full <style> + font <link> markup for the published site head. */
export function themeHeadMarkup(theme: Theme): string {
  const href = googleFontsHref(theme);
  const link = href
    ? `<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="${href}">`
    : '';
  return `${link}<style id="pc-theme">:root{${themeVars(theme)}}</style>`;
}
