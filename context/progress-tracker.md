# Progress Tracker

Update this file after every meaningful implementation change.

## Current Phase

- Editor workspace shell implemented

## Current Goal

- Build the `/editor/[roomId]` workspace shell with server-side access checks and full-viewport layout.

## Completed

- Added a Clerk-backed root layout provider with a dark base theme and CSS-variable-based appearance overrides.
- Implemented a home route that redirects signed-in users to the editor and signed-out users to the sign-in page.
- Built branded sign-in and sign-up pages with a compact two-panel layout, minimal styling, and no hardcoded color usage.
- Added Clerk's built-in user menu to the editor navbar for profile settings and sign-out.
- Updated the route middleware proxy to protect all routes by default while keeping the sign-in, sign-up, and home routes publicly reachable for redirect handling.
- Verified the authentication implementation with a production build.
- Added the initial Prisma schema for projects and collaborators, along with a cached Prisma client singleton.
- Implemented backend project API routes for listing, creating, renaming, and deleting projects with Clerk-based auth and owner checks.
- Added `slug` field to Project model for Liveblocks room ID alignment.
- Created `lib/projects.ts` data helper for fetching owned + shared projects server-side.
- Updated `GET /api/projects` to return both owned and shared projects with `shared` flag.
- Updated `POST /api/projects` to accept and store `slug` field.
- Created `hooks/use-project-actions.ts` — manages dialog state, project name input, slug preview, and real API mutations (create/rename/delete) with navigation.
- Converted `app/editor/page.tsx` to an async server component that fetches projects via data helper.
- Created `components/editor/editor-home.tsx` client component that receives server-fetched projects and wires the hook to EditorLayout.
- Removed old `components/editor/use-project-dialogs.ts` (replaced by the new hook).
- Updated imports across `editor-layout.tsx` and `project-sidebar.tsx` to use the new hook types.
- Implemented share dialog feature with API routes and UI components.

## In Progress

- Validating the build and route behavior against the new editor home wiring.

## Next Up

- Implement the editor workspace route (`/editor/[slug]`) with Liveblocks canvas integration.
- Verify share dialog works correctly with Clerk user enrichment.

## Open Questions

- None.

## Architecture Decisions

- Kept Clerk auth integration lightweight by using the built-in provider, auth pages, and user menu rather than custom auth UI.
- Project slug is derived from slugified name + 4-char random suffix, stored in DB, and used as the Liveblocks room ID.
- Editor home page is a server component that fetches projects server-side and passes them to a client wrapper — no client-side fetching for initial load.
- Shared projects are resolved via the ProjectCollaborator relation (email-based), with deduplication against owned projects.

## Session Notes

- The auth flow matches the feature spec for route protection, redirects, themed Clerk pages, and navbar account controls.
- The production build was verified successfully after the auth wiring changes.
- The Prisma migration for the `slug` field was written but could not be applied because the local Prisma Postgres dev server is unavailable (node:sqlite missing). The migration SQL is at `prisma/migrations/20250715000000_add_project_slug/migration.sql`.
