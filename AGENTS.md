# Dhruv Finserve — Project Guidance

This file is the durable project brief for future development in this repository. Follow it alongside the user's latest instructions. Do not assume facts absent from this file or supplied by the business owner.

## Project objective

Build a premium, responsive financial-services website and lightweight private lead-management portal for **Dhruv Finserve**, an Indian financial-services business. This is the first release of an extensible business platform. Prioritize trust, usability, reliability, security, maintainability, and a polished visual identity. Use a modular monolith; avoid unnecessary complexity and microservices.

Business context supplied: the owner has more than 20 years' experience in insurance. The user supplied mutual fund distributor details: Amitkumar Rameshchandra Shah, ARN 373456. Public copy identifies this individual as the AMFI-registered Mutual Fund Distributor; check live ARN status with AMFI before production launch or future renewal of public disclosures. No contact details, address, customer metrics, awards, testimonials, returns, or additional certifications have been supplied. Use clearly marked configurable placeholders until verified.

## Regulatory and content guardrails

- Do not imply SEBI Investment Adviser or Portfolio Management Services registration unless verified and authorized.
- Do not provide personalized investment recommendations, insurance suitability decisions, or regulated advice through the site or AI.
- Do not invent registrations, credentials, reviews, performance, customer counts, locations, or business history.
- Keep service descriptions (Mutual Funds, Life Insurance, General Insurance, Financial Planning, Retirement Planning, Portfolio Management, Loans) factual, general, configurable, and subject to authorization review before publication.
- Privacy, terms, and disclaimer content are draft templates for legal review, not legal advice.

## Product scope

### Public website

Build Home, About, Services (individual pages or equivalent sections for the seven services above), Contact, Privacy Policy, Terms, Disclaimer, and appropriate financial-services disclosures. Include premium hero and clear calls to action, service overview, business philosophy/experience, enquiry and WhatsApp contact options, and a useful footer. Contact details, hours, location, and WhatsApp number remain configurable placeholders. Add a map only after a genuine address is supplied.

### Enquiries

Provide a reusable form for name, Indian mobile, email, service interest, preferred contact method, message, and explicit contact consent. Validate and sanitize on the server; protect against spam, abuse, and duplicate submissions. Persist the enquiry before attempting notifications, assign a public-safe reference and timestamp/source, and retain the enquiry even if notification delivery fails. Never expose internal IDs or private lead data publicly.

### Private admin / lightweight CRM

Expected routes: `/admin/login`, `/admin/dashboard`, `/admin/leads`, `/admin/leads/[id]`, `/admin/settings`. Protect every admin route and operation server-side; frontend hiding is not authorization. Support dashboard metrics from real data, lead search/filter/sort/pagination, details, notes, status updates, follow-ups, and activity history. Statuses: New, Contacted, Consultation Scheduled, Proposal/Application, Converted, Not Interested, Closed. Keep the CRM simple and preserve history for future customer conversion. Do not create default production credentials; document secure first-admin provisioning.

## Preferred technical direction

Use stable compatible versions and document deviations caused by repository or hosting constraints:

- Next.js App Router, React, TypeScript strict mode, Tailwind CSS, accessible components, Lucide icons.
- Server-side Next.js functionality and route handlers initially; keep business logic independent of UI and define clean API boundaries.
- PostgreSQL with Drizzle ORM and versioned migrations.
- Admin authentication uses Auth.js Google OAuth with a server-side `ADMIN_ALLOWED_EMAILS` allowlist. There is no public sign-up or password flow. Do not restore Clerk or add authentication without checking the user's free-tier and commercial-use requirements. Never invent homemade insecure auth.
- Zod (or equivalent) validation; React Hook Form where useful.
- npm. Vitest/unit tests and Playwright for critical flows when testing is requested or required by the active task.

Suggested modular organization (adapt to the actual framework conventions): `src/app`, `src/components`, `src/modules/{leads,follow-ups,notifications,authentication,analytics}`, `src/lib/{db,auth,validation,config,email,whatsapp,security}`, `db/{migrations,seed}`, `tests`, and `docs`.

## Data and integrations

Initial relational entities: leads, lead_activities, follow_ups, admin identity mappings, notification_logs, application_settings. Use UUIDs where appropriate, foreign keys, indexes, constraints, timestamps, and referential integrity. Demo records must be clearly marked and must never resemble genuine customers. Do not collect/store Aadhaar, PAN, bank details, passwords, or sensitive financial documents in the initial release.

Email is optional. Save the lead first, then notify via a provider abstraction; if credentials are absent, the app still works and reports the integration as unconfigured. Prefer a secure supported Gmail OAuth approach if used. Keep credentials server-side and email contents minimal.

