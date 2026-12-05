# Architecture

Modular monolith: Next.js App Router serves public pages, admin views, and route handlers. Shared service metadata and configuration live in `src/lib`; Drizzle schema and Postgres access live in `src/lib/db`. Auth.js handles Google OAuth with encrypted JWT sessions; a server-side exact email allowlist restricts administrator access.

```mermaid
flowchart LR
  Visitor --> PublicUI[Next.js public website]
  PublicUI --> EnquiryAPI[Enquiry route handler]
  EnquiryAPI --> Validate[Zod validation and abuse controls]
  Validate --> DB[(PostgreSQL / Drizzle)]
  Admin --> AuthJS[Auth.js Google OAuth]
  Admin --> AdminUI[Server protected admin portal]
  AdminUI --> AdminAPI[Admin route handlers]
  AdminAPI --> DB
  EnquiryAPI -. future provider .-> Email[Email notification]
```

API endpoints:

| Method | Path | Access | Purpose |
|---|---|---|---|
| POST | `/api/enquiries` | Public, rate limited | Validate and persist a lead |
| GET | `/api/admin/leads?q=&status=` | Allowlisted admin | Search/filter leads; up to 100 results |
| PATCH | `/api/admin/leads/{id}` | Allowlisted admin | Update status and add optional note |
| POST | `/api/admin/leads/{id}` | Allowlisted admin | Schedule a future follow-up and add activity history |

Business logic should remain out of React view components. Add new integrations behind provider modules and keep credentials server-side.
