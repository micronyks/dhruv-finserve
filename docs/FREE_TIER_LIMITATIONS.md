# Free-tier limitations

The proposed no-card evaluation setup is Cloudflare Workers Free + Neon Free. Limits and terms can change; recheck the providers' current pricing and acceptable-use terms before deployment and periodically afterward.

| Area | Free-tier constraint to plan for |
| --- | --- |
| Cloudflare Workers | 100,000 requests/day and 10 ms CPU per request. Server-rendering and authentication can exceed the CPU limit. Requests over the allowance can fail rather than being served. |
| Neon PostgreSQL | 100 compute hours and 1 GB storage per project; compute scales to zero. Expect cold starts and confirm current backup/restore guarantees separately. |
| Next.js runtime | Cloudflare's recommended vinext path is newer than conventional Node hosting. Test Auth.js, the database driver, dynamic routes, and build output before accepting real leads. |
| Email | Gmail OAuth configuration and Google's verification/testing restrictions are separate from hosting. The app should still save enquiries if notifications are unavailable. |
| Domain | A `workers.dev` hostname can be used initially. Buying a custom domain is a separate cost. |
| Operations | Free-tier service is not an uptime, support, or backup guarantee. Current enquiry rate limiting is process-local and is not a distributed abuse-control system. |

Avoid Vercel Hobby for this commercial business site: Vercel documents that Hobby is for personal, non-commercial use. Render documents that its free web services are not intended for production; they also sleep when idle. Do not add a payment method, switch to a paid plan, or enable paid resources as part of a zero-budget deployment.

This project handles private enquiries. Before accepting genuine leads, verify access controls, backup/restore, retention, legal disclosures, and incident response. If the no-card runtime cannot pass compatibility checks, keep the app in preview/local development until a suitable host is selected; do not remove authentication or database persistence to force a deployment.
