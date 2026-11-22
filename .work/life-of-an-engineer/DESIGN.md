# Life of an Engineer — Motion-First Design

## Problem

Recruiters and collaborators need to understand Mahammad Tarik's experience, skills, projects, and credentials through a memorable portfolio that still communicates clearly.
The current React/Vite app has working routes, theme switching, route fades, and small reveal animations, but most route content remains card-based and still/static relative to the supplied brief.
The supplied screenshots also show the left side of the header and hero content clipped at desktop width; this must be resolved before adding more visual complexity.
The owner selected a phased, performant motion-first redesign: one persistent WebGL environment, page-specific interactive scenes, and a route journey that remains accessible without animation or WebGL.

## Context

- **FACT:** Repo is `portfolio`; this continues `.work/life-of-an-engineer/`. Source is the owner's latest motion-system prompt and two supplied browser screenshots; there is no Jira ticket.
- **FACT:** Public app is React 19, Vite 8, React Router 7, TypeScript, Tailwind 4, Express 5, and MongoDB/Mongoose. Client tests use Vitest and Testing Library.
- **FACT:** Client dependencies already include Three.js, React Three Fiber, Framer Motion, GSAP, Lenis, Motion One, and Lottie. `@react-three/drei` is not present in the client manifest and would be a new dependency.
- **FACT:** Current client has route-level lazy loading and pages for home, about, skills, experience/details, projects/details, certifications, achievements, and contact. Contact still uses the existing `POST /api/contact`.
- **FACT:** Current static dataset includes the owner profile, work history, projects, a GitHub URL, and owner-provided project metrics. No GitHub activity API or live cloud/clinical system integration exists.
- **FACT:** The browser screenshots supplied with this request show content cut off at the left edge and a largely decorative page hero; use them as a responsive-cropping acceptance case.
- **FACT:** No `.sdlc` overlay, `docs/architecture-context.md`, local rules, or `docs/kb/` entry exists. The repository uses framework defaults.
- **FACT:** Graphify is unavailable; blast-radius relationships below are **INFERRED (text search and inspected imports/routes)**.
- **FACT:** The app has no infrastructure/deployment configuration in scope. Existing Express and MongoDB behavior must remain unchanged.
- **DECISION:** No audio in the first motion phase; the brief makes it optional and no audio assets or preferred sound behavior were supplied. No autoplay audio.
- **DECISION:** Do not present illustrative GitHub activity as live data. The workstation may show only owner-provided/static labels unless a public-data integration is approved separately.
- **DECISION:** The Emmes workflow visualization is conceptual and educational. It is not a claim about Emmes production architecture, infrastructure, patient data, or internal systems.

## Blast radius

| Consumer / area | Relationship | Confidence | Compatibility |
|---|---|---|---|
| `App.tsx` / shared site layout | Owns one persistent canvas, theme/motion preferences, cursor layer, and route transitions | INFERRED (imports and render tree) | Keep a semantic DOM route and fallback when WebGL is unavailable. |
| `PageTransition.tsx` / all routes | Determines route entry/exit and scroll reset | INFERRED (text search) | Preserve deep links and ensure transition completion never blocks navigation. |
| Home, About, Skills, Experience, Projects, detail, Certifications, Achievements, Contact pages | Receive scene identity, scroll effects, and page-specific interaction | INFERRED (React Router map) | No route contract or content-schema break. |
| `ThemeProvider.tsx` / `ThemeAtmosphere.tsx` | Existing global theme and CSS atmosphere | INFERRED (imports) | Keep theme selection; replace redundant static decoration with one coordinated scene. |
| Existing `POST /api/contact`, admin, and legacy EJS routes | Unchanged backend consumers | FACT for routes in inspected `app.js`; request contract confirmed earlier | No new server/API/database change. |
| `client/package.json` / lockfile | Add the missing Drei package if selected implementation needs its helpers | FACT (manifest inspection) | Pin through the existing npm lockfile; run dependency/security checks. |

No cross-repository consumer was identified. Graphify was unavailable; dynamic imports and client-only route composition may not be fully discoverable by text search.

## Options

