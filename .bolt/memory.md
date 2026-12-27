# Project memory

## Product intent & audience

- Persian-language (RTL) movie/series catalog site powered by the TMDB API, with an English/LTR authentication suite (login, register, subscribe, password reset/change).
- Approved roadmap: full rebuild on React + TypeScript + Vite + Tailwind CSS + Framer Motion, with a server-side TMDB proxy.
- Audience: Persian-speaking, mobile-heavy users; unified branding is a goal (legacy site splits across two brands/templates).

## Brand personality & voice

- Unified dark/light "cinema" theme with Vazirmatn Persian typography; legacy green-on-black "matrix" auth aesthetic is not carried into the new app.
- Legacy copy inconsistency (mixed English/Persian labels/errors) is a known defect to avoid.

## Visual design & UX direction

- Tailwind as the single styling system; Persian (fa) + RTL app-wide default; Vazirmatn self-hosted; unified dark/light theme via reusable hook, persisted per device, honoring system preference and reduced-motion.
- Route map for 8 screens: Home, Details, Login, Register, Reset Password, Change Password, Subscribe, 404 — placeholder shells with real navigation; app shell includes header (nav, search entry, theme toggle, auth slot) and footer.
- Avoid legacy defects: no `user-scalable=no`, no unescaped HTML injection, no missing image dimensions, no theme-class inconsistencies.

## Decisions, constraints & rationale

- Binding constraints from user-approved migration plan:
  - Database: use the existing external Supabase project for new video-asset tables — conditional on successful linking and verified permissions; no replacement DB, no modification of existing user data; if inaccessible, pause DB work and report exactly what access/action is required. Workspace currently reports no accessible DB — must re-verify at the DB step.
  - Legacy files: all original files stay permanently as recoverable copy; no delete/rename/overwrite/destructive ops without explicit approval.
  - TMDB credential rotation: approved — new app uses server-side proxy only; exposed legacy credential must never be used by the new app; user regenerates it after proxy is implemented and tested.
- Mandatory: do not assume auth is preserved until tested against the real external Supabase project; preserve all existing accounts/auth methods/provider configs; show proposed schema and impact before any DB migration; no paid services/subscriptions; no fake streaming/downloads/payments or simulated backend behavior; TMDB API/caching/attribution must comply with TMDB terms; complete and verify each phase before the next; no removal of existing functionality without approval.
- Phase 1 (approved, in progress): Vite + React + TS in its own folder (legacy untouched), strict TS, pinned deps, env-based config with committed example file; Tailwind, RTL, Vazirmatn, design tokens, theme hook; routing + app shell + 404; type checks + responsive/theme/route verification.
- Publishing/build config: app root lives in a subfolder; Vite build output was initially landing in `app/dist`, causing Bolt publish failure ("no build output directory"). Fixed by redirecting Vite build output to the root `dist/`, removing the stale copy there, and re-verifying type check. Root `dist/` is the correct publish target; keep it that way.
- Architecture target: server-side TMDB proxy; Supabase auth with publishable key only; hCaptcha on auth flows.
- Phase 2+ roadmap (not started): real behavior for pricing/download or removal, perf/a11y pass, later Supabase profiles/watchlists and SEO — pending user approval per phase.

## Open questions & assumptions

- External Supabase project access unverified from this workspace; DB-phase work may require user action.
- Whether pricing/Download features become real (non-paid constraint may rule out real payments entirely) — clarify at Phase 2.
- Auth-screen language (English/LTR vs Persian) to confirm when those screens are rebuilt.
- Supabase project settings (email confirmation, captcha enforcement, RLS) unverifiable from the repo.