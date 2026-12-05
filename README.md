# Dhruv Finserve Portal

A premium public website and first-release lead portal for Dhruv Finserve. The current codebase uses Next.js App Router, TypeScript, Tailwind CSS, PostgreSQL/Drizzle, and Auth.js with Google OAuth for administrator identity. The public site runs without credentials; database persistence and protected admin access activate only when configured.

## Local setup

1. Install Node.js and npm.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL` to a PostgreSQL database.
3. Configure Auth.js Google OAuth credentials, `AUTH_SECRET`, and the administrator's exact email in `ADMIN_ALLOWED_EMAILS` to enable admin access. Only allowlisted Google accounts can sign in; there is no public sign-up.
4. Run `npm install`, `npm run db:migrate`, and `npm run dev`. For local UI evaluation only, add clearly labeled sample records with `npm run db:seed`.
5. Open `http://localhost:3000`. Build with `npm run build`.

Do not collect Aadhaar, PAN, bank details, passwords, or sensitive financial documents. Do not publish regulated claims until verified. Legal copy is draft text requiring review.

## Current implementation notes

- `POST /api/enquiries`: validates, rate-limits, and persists a lead and activity record. It returns a public reference. Requires PostgreSQL; there is no in-memory lead fallback.
- `GET /api/admin/leads`: allowlisted Auth.js admin only; supports `q` and `status` query parameters (maximum 100 rows).
- `PATCH /api/admin/leads/{id}`: allowlisted Auth.js admin only; updates status and optionally adds an internal note.
- Optional Gmail OAuth email sending is implemented; it requires OAuth client ID/secret, refresh token, notification recipient, and sender address. Enquiry records are saved before email is attempted.
- Follow-up reminders can be scheduled from a lead record and appear in the activity history.
- Automated WhatsApp and AI features are not enabled.

See [project overview](docs/PROJECT_OVERVIEW.md), [architecture](docs/ARCHITECTURE.md), and the other setup guides in `docs/`.

For Google OAuth setup, configure the authorized redirect URI as `http://localhost:3000/api/auth/callback/google` locally and `https://YOUR_DEPLOYED_HOST/api/auth/callback/google` after deployment. Set OAuth client credentials only in `.env.local` or your hosting provider's secret manager.