1. **One shared, persistent R3F canvas with route-specific scene layers (selected).** A single lazy-loaded Canvas sits behind the semantic app shell. Theme and current route select scene palette, particles, nodes, and page-specific visualizations. Framer Motion handles route transitions, GSAP/ScrollTrigger handles scroll storytelling, Lenis owns optional smooth scrolling, Motion One handles the pointer layer, and Lottie is limited to small local decorative moments. This matches the owner's explicit global-WebGL direction and avoids multiplying WebGL contexts.
2. **DOM/SVG scenes per page with WebGL only on Skills and Home.** Lower GPU/bundle cost and simpler accessibility, but does not meet the requested persistent global environment and weakens continuity between routes.

**Decision:** Option 1, with the degradation and resource limits below. This follows the owner's explicit choice of a persistent WebGL scene and phased performance-first implementation. Do not mount independent canvases on each route.

## Design

### Data

- No database/schema changes. Add a typed, local `SceneDefinition` map keyed by the existing route slug and theme; it contains only visual configuration (palette, bounded node/particle counts, motion preset, accessible scene description).
- Keep content in existing typed portfolio data. Use the existing owner profile image on Home; no generated portrait/avatar intended to represent the owner.
- Show no live GitHub counters, commit stream, AWS traffic, GraphQL topology, or clinical/patient activity unless backed by an explicitly approved public source. Static terminal labels must not imply real-time data.
- Project visualizations are illustrative. Accuracy, sample, and time figures remain owner-provided and labeled as such.
- Emmes route may cite public Emmes CRO/EDC/RTSM pages already recorded in the existing design. Any `Patient → Site → EDC → GraphQL → AWS → Database` visualization must say **conceptual workflow, not Emmes production architecture**; do not use patient data or internal system claims.

### API contract

- No new endpoint, event, database write, or API dependency.
- Preserve `POST /api/contact` payload and response, rate limiting, storage, session, and admin behavior.
- No telemetry or analytics are introduced to pursue the aspirational five-minute visit duration. Validate engagement later through consented usability sessions or an approved analytics decision.
- If live GitHub activity is approved later, define a separate contract/adapter, cache and rate-limit policy, and outage behavior before wiring it into the scene.

### Front end

**Shared runtime**

- Fix the screenshot's horizontal clipping first. Add viewport tests/checks at 320, 375, 768, 1024, and 1440 CSS pixels; no page may create horizontal scrolling or clip the primary heading/navigation.
- Add one motion runtime above the route tree: theme/motion preferences, shared scroll coordinator, pointer effect, route scene identity, and a lazily loaded global Canvas. Do not create a second runtime per route.
- Load R3F/Drei after the first contentful render/idle opportunity. Use one Canvas with bounded instanced geometry; cap device pixel ratio and particle counts, pause when the document is hidden, and clean all listeners, GSAP contexts, ScrollTriggers, and RAF work on unmount.
- Default supported desktop scene: at most 160 particles and 48 technology nodes; mobile/low-power scene: at most 48 particles and 16 nodes. These are initial budgets to be measured, not claims about current output.
- Keep all text, links, forms, and primary controls in HTML. Canvas is `aria-hidden`; provide a DOM/list alternative for planet controls.

**Motion coordination**

- Framer Motion owns route entry/exit and shared layout transitions (target 350 ms maximum for ordinary route navigation).
- GSAP + ScrollTrigger owns section-based story and visualization progress. Scope animations to a route root and revert the context on route change.
- Lenis is a single optional scroll coordinator, not one instance per page; it must integrate with ScrollTrigger once and fall back to native scrolling when reduced motion is requested or initialization fails.
- Motion One drives the lightweight decorative cursor/ripple without React state updates per pointer frame. Keep the system cursor visible unless usability testing confirms a safe alternative; cursor effects are disabled on touch and reduced-motion devices.
- Lottie uses only local animation JSON and small accents; never block page content while an animation loads.
- Decorative transitions may continue behind a route change, but route content/keyboard focus must not wait on a 3D camera effect.

**Page worlds and interaction**

