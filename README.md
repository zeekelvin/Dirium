# Dirium Monorepo (Scaffold)

Workspace layout for the Dirium P1 build using the Lean (Vercel + Supabase) track.

- `apps/web`: Next.js App Router frontend.
- `packages/db`: Database schema and migrations (Supabase/Postgres compatible).
- `.github/workflows/ci.yml`: CI placeholder for lint/typecheck once dependencies are installed.

Quick scripts:
- `npm run dev:web` – start the web app (after installing dependencies inside `apps/web`).
- `npm run lint` / `npm run build` – delegate to the web app scripts.
- `npm run format` – Prettier check via the web app config.

Set up `.env` (or `.env.local`) at the repo root with values from `.env.example` before running locally.
