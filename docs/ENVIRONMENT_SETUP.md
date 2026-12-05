# Environment setup

Copy `.env.example` to `.env.local` for development. Only set real secrets in the hosting provider's server-side secret store.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin |
| `AUTH_SECRET` | Random secret used to encrypt and sign Auth.js session tokens |
| `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET` | Google OAuth web client credentials for administrator sign-in |
| `ADMIN_ALLOWED_EMAILS` | Comma-separated exact email allowlist |
| `WHATSAPP_BUSINESS_NUMBER` | International-format digits for click-to-chat |
| `BUSINESS_EMAIL`, `BUSINESS_PHONE`, `BUSINESS_LOCATION`, `BUSINESS_HOURS` | Optional public contact details |
| `GMAIL_CLIENT_ID`, `GMAIL_CLIENT_SECRET`, `GMAIL_REFRESH_TOKEN` | Gmail API OAuth credentials for notifications |
| `BUSINESS_NOTIFICATION_EMAIL`, `EMAIL_FROM_ADDRESS` | Notification recipient and authorized sender |

Never put credentials or private tokens in `NEXT_PUBLIC_*`. Auth.js secret, Google OAuth credentials, and a matching email allowlist are required to sign in and access admin pages. Google sign-in is the only sign-in method, and no user accounts or passwords are created by this portal. No default administrator is created. Add `/api/auth/callback/google` to the Google OAuth client's authorized redirect URIs for each environment.

In Google Cloud Console, create an OAuth client of type **Web application** and add `http://localhost:3000/api/auth/callback/google` under authorized redirect URIs. For deployment, add the exact HTTPS callback URL for the deployed host. Copy its client ID and secret to `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`. This login flow requests Google identity only; the separate `GMAIL_*` credentials and refresh token are used by enquiry email notifications.

In Google Cloud Console, create an OAuth client of type **Web application** and add `http://localhost:3000/api/auth/callback/google` under authorized redirect URIs. For deployment, add the exact HTTPS callback URL for the deployed host. Copy its client ID and secret to `AUTH_GOOGLE_ID` and `AUTH_GOOGLE_SECRET`. This login flow requests Google identity only; the separate `GMAIL_*` credentials and refresh token are used by enquiry email notifications.