| Route | Motion-first treatment | Required non-WebGL interaction |
|---|---|---|
| Home | Sunrise horizon, subtly moving sun/cloud/light, profile portrait, and an abstract workstation scene with monitor/code motifs | Working links and semantic terminal; no fabricated live GitHub/AWS activity |
| About | Journey becomes a scroll-progress timeline/constellation | Keyboard-readable timeline and education |
| Skills | Replace the card grid with orbiting skill planets around Mahammad Tarik; planets move, are clickable, and can be dragged on pointer devices | Focusable skill list/planet buttons open the existing detail dialog; drag is an enhancement, not the only control |
| Experience | Trainity, IIT Dharwad, Emmes become selectable career planets | Each planet is a link to the current detail route |
| Emmes detail | Animated conceptual clinical-workflow visualization; public CRO/EDC/RTSM context and Tarik's contributions remain separated | Static labeled sequence remains available; no internal topology claim |
| IIT Dharwad detail / optical-flow project | Water/motion-vector visualization as a visual metaphor | Text explains owner-provided research facts without pretending to run the research model |
| Resume screening project | Floating document/NLP-match motifs | No real resume upload, parsing, or score-generation service unless separately approved |
| Antenna project | Signal/radial-wave visualization | No electromagnetic solver implied; results remain sourced to owner-provided resume |
| Other projects | Each route receives a matching, bounded visual motif | Case-study text remains directly readable and links remain ordinary anchors |
| Certifications | Small certificate orbit/reveal and the existing PDF dialog | Dialog retains focus management, close control, and PDF open/download links |
| Achievements | Count-up/reveal synchronized to scroll | Reduced-motion displays final values immediately |
| Contact | Night constellation/signal lines that connect to contact choices | Contact form and direct links remain fully usable with effects disabled |
| Not found | Low-intensity ambient scene and short transition | Clear return links |

**Accessibility and motion controls**

- Honor `prefers-reduced-motion` by default: disable continuous scene motion, cursor trails, camera travel, smooth scrolling, and scroll-linked parallax; render a stable CSS/SVG scene and keep all content/interactions available.
- Provide an in-site motion-effects toggle that can reduce/disable animation independently of theme. Persist only this visual preference, never contact data.
- Support keyboard operation, visible focus, meaningful labels, dialog focus management, WCAG 2.1 AA contrast, and a DOM alternative for canvas-only information.
- Audio is out of this phase. If added later, it is off by default, starts only after explicit user action, and has a visible persistent mute control.

### Sequencing, rollout, and rollback

1. **Phase 0 — Responsive baseline:** reproduce and fix the clipped desktop screenshots; check every current route at the agreed viewport sizes; preserve current route/API behavior.
2. **Phase 1 — Shared motion runtime:** introduce theme/motion preferences, route transition coordinator, one Lenis/ScrollTrigger lifecycle, and a lazy global Canvas with static fallback. Add Drei only if the concrete scene requires it; update the lockfile and dependency checks.
3. **Phase 2 — Interaction worlds:** implement the Skills galaxy, Career universe, Home workstation, Emmes conceptual workflow, and project-specific visual metaphors, one route family at a time.
4. **Phase 3 — Scroll/hover polish:** apply GSAP section progress, Lottie micro-accents, Motion One cursor/ripples, and responsive/reduced-motion variants. No effect may hide essential content or control.
5. **Phase 4 — Verification:** route-by-route browser test; keyboard and reduced-motion passes; CPU/GPU/frame profiling; Lighthouse on production build and named viewport/device; compare budgets below.

No feature flag service exists. The in-app motion toggle and runtime `enabled` setting are the rollback seam; setting motion off restores the current semantic interface. Roll back the global Canvas/runtime without changing routes, contact API, MongoDB, admin, or EJS pages.

### Correctness properties

- **P1 (R10):** For every existing public route and default motion preference, the page has ambient motion, route/hero entry, scroll or interaction response, and at least one route-relevant animated element; no route depends on animation to reveal required information.
- **P2 (R11):** For every route transition, exactly one shared Canvas is mounted; route change updates its scene identity without creating a second WebGL context.
- **P3 (R12):** At every supported viewport, the primary heading, navigation, profile image, and essential actions are fully visible with no horizontal page overflow.
- **P4 (R13):** For `prefers-reduced-motion` or the explicit motion-off setting, continuous motion, cursor trails, smooth scrolling, and camera travel stop while every route, control, link, and data value remains available.
- **P5 (R14):** Every skill has a mouse, touch/click, and keyboard path to its existing skill details; dragging is never the only way to select or inspect a planet.
- **P6 (R15):** Each experience planet routes to its matching existing detail page; unavailable WebGL falls back to semantic links.
- **P7 (R16):** Emmes diagrams identify themselves as conceptual; public company facts and owner experience remain distinct and no private topology or patient data is shown.
- **P8 (R17):** Project visual metaphors do not trigger claims of live inference/simulation; numerical results are owner-provided and remain labeled.
- **P9 (R18):** No GitHub/AWS/clinical “live” status appears without a working, named data source; no audio starts without user action.
- **P10 (R19):** Canvas, scroll, cursor, and route animations stay within configured resource budgets and clean up on route change, tab hide, and unmount.

