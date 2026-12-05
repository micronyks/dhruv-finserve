# Database design

Drizzle schema: `src/lib/db/schema.ts`. Tables currently implemented: `leads`, `lead_activities`, `follow_ups`, `notification_logs`, the legacy unused `admin_users` table from the former Clerk setup, and `application_settings`. Authentication uses Auth.js JWT sessions and the environment email allowlist; it does not create user rows. Lead UUID is internal; the public response uses a separate human-readable reference. Indexes cover status, creation date, service and lead activity lookup. `is_demo` marks any explicitly seeded demo data.

```mermaid
erDiagram
  LEADS ||--o{ LEAD_ACTIVITIES : records
  LEADS ||--o{ FOLLOW_UPS : schedules
  LEADS ||--o{ NOTIFICATION_LOGS : triggers
  ADMIN_USERS { uuid id PK string legacy_clerk_user_id UK string email UK }
  APPLICATION_SETTINGS { string key PK text value string updated_by timestamp updated_at }
  LEADS { uuid id PK string reference UK string name string phone string email string service string status boolean is_demo timestamp created_at }
  LEAD_ACTIVITIES { uuid id PK uuid lead_id FK string actor string kind text detail timestamp created_at }
  FOLLOW_UPS { uuid id PK uuid lead_id FK timestamp due_at text note timestamp completed_at }
  NOTIFICATION_LOGS { uuid id PK uuid lead_id FK string channel string status text detail }
```

No identity passwords or sensitive identity/financial document fields are stored. `npm run db:seed` inserts only clearly labeled `[DEMO]` records with reserved `example.com` emails and a `is_demo` flag. Run `npm run db:migrate` to apply committed migrations; use `db:push` only for disposable local development.
