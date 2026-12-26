# Project memory

## Product intent & audience

- Persian-language movie/series catalog site (RTL) powered by the TMDB API, with an English/LTR authentication suite (login, register, subscribe, password reset/change).
- Monetization intent: a subscription/pricing page and a "Download" feature, but both are currently non-functional (no real payments; downloads do nothing even for "subscribers").
- Audience appears to be Persian-speaking users on mobile-heavy devices; a second brand name ("Alibeatmaker") coexists with the main brand — branding is split across the two template systems.

## Brand personality & voice

- Two conflicting identities currently: a glassy dark "cinema" theme for the catalog vs. a green-on-black "hacker/matrix" aesthetic on auth pages.
- Copy is inconsistent: English form labels mixed with Persian error messages (and English errors on one page); contradictory messaging about allowed characters in names.

## Visual design & UX direction

- Always-on animated gradient background (400% scale) plus blur filters on header/cards on main pages; auth pages add a second animated background layer.
- No build pipeline: multi-page static HTML/CSS/JS with CDN dependencies; heavy copy-paste duplication (~4 near-identical auth page implementations, ~1,000 duplicated CSS lines across 5 stylesheets).
- Known UX flaws: zoom disabled on auth pages (`user-scalable=no`), missing font stylesheet/preconnect on details page, no image width/height (layout shift), no 404 page, inconsistent theme classes (`light` vs `dark` defaults) causing unstyled states.
- Safe pattern exists in hero (text assignment for TMDB data) but cards/cast use raw HTML injection.

## Decisions, constraints & rationale

- Audit-only turn per user rule: no files modified, no code changes, no features implemented. Awaiting user approval before any edits.
- Architecture: static multi-page site; Supabase (publishable key only) for auth; hCaptcha on auth flows; TMDB for all catalog data; sessions additionally duplicated into local storage.
- Confirmed technical findings (all verified in source):
  - Rate-limit module is dead code (targets nonexistent classes, crashes on null, hooks submit on every attempt) — recommendation is deletion, not repair, since Supabase rate-limits auth server-side.
  - Search from details page loses the query (homepage never reads `?q=`).
  - Matrix rain canvas on change-password page never renders.
  - Download button is a cosmetic 2.5s delay for paying users.
  - Change-password page crashes if captcha lib loads late; doesn't validate reset link before showing form.
  - Login state only shown on homepage; register page marks user logged in before email confirmation.
  - TMDB titles/actor names injected unescaped (top security issue); TMDB key/token hardcoded and shipped to browsers.
  - Subscription is forgeable via local storage (client-side only; acceptable only if no real money changes hands).
  - Unpinned CDN version for Supabase lib; 6 parallel uncached TMDB requests per homepage load.
  - Empty package lockfile; `X-UA-Compatible` metas and hardcoded canonical URLs are leftovers.
- Checked and clean: no committed secrets files, no eval/prototype pollution, no open redirects.
- Roadmap proposed in 4 phases: (1) escape third-party text, delete rate limiter, fix search/captcha crash, unify theme/login state; (2) real payments or remove pricing, define actual Download behavior; (3) rebuild on component framework with build step, proxy TMDB server-side, unify branding/language, perf+a11y pass; (4) profiles/watchlists in Supabase, SEO.

## Open questions & assumptions

- Cannot verify from repo: Supabase project settings (email confirmation, captcha enforcement, RLS), external deployment domain behavior.
- Unknown whether the site will ever take real payments — determines whether pricing page is rebuilt or removed.
- Unknown which phase the user will approve; nothing has been implemented.
- User's language preference not yet exercised beyond this turn; current UI mixes Persian and English — target language per page needs a decision.