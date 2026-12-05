# Zero-budget deployment path

## Recommendation

The app needs a Node.js-compatible server runtime: public pages are mostly static, but the admin portal, Auth.js Google callback, and enquiry/admin APIs run on the server and write to PostgreSQL. A static export is not suitable.

For a no-card evaluation, use **Cloudflare Workers Free** for the web runtime and the existing **Neon Free** PostgreSQL project. Do not select a paid Workers plan or add a payment method. Cloudflare currently recommends vinext for new Next.js-on-Workers deployments; this is a compatibility migration, so deploy to a preview URL and verify every dynamic route and OAuth flow before announcing the site. The app's ordinary `next build` passing does not verify the Cloudflare runtime.

This is a constrained launch path, not an enterprise availability or backup guarantee. Workers Free currently allows 100,000 requests/day and 10 ms CPU per request; Cloudflare notes SSR/auth workloads can exceed 10 ms. Neon Free currently includes 100 compute hours and 1 GB storage per project, with scale-to-zero. Recheck provider terms and limits before launch.

## Before deployment

1. Create a **private** GitHub repository and push this project. Confirm `.env.local` is not tracked (`.gitignore` excludes `.env.*` except `.env.example`). Never upload `.env.local`, customer records, or OAuth tokens.
2. In Cloudflare, create a Workers project from that repository using its Next.js/vinext setup. Keep the account on Free. Review the generated diff before accepting it; do not overwrite application files blindly.
3. Deploy a preview first. Confirm `/`, `/services`, `/contact`, `/admin/login`, `/api/enquiries`, and the admin routes work in the Workers runtime. In particular, validate Auth.js and PostgreSQL connectivity; the current production build alone does not prove these integrations work on Workers.
4. Use the existing Neon PostgreSQL database only after confirming it contains no test/customer data you do not intend to expose. Set its pooled connection URL in Cloudflare's encrypted secret settings. Do not paste credentials into source control or chat.
5. Apply migrations once from a trusted local terminal with the production `DATABASE_URL` set securely, or via a protected deployment release step. Run `npm run db:migrate`; do not run the demo seed against production.

The deployed app uses Drizzle's Neon HTTP driver for runtime queries. This uses HTTPS requests to Neon rather than a long-lived PostgreSQL TCP connection from a Worker. The local migration and seed scripts still use Postgres.js from a normal Node.js process.

## Required production environment variables

Set these in Cloudflare's server-side variables/secrets. Use a fresh random `AUTH_SECRET` for production and exact, comma-separated administrator Google account emails in `ADMIN_ALLOWED_EMAILS`.

Required for database, site, and admin authentication:

- `DATABASE_URL`
- `NEXT_PUBLIC_SITE_URL` (the exact deployed HTTPS URL)
- `AUTH_SECRET`
- `AUTH_GOOGLE_ID`
- `AUTH_GOOGLE_SECRET`
- `ADMIN_ALLOWED_EMAILS`

Set the actual business contact values as appropriate:

- `BUSINESS_EMAIL`, `BUSINESS_PHONE`, `BUSINESS_LOCATION`, `BUSINESS_HOURS`, `WHATSAPP_BUSINESS_NUMBER`

Optional email notifications (leave absent if not ready; enquiry persistence should continue):

- `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN`, `BUSINESS_NOTIFICATION_EMAIL`, `EMAIL_FROM_ADDRESS`

Add the deployed callback URL to the Google OAuth web client:

`https://YOUR_WORKER_HOST/api/auth/callback/google`

Keep the local redirect URI too if local development will continue:

`http://localhost:3000/api/auth/callback/google`

## Go-live checks

- Use the Cloudflare `workers.dev` hostname initially; a custom domain requires a separately purchased domain and is not zero-cost.
- Verify the site URL, canonical metadata, Google OAuth callback, allowlisted administrator, database migrations, a real enquiry, email success/failure handling, and WhatsApp link.
- Check the deployed logs for server errors without logging secrets or lead contents.
- Back up the database and perform a restore check before storing genuine leads. Neon Free's pricing page does not promise managed backups for the free plan; do not treat its history window as a backup.
- Replace the process-local rate limit with shared abuse controls before relying on it for public traffic across multiple Worker instances.
- Review the [production checklist](PRODUCTION_CHECKLIST.md), public disclosures, privacy/legal text, and AMFI ARN status before inviting customers.

## If Cloudflare compatibility does not pass

Stop before putting real leads on the deployment. Do not work around runtime failures by removing authentication or persistence. Keep local development running, then choose a Node-compatible commercial-use host only after confirming its current free-tier terms and billing requirements. Vercel Hobby is not appropriate for this business: its terms restrict that plan to personal, non-commercial use. A custom domain and production-grade backups may not be available at zero cost.
