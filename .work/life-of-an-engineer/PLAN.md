# PLAN — life-of-an-engineer

Each slice is independently verifiable and cut along call-graph boundaries, not layers.

| # | Slice | Files | Interface/contract touched | Requirements / properties | Tests | Verify command | Depends on |
|---|---|---|---|---|---|---|---|
| 1 | Convert client to strict TSX/Tailwind and route shell | `client/src/**`, client config/manifest | React Router paths and global theme state | R1, R2, R7; P1, P2 | Typecheck, route/theme tests | `npm run typecheck --prefix client`; targeted Vitest | — |
| 2 | Implement data-backed experience/project/certification/contact routes | `client/src/pages/**`, `client/src/data/**`, focused tests | Existing `POST /api/contact` unchanged | R3–R9; P3–P8 | skill dialog, cards, form/API tests | `npm test --prefix client`; direct route smoke checks | 1 |
| 3 | Serve SPA deep links while preserving backend routes | `app.js`, root package scripts, README | Express route fallback; existing API/admin contracts | R1, R6; P1, P5, P6 | Server route/API smoke checks | `npm run build`; safe local Express smoke test | 1, 2 |
| 4 | Measure performance, accessibility, and responsive behavior | Relevant client pages/components/tests | No API change | R2, R8; P2, P7 | keyboard/reduced-motion/viewport checks | Lighthouse audit + targeted tests | 1–3 |
| 5 | Checkpoint: all configured gates green | — | All listed contracts | All | Client tests/typecheck/build and server smoke checks | `npm test`; `npm run typecheck`; `npm run build` | 1–4 |

## Risks

- R3F, Lottie, Lenis, and GSAP can add bundle/animation cost → route/lazy split, provide DOM fallback, and measure.
- `app.js` and `models/contact.js` contain pre-existing uncommitted edits → preserve them; touch only public route/static integration.
- Deployment configuration is unknown → document the client build requirement and confirm hosting before release.
- Lighthouse thresholds cannot be claimed until measured on representative production hardware/hosting.
