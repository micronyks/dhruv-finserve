# Admin guide

1. Create a Google OAuth web client and configure its client ID and secret in the server environment. Add `https://YOUR_HOST/api/auth/callback/google` as an authorized redirect URI.
2. Generate an `AUTH_SECRET` and add the administrator's exact Google email to `ADMIN_ALLOWED_EMAILS` (comma-separated only if you intentionally authorize more admins).
3. Sign in at `/admin/login` with the allowlisted Google account. Other Google accounts are rejected; there is no public sign-up.
4. Review enquiries in `/admin/leads`; open a record to change status or add an internal note.

There are no default credentials. Keep the allowlist current and secure the allowlisted Google account with strong authentication and MFA. Dashboard metrics are database-derived. Follow-up scheduling controls are not yet available.
