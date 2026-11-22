# BRIEF — life-of-an-engineer

- **Outcome:** A responsive, accessible, multi-route React portfolio with Morning/Afternoon/Night themes and dedicated experience/project pages; Express contact/admin behavior remains compatible.
- **Scope:** `portfolio` repo; root Express static/SPA integration, `client/` TSX/Tailwind app, required routes, theme switching, skill dialog, contact UI, resume asset, and focused tests.
- **Source of truth:** Owner's “Life of an Engineer” specification, the read-only attached “world-class portfolio” specification, and supplied resume.
- **Constraints:** React Router, strict TypeScript, Tailwind, Framer Motion, GSAP, Three.js/R3F, Lenis, Motion One, Lottie, and shadcn/Radix primitives; preserve Express/MongoDB API/admin; use reduced-motion and accessible fallbacks; no invented claims.
- **Acceptance:** Every required route resolves directly; project/experience cards navigate to detail pages; theme switch works globally; skills open an accessible dialog; production build/typecheck/tests pass; Express contact/admin/legacy paths remain.
- **Shape:** Phased — cross-module frontend migration with routing, animation, and performance/accessibility requirements.
- **Risk:** Medium — frontend dependency/build and route integration; no DB/API contract change.
- **Assumptions:** Existing deployment builds and serves `client/dist`; confirm against deployment configuration.
- **Open questions:** No calendar booking URL or deployment target is present; mailto scheduling fallback is used.
