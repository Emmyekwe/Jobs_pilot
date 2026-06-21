# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 1 — Foundation
**Last completed:** 04 Database Schema
**Next:** 05 Profile Page — Full UI

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [x] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [ ] 05 Profile Page — Full UI
- [ ] 06 Profile Save Logic
- [ ] 07 AI Profile Extraction from Resume
- [ ] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [ ] 09 Find Jobs Page — Full UI
- [ ] 10 Adzuna Job Discovery
- [ ] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [ ] 12 Job Details Page — Full UI
- [ ] 13 Company Research Agent

### Phase 5 — Dashboard

- [ ] 14 Dashboard Page — Full UI
- [ ] 15 Stats Bar — Real Data
- [ ] 16 Recent Activity — Real Data
- [ ] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

- Homepage CTAs link to `/login` (Get Started, Start for Free) and `/find-jobs` (Find Your First Match) — auth redirect logic deferred to Feature 02.
- Landing page CTAs use `bg-overlay-dark` per design asset; app interior buttons use `bg-accent` per ui-tokens.
- Shared layout utilities: `page-container` (32px padding), `nav-container` (24px padding per ui-rules header spec).
- Extracted shared components: Logo, HomepageCtas, ScreenshotFrame, ArrowIcon.
- Auth uses `@insforge/sdk/ssr` server actions for OAuth init and `app/api/auth/callback` for `insforge_code` exchange.
- Route protection is implemented in `proxy.ts` (Next.js 16 convention), covering `/dashboard`, `/profile`, `/find-jobs`, and `/find-jobs/[id]`.
- Added typed PostHog event helpers split by runtime: `lib/posthog-events.ts` (client), `lib/posthog-events-server.ts` (server), and `lib/posthog-events.types.ts` (shared types) for all project-approved events.
- Added temporary event tracking cards to protected placeholder pages so events can be validated before the full job/profile flows are implemented.
- Created core tables in InsForge: `profiles`, `agent_runs`, `jobs`, `agent_logs` with required constraints and indexes via `run-raw-sql`.
- Enforced DB-level constraints for `jobs.source` (`search` or `url`) and `match_score` range (0-100).
- Enabled owner-scoped RLS CRUD policies on all four app tables using `auth.uid()` checks.
- Created private `resumes` storage bucket and added authenticated per-user path-scoped policies on `storage.objects` (`split_part(key, '/', 1) = auth.uid()::text`).

---

## Notes

- Public assets used: `/logo.png`, `/images/dashboard-demo.png`, `/images/jobs-lists.png`, `/images/agnet-log.png`, `/images/user-icon.png`.
