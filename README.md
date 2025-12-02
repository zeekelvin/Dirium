# Dirium Monorepo (Lean Track)

Workspace layout for Dirium P1 using Vercel + Supabase.

- `apps/web`: Next.js App Router frontend.
- `packages/db`: Database schema/migrations (Supabase/Postgres).
- `.github/workflows/ci.yml`: CI placeholder for lint/typecheck.

Scripts:
- `npm run dev:web` – start web app.
- `npm run lint` / `npm run build` – delegated to web app.
- `npm run format` – Prettier check.

Create `.env` or `.env.local` from `.env.example` before running locally.
