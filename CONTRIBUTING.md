# Contributing to Pagecraft

Thanks for helping make a free website builder for everyone! 🎉

## Dev setup
```bash
npm install
npm run dev        # start the builder
npm run typecheck  # TypeScript check
npm run build      # production build
```

## Project structure
- `src/types/site.ts` — the data model (the contract everything depends on).
- `src/blocks/` — block components (`Blocks.tsx`) + the registry (`registry.tsx`) that drives the
  add-block menu and the schema-based properties form.
- `src/render/` — `PageRenderer` (shared by editor + export), `generateSite.ts` (browser SSG), theme/markdown.
- `src/editor/` — the builder UI (Topbar, LeftPanel, Canvas, PropertiesPanel, PublishModal).
- `src/github/` — GitHub publish (token auth + Git Trees API).
- `src/templates/` — the starter templates.
- `src/i18n/` — UI translations (`en.json`, `fa.json`).

## How to add…

**A block:** add a component to `src/blocks/Blocks.tsx`, register it in `src/blocks/registry.tsx`
(icon, default props, and a `fields` schema), and add its type to `src/types/site.ts`’s `BlockPropsMap`.

**A theme:** add a preset to `src/themes/presets.ts`.

**A template:** add an entry to `src/templates/index.ts` using the `site()/page()/block()` helpers.

**A language:** add `src/i18n/<lang>.json` and register it in `src/i18n/index.ts`
(add to `UI_LOCALES`, and to `RTL_LOCALES` if right-to-left).

## Guidelines
- Keep blocks **theme-agnostic** — use the design-token classes (`bg-brand`, `text-ink`,
  `font-heading`, `rounded-theme`, …), never hardcoded colors.
- Use **logical** spacing utilities (`ps-`, `pe-`, `ms-`, `me-`, `text-start`) so RTL works.
- Run `npm run typecheck` before opening a PR.

By contributing you agree your work is licensed under the project’s MIT license.
