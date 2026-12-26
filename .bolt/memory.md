# Project memory

## Product intent & audience

- Persian-language (RTL) movie/series catalog site powered by the TMDB API, with an English/LTR authentication suite (login, register, subscribe, password reset/change).
- Approved roadmap: full rebuild on React + TypeScript + Vite + Tailwind CSS + Framer Motion (a React-based stack was approved despite the plan mentioning a component framework), with a server-side TMDB proxy.
- Audience: Persian-speaking, mobile-heavy users; unified branding is a goal (legacy site splits across two brands/templates).

## Brand personality & voice

- Target identity: unified dark/light "cinema" theme with Vazirmatn Persian typography; the legacy green-on-black "matrix" auth aesthetic is not carried into the new app.
- Legacy copy inconsistency (mixed English/Persian labels and errors) is a known defect to avoid in the rebuild.

## Visual design & UX direction

- New foundation (Phase 1, approved): Tailwind as the single styling system; Persian (fa) + RTL as app-wide default; Vazirmatn self-hosted (no CDN font dependency); unified dark/light theme via reusable hook, persisted per device, honoring system preference on first visit and reduced-motion.
- Route map for 8 screens: Home, Details, Login, Register, Reset Password, Change Password, Subscribe, 404 — placeholder shells with real navigation from day one; app shell includes header (nav, search entry, theme toggle, auth slot) and footer.
- Avoid legacy defects: no `user-scalable=no`, no unescaped HTML injection, no missing image dimensions, no theme-class inconsistencies (`light` vs `dark` defaults).

## Decisions, constraints & rationale

- User explicitly approved the migration plan with binding constraints:
  - Database: use the existing external Supabase project (`jitswbdnbpjluoiupntx`) for new video-asset tables — conditional on successful linking and verified permissions; no replacement DB, no modification of existing user data; if inaccessible, pause DB work and report exactly what access/action is required. Workspace session currently reports no accessible DB — must re-verify at the DB step.
  - Legacy files: all original files stay permanently as recoverable copy; no delete/rename/overwrite/auto-modify or destructive ops without explicit user approval.
  - TMDB credential rotation: approved — new app uses server-side proxy only; exposed legacy credential must never be used by the new app; user regenerates it after proxy is implemented and tested.
- Mandatory requirements from user: do not assume auth is preserved until tested against the real external Supabase project; preserve all existing user accounts, auth methods, and provider configs; show proposed schema and impact to the user before any DB migration; no paid services/subscriptions/infrastructure; no fake streaming/downloads/payments or simulated backend behavior; TMDB API/caching/attribution must comply with TMDB terms; keep implementation organized, maintainable, responsive, production-oriented; complete and verify each phase before starting the next; do not remove existing functionality unless explicitly approved.
- Phase 1 scope (current, approved): scaffold Vite + React + TS in its own folder (legacy untouched), strict TS, pinned deps, env-based config with committed example file (no real secrets); Tailwind, RTL, Vazirmatn, design tokens, unified theme hook; routing + app shell + 404; build/type checks + responsive/theme/route verification; report results before Phase 2.
- Architecture target: server-side TMDB proxy (retires hardcoded browser-side key); Supabase for auth with publishable key only; hCaptcha on auth flows.
- Phase 2+ roadmap (not started): real behavior for pricing/download or removal, perf/a11y pass, later Supabase profiles/watchlists and SEO — pending user approval per phase.

## Open questions & assumptions

- External Supabase project access unverified from this workspace; DB-phase work may require user action (permissions/linking).
- Whether the pricing/Download features become real (non-paid constraint suggests removal, but user hasn't decided; "no paid services" may rule out real payments entirely — needs clarification at Phase 2).
- Target language per page still undecided in principle; new app defaults to Persian RTL per Phase 1 decisions, but auth-screen language should be confirmed when those screens are rebuilt.
- Supabase project settings (email confirmation, captcha enforcement, RLS) remain unverifiable from the repo.