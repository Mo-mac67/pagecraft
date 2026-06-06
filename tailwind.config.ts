import type { Config } from 'tailwindcss';

// Builder chrome uses Tailwind directly. Generated-site blocks use Tailwind
// utilities that read CSS variables (design tokens) so themes restyle everything.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // site design tokens (consumed by blocks via bg-brand, text-ink, etc.)
        brand: 'var(--pc-primary)',
        'brand-2': 'var(--pc-secondary)',
        accent: 'var(--pc-accent)',
        ink: 'var(--pc-text)',
        muted: 'var(--pc-muted)',
        surface: 'var(--pc-surface)',
        canvas: 'var(--pc-bg)',
        line: 'var(--pc-border)',
      },
      fontFamily: {
        heading: 'var(--pc-font-heading)',
        body: 'var(--pc-font-body)',
      },
      borderRadius: {
        theme: 'var(--pc-radius)',
      },
    },
  },
  plugins: [],
} satisfies Config;
