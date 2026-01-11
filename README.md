```markdown
# Next.js (App Router) + TypeScript + MongoDB Atlas + NextAuth

This repository scaffold uses:
- Next.js App Router (TypeScript)
- MongoDB Atlas via the official mongodb driver
- NextAuth for authentication with the MongoDB adapter
- Serverless-friendly MongoDB client caching

## Quick setup

1. Create and switch to a branch:
```bash
git checkout -b setup/nextjs-nextauth-mongodb
```

2. Copy `.env.example` to `.env.local` and fill in:
- `MONGODB_URI` — your Atlas connection string
- `MONGODB_DB` — database name
- `NEXTAUTH_URL` — e.g., `http://localhost:3000`
- `NEXTAUTH_SECRET` — random secret (e.g. `openssl rand -base64 32`)
- `GITHUB_ID` and `GITHUB_SECRET` for GitHub OAuth (or configure another provider)

3. Install deps and run:
```bash
npm install
npm run dev
```

4. Open http://localhost:3000

## Endpoints to test
- GET /api/ping  -> checks DB connectivity
- GET/POST/DELETE /api/users -> demo CRUD for `users` collection
- /api/auth/* -> NextAuth endpoints (sign in/out, session, callback)

## Notes
- Keep `.env.local` out of source control.
- For production hosting (Vercel, Render, etc.), set environment variables in the host panel.
- The MongoDB client is cached in `lib/mongodb.ts` to avoid exhausting connections during hot reloads / serverless invocations.
- To use a provider other than GitHub, update `lib/auth.ts` providers section and set the related env vars.

If you want, I can:
- Push these files into a new branch in your repo,
- Replace GitHub provider with Email / Credentials provider,
- Add role-based access control or seed data scripts.
```