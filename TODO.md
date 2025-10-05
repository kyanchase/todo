# TODO: Nexus Tasks

This file tracks planned work to evolve the local demo into a multi-user, DB-backed todo app.

1. Draft requirements & plan
   - Define data shapes, auth & DB options, UX flows (completed section behavior, search, restore, delete), and a small implementation plan with files to change.

2. Add local persistence (quick win)
   - Persist todos to `localStorage` so tasks survive reloads.
   - Edit `src/FuturisticTodoList.tsx` to load on init and save on change (debounced).

3. Frontend auth scaffold
   - Add sign up / sign in UI and client-side routing placeholders.
   - Files: `src/features/auth/*`, add routes in `src/App.tsx`.

4. Choose & provision backend DB (recommended: Supabase)
   - Create project, enable auth and a `todos` table with columns: id, user_id, text, completed, priority, created_at, updated_at.

5. Backend API / Integrate DB
   - Option A: Use Supabase client directly from frontend with RLS policies.
   - Option B: Implement a small Node API with endpoints for CRUD and search; protect with JWT.

6. Migrations & schema
   - Create migrations or Prisma schema for `todos` and `users`.

7. Testing & CI
   - Add unit tests for todo logic and integration tests for auth + todo flows.
   - Add GitHub Actions to run tests and build.

8. Deploy backend & DB
   - Deploy backend (Vercel/Render) and DB (Supabase). Add environment config to frontend.

9. Polish UX & accessibility
   - Keyboard navigation, ARIA attributes, transitions for moving items, and responsive tweaks.

10. Optional: realtime & offline sync
    - Add realtime updates (Supabase Realtime) and offline-first sync with conflict resolution.