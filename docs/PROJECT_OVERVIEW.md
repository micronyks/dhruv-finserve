# Project overview

Dhruv Finserve is an Indian financial-services business. The owner reports 20+ years in insurance. The user supplied mutual fund distributor details: Amitkumar Rameshchandra Shah, ARN 373456. Verify the live ARN status in AMFI's directory before production launch or future renewal of public disclosures. The site explains general service categories, collects consented enquiries, and gives allowlisted administrators a minimal lead workspace.

## Current release

Public pages: home, about, services, seven service details, contact, privacy, terms, disclaimer. Portal: allowlist-restricted Google sign-in through Auth.js, dashboard, searchable lead list, lead detail and status/note updates, follow-up scheduling, integration status settings. There is no public sign-up. Lead capture persists to PostgreSQL using Drizzle and supports optional Gmail OAuth notifications.

## Not configured / incomplete

Database and Google OAuth require operator credentials. Pagination beyond the first 100, notification retries, distributed rate limiting, and production deployment setup remain future work. No contact details have been supplied, so contact blocks and WhatsApp button are hidden until configured.

## Regulatory content

General information only. No personalized advice or SEBI IA/PMS registration claim is made. The AMFI distributor name and ARN are based on information supplied by the user; check current ARN status with AMFI before production launch. No testimonials, customer metrics, address, or performance claims are present. Draft legal text requires professional review.
