# Universal Portfolio Library

This is the app-internal home for the portfolio UI, reusable TypeScript components, shared data,
and named constants. Keep it inside the tracked client so the website can consume it without a
second package or release process.

## Folders

- `components/` — reusable, presentation-focused TSX UI. Keep page-specific and API-aware
  components with their page or feature.
- `data/json/` — static JSON only for content that is not managed by the portfolio API. Database-
  managed content remains API-owned; do not copy it here as a fallback.
- `data/` — TypeScript static portfolio content and image metadata.
- `constants/` — shared routes, meaningful limits, and other values used in multiple places.
- `utils/` — small, pure helpers that are genuinely shared.
- `pages/` — TSX route views.
- `source/` — staged TSX app/bootstrap entry files; these are not the active client entry yet.
- `test/` — TypeScript test setup and TSX tests.
- `assets/` — migrated source assets; public website assets remain under `client/public/`.
- `docs/` — Markdown documentation for library conventions and usage.

## Conventions

- Use Tailwind CSS utility classes for component styling. Shared fonts, animation tokens, keyframes,
  global base styles, and reduced-motion behavior live in `client/src/index.css`.
- Keep pages keyboard accessible: use semantic landmarks and headings, visible focus indicators,
  meaningful image text alternatives, and native controls with accessible names. Hide decorative
  visuals from assistive technology, announce dynamic updates, and preserve reduced-motion support.
- Keep React components and pages in `.tsx`; use `.ts` for data, utilities, and other non-JSX code.
  Keep JavaScript only for tool configuration files whose loaders expect it.
- Add a value as a named constant when it is repeated or has a meaningful shared purpose; do not
  extract every one-off literal.
- Use CSS custom properties for runtime theme values such as colors.
- Keep components independent of page data and API calls. Pass data through explicit props.
- API-managed content remains owned by the existing server. The migrated static dataset is not a
  fallback for admin-managed records.
- `client/src/main.tsx` and `client/src/App.tsx` remain the active client entry until the next
  integration slice connects these staged routes to the existing API and admin routes.
