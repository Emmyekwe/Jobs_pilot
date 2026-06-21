# Memory — JobPilot Foundation Through Feature 04

Last updated: 2026-06-21 22:13 UTC+1

## What was built

- Feature 02 (Auth) completed and refined:
  - `actions/auth.ts`, `app/api/auth/callback/route.ts`, `proxy.ts`
  - `lib/insforge-client.ts`, `lib/insforge-server.ts`
  - `app/(auth)/login/page.tsx` with `Navbar` + `Footer` and updated auth layout
  - `components/auth/OAuthSignInForm.tsx` for action-state handling, pending states, and visible auth errors
- Placeholder routes/components present and intentionally kept:
  - `app/dashboard/page.tsx`
  - `app/profile/page.tsx`
  - `app/find-jobs/page.tsx`
  - `app/find-jobs/[id]/page.tsx`
  - `components/shared/PagePlaceholder.tsx`
- Feature 03 (PostHog Initialization) completed (tracked in progress file):
  - PostHog helpers and event typing split by runtime were added (client/server/shared event types)
- Feature 04 (Database Schema) implemented directly in InsForge backend via MCP:
  - Created tables: `profiles`, `agent_runs`, `jobs`, `agent_logs`
  - Added constraints, indexes, RLS on all four tables
  - Created private storage bucket: `resumes`
  - Added storage object RLS policies for authenticated per-user path access
- Tracking/docs updated:
  - `context/progress-tracker.md` now marks Feature 04 complete and Feature 05 next
  - `context/ui-registry.md` updated via `/imprint` for login and OAuth form visual patterns

## Decisions made

- Next.js 16 route gating uses `proxy.ts` (not `middleware.ts` naming).
- Proxy auth uses optimistic session check after `updateSession(...)` (no per-request remote auth call).
- OAuth flow is server-action initiated with callback exchange and user-visible error handling.
- Placeholder routes must remain until their full feature UIs are built.
- Database ownership model uses authenticated user identity (`auth.uid()`) for app-table and storage access policies.
- `jobs.source` is constrained at DB level to `search | url`.

## Problems solved

- OAuth “buttons do nothing” issue traced to incorrect env mapping and corrected (non-secret detail retained; secret-like values omitted).
- Login silent failure gap fixed by surfacing action-level and callback-level errors in UI.
- Storage policy setup initially failed due to backend schema differences (`storage.objects` uses `bucket`/`key`, not `bucket_id`/`name`); policies were adapted and then verified.
- Raw SQL execution path rejected transaction control statements; schema SQL was reapplied without explicit `BEGIN/COMMIT`.

## Current state

- Phase 1 status in `progress-tracker.md`:
  - `01 Homepage` complete
  - `02 Auth` complete
  - `03 PostHog Initialization` complete
  - `04 Database Schema` complete
  - Next: `05 Profile Page — Full UI`
- Dev server is running in terminal (`npm run dev`).
- Backend schema, bucket, and policies for Feature 04 are in place and verified.

## Next session starts with

1. Run `/remember restore`.
2. Start `/architect` for Feature 05 (Profile Page — Full UI) if not already aligned.
3. Build profile UI only (mock-data-first), matching `build-plan.md`, `ui-rules.md`, and `ui-registry.md`.
4. After UI build, run `/imprint` and update `progress-tracker.md`.

## Open questions

- Confirm if any existing temporary PostHog tracking cards on placeholder pages should remain until full page UIs replace them.
- Confirm whether Feature 05 should include only UI scaffolding (per plan) or any pre-wiring of read-only real data.
