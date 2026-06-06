import type { Theme } from '@/types/site';

// A palette of ready-made themes. Blocks read these as CSS variables, so
// switching a theme restyles the entire site instantly.
export const THEME_PRESETS: Theme[] = [
  {
    id: 'aurora',
    name: 'Aurora',
    mode: 'light',
    colors: { primary: '#2563eb', secondary: '#1e293b', accent: '#f59e0b', bg: '#ffffff', surface: '#f1f5f9', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' },
    fonts: { heading: "'Plus Jakarta Sans', sans-serif", body: "'Inter', sans-serif", googleFonts: ['Plus Jakarta Sans', 'Inter'] },
    radius: 'lg',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    mode: 'dark',
    colors: { primary: '#6366f1', secondary: '#e2e8f0', accent: '#22d3ee', bg: '#0b1020', surface: '#141a2e', text: '#e8edf7', muted: '#94a3b8', border: '#243049' },
    fonts: { heading: "'Space Grotesk', sans-serif", body: "'Inter', sans-serif", googleFonts: ['Space Grotesk', 'Inter'] },
    radius: 'lg',
  },
  {
    id: 'forest',
    name: 'Forest',
    mode: 'light',
    colors: { primary: '#059669', secondary: '#14532d', accent: '#ca8a04', bg: '#ffffff', surface: '#f0fdf4', text: '#0b231a', muted: '#4b6358', border: '#d7e8de' },
    fonts: { heading: "'Sora', sans-serif", body: "'Inter', sans-serif", googleFonts: ['Sora', 'Inter'] },
    radius: 'md',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    mode: 'light',
    colors: { primary: '#e11d48', secondary: '#7c2d12', accent: '#f97316', bg: '#fffaf7', surface: '#fff1ea', text: '#2a1208', muted: '#8a5a44', border: '#f2d9cc' },
    fonts: { heading: "'Fraunces', serif", body: "'Inter', sans-serif", googleFonts: ['Fraunces', 'Inter'] },
    radius: 'xl',
  },
  {
    id: 'mono',
    name: 'Mono',
    mode: 'light',
    colors: { primary: '#111111', secondary: '#333333', accent: '#666666', bg: '#ffffff', surface: '#f5f5f5', text: '#111111', muted: '#737373', border: '#e5e5e5' },
    fonts: { heading: "'Inter', sans-serif", body: "'Inter', sans-serif", googleFonts: ['Inter'] },
    radius: 'none',
  },
  {
    id: 'royal',
    name: 'Royal',
    mode: 'dark',
    colors: { primary: '#a855f7', secondary: '#f8fafc', accent: '#f0abfc', bg: '#14091f', surface: '#1f1030', text: '#f3e8ff', muted: '#b39ccb', border: '#3b2353' },
    fonts: { heading: "'Sora', sans-serif", body: "'Inter', sans-serif", googleFonts: ['Sora', 'Inter'] },
    radius: 'lg',
  },
  {
    id: 'vazir',
    name: 'Vazir (RTL)',
    mode: 'light',
    colors: { primary: '#0d9488', secondary: '#0f172a', accent: '#f59e0b', bg: '#ffffff', surface: '#f8fafc', text: '#0f172a', muted: '#64748b', border: '#e2e8f0' },
    fonts: { heading: "'Vazirmatn', sans-serif", body: "'Vazirmatn', sans-serif", googleFonts: ['Vazirmatn'] },
    radius: 'lg',
  },
];

export function themeById(id: string): Theme {
  return THEME_PRESETS.find((t) => t.id === id) ?? THEME_PRESETS[0];
}
