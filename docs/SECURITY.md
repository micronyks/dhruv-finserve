# Security notes

- Admin server pages and API routes call `requireAdmin`, which verifies the Auth.js encrypted JWT session and checks the normalized email against `ADMIN_ALLOWED_EMAILS`. Google sign-in also requires Google's `email_verified` claim and rejects non-allowlisted accounts before issuing a session. There is no public sign-up or credentials/password flow.
- Do not rely on navigation visibility as access control. Keep authorization checks on every new handler.
- Enquiry payloads are Zod validated, capped, sanitized by trimming, and protected by a honeypot and a basic process-local IP limiter. That limiter is not distributed and should be replaced by a shared store before multi-instance production.
- Database access uses Drizzle parameterized queries. Errors returned to public callers are generic.
- Admin mutation routes require a same-origin `Origin` header. The app sets baseline anti-framing, MIME-sniffing, referrer, permissions, and HSTS headers; review HSTS behavior for the final domain and proxy setup.
- Secrets belong only in server environment variables. Never commit `.env.local` or customer data.
- Before production: add durable distributed abuse control, CSRF/origin strategy as appropriate, request logging without PII, backups/retention, incident procedures, security headers/CSP, and verify provider access/terms. Generate a strong `AUTH_SECRET`, keep the administrator allowlist narrow, and review active Google OAuth credentials and redirect URIs.
- Do not accept Aadhaar, PAN, bank details, passwords, or sensitive financial documents.