### LLM trade-off

N/A — no model is called by the website.

## NFR decisions

| Area | Decision |
|---|---|
| Cardinality | One owner, one shared Canvas, at most 160 desktop particles/48 desktop nodes and 48 mobile particles/16 mobile nodes. No database/catalog growth. |
| Availability | Static route content must work without WebGL or external data. Existing Express contact availability behavior is unchanged; contact outage keeps direct email available. |
| Degradation | WebGL failure, unsupported device, or motion-off uses static CSS/SVG scenes. GitHub/API unavailability cannot make a route fail; no GitHub API is in phase 1. |
| Replay | Motion is client-only and has no writes/events to replay. Route changes reset route-scoped timelines; they do not replay submissions or external calls. |
| Seam | One `motionEnabled` runtime seam and one global Canvas; disable both to return to a stable CSS page. No feature-flag service, migration, or backend rollback. |
| Performance | Target Lighthouse Performance >90 and Accessibility >95. Core Web Vitals p75: LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1. Initial app shell ≤200 KiB gzip; lazy WebGL chunk ≤300 KiB gzip and must not block first content. Measure on the production build; targets are not yet verified. |
| Animation | Target 55+ FPS on a named desktop reference device and 30 FPS on a named mid-range mobile reference device; pause when hidden; 60 FPS remains a best-case goal, not a universal guarantee. Route transitions ≤350 ms. |
| Accessibility | WCAG 2.1 AA target; reduced-motion mode has zero continuous animation and preserves full information and controls. Verify with keyboard and assistive-technology checks. |
| Security/privacy | No browser tokens or secrets; no patient/clinical records; no contact data in animation state, URLs, analytics, or logs. New Drei dependency is subject to supply-chain review. |
| Engagement | “Spend 5+ minutes” is a product hypothesis, not a technical guarantee. No analytics is added; validate through a consented usability study unless the owner approves an analytics plan. |

Pillars: cardinality, degradation, replay, and seam are stated above.

## Security and compliance triggers

- Security touchpoints: new client dependency (`@react-three/drei` if required), public external-data integration if later added, browser pointer events, and existing contact form. Keep external data optional and sanitized; do not introduce new server endpoints or broaden CORS.
- No credentials, real GitHub tokens, contact values, patient data, clinical records, or internal Emmes architecture may enter the scene or bundle.
- The repo has no `.sdlc` overlay selecting compliance regimes. Do not infer a regime from Emmes/CRO branding; this portfolio does not process clinical trial data.
- The initial design adds no external GitHub/AWS API. If live GitHub activity is added later, reassess data minimization, rate limits, privacy, and dependency/security boundaries first.

## Open questions

| id | severity | where | finding | evidence | owner |
|---|---|---|---|---|---|
| AD-1 | gap | performance verification | Lighthouse and frame-rate targets need a named production host/device matrix; no deployment target is present. | Repo and config inspection; no deployment configuration found. | owner |
| AD-2 | gap | GitHub workstation visualization | The prompt requests GitHub activity, but the app has only a profile URL and no activity API/data contract. Phase 1 uses non-live owner-approved labels; approve a public API integration separately if live activity is required. | `client/src/data/portfolio.ts` and current route data; no API call found. | owner |
| AD-3 | gap | user engagement | Five-minute exploration goal has no measurement plan or approved analytics; validate with a usability study before choosing tracking. | No analytics dependency/configuration found. | owner |
| AD-4 | gap | dependency supply chain | Drei is requested but not installed; confirm compatible version/licence and review before adding it. | `client/package.json` inspection. | author |
| AD-5 | gap | code graph | Graphify unavailable; blast-radius map is inferred from inspected routes/imports. | `graphify --version` unavailable. | author |

**Next step:** Run an independent architecture review in a fresh session against this design and the owner's motion brief; after its findings are resolved, write an implementation plan and start Phase 0.

**Status:** 0 blocking, 0 major, 0 minor, 5 gap.
