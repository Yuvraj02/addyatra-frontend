# AddYatra Frontend

Next.js App Router application with role-based dashboards sharing one codebase.

## Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Zod validation

## Local setup

```bash
cp .env.example .env.local
npm install
npm run dev
```

API base URL defaults to `http://localhost:8080`.

## Structure

All application code lives under `src/`:

- `app/` — route groups for public, auth, and dashboards
- `components/common/` — shared UI + layout primitives
- `features/` — domain API / schemas / hooks
- `config/` — theme, typography, navigation
- `lib/api/` — centralized HTTP transport

Driver dashboard is intentionally reserved for a later phase.
# addyatra-frontend