WhatsApp initial release: configurable free click-to-chat link/button with a prefilled message. Do not hardcode the number. Automated messaging is a future optional official WhatsApp Business Platform integration only; keep disabled until configured, consent and approved templates are addressed, and costs/requirements documented. Never use unofficial automation.

AI is a future extension only; do not add paid AI now. Define provider-independent boundaries if needed. AI must not give personalized regulated advice, decide suitability, approve applications, or mutate records without validation and human approval. Minimize customer data sent to any model; identify and review AI outputs.

## Secrets, privacy, and security

- Keep actual contact details, URLs, and integration credentials in server-side configuration/environment variables; include only variables actually used in `.env.example`.
- Never commit `.env`, credentials, tokens, or real customer data. Never expose server secrets through `NEXT_PUBLIC_*`, logs, or API responses.
- Add configuration validation and graceful handling for optional integrations.
- Apply server-side auth and authorization, least privilege, input validation, output encoding, parameterized ORM operations, safe errors, rate limiting, secure headers/CSP where practical, and admin activity logging.
- Public APIs must not disclose admin data, database connection details, or internal errors.
- Treat customer data as sensitive. Before production use, verify operational readiness, security, backups, and data handling.

## Brand and UX

Brand: **DHRUV FINSERVE**. Suggested tagline: “Your Personal Financial Services Partner”; supporting message: “Helping you make more informed financial decisions.” Personality: trustworthy, professional, approachable, experienced, transparent, modern, customer-focused. The current brand identity is Forest Green & Sage, sampled from the business card supplied by the owner; use Signika as the only application font.

Palette: Forest Green `#3B5738`, Deep Forest `#243B23`, sampled lighter forest `#486446`, Sage `#56764F`, Light Sage `#7E9777`, Pale Sage `#D5E0CC`, Mist `#EAF0E7`, White `#FFFFFF`, and Deep Charcoal `#263331`. Use forest green backgrounds with white or pale sage text for service, principle, and metric tiles; keep forms and large content panels light for readability. Use refined typography, whitespace, clear hierarchy, restrained interactions, and consistent tokens for color, type, spacing, buttons, cards, navigation, forms, and responsive breakpoints. Use Lucide icons consistently unless a future design-system dependency is deliberately adopted. Create an original maintainable SVG logo. Avoid generic templates, excessive gradients/animation, cartoon visuals, unreliable external imagery, clutter, and fabricated performance charts. Admin UI should have clear navigation, tables, empty/loading/error states, confirmation where appropriate, and a usable mobile layout. Use semantic accessible HTML and meaningful validation messages.

## SEO and deployment

Implement page metadata, descriptions, Open Graph, sitemap, robots, canonical URLs, semantic headings, optimized images, and structured data only for verified facts. Prepare for Search Console and Google Business Profile without inventing data.

Zero recurring budget is a strong constraint. Check current free-tier terms and compatibility before choosing host, database, auth, email, or analytics; document limits, hibernation, backups, storage, build/deploy limits, commercial-use terms, and possible charges. Do not activate paid services, add payment methods, or incur charges. Domain registration may cost money and should be called out separately. Be honest that a free tier is not enterprise-grade availability. Verify Next.js runtime and database compatibility for the chosen host.

## Documentation expected

Maintain README and, as the project takes shape, `docs/PROJECT_OVERVIEW.md`, `ARCHITECTURE.md`, `DATABASE_DESIGN.md`, `SECURITY.md`, `ENVIRONMENT_SETUP.md`, `DEPLOYMENT.md`, `EMAIL_SETUP.md`, `WHATSAPP_SETUP.md`, `ADMIN_GUIDE.md`, `PRODUCTION_CHECKLIST.md`, and `FREE_TIER_LIMITATIONS.md`. Include Mermaid architecture and ER diagrams when applicable, API endpoint documentation, local setup, migrations/seeding, tests/build, deployment, integration setup, and first-admin provisioning.

## Working approach

Inspect the existing repository before editing and preserve existing user work. Make sensible documented implementation choices without repeatedly asking about minor details. Build the actual requested application rather than stopping at recommendations or a homepage when the task calls for the full product. Keep components small, business logic out of React components, avoid duplicated logic and unnecessary abstractions, and do not claim functionality is implemented or verified unless it is. For implementation tasks, validate relevant build/type/lint/tests and review responsive behavior, accessibility, SEO, authorization, data handling, secret exposure, error paths, and deployment compatibility. Follow the user's latest task scope; this project brief is context, not a requirement to build the entire platform in every future turn.
