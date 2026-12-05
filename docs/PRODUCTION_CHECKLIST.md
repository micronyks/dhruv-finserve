# Production checklist

- [ ] Confirm current AMFI status for Amitkumar Rameshchandra Shah, ARN 373456, and verify all other required registrations before production launch.
- [ ] Review legal pages and privacy/retention practices with qualified counsel.
- [ ] Configure and test PostgreSQL backups, restore, access limits, and migrations.
- [ ] Configure Auth.js Google OAuth, exact admin allowlist, and secure the allowlisted Google account with MFA and recovery options.
- [ ] Implement and test email delivery and failure logging before claiming notifications work.
- [ ] Replace process-local rate limiting with shared distributed abuse controls.
- [ ] Set verified contact details and WhatsApp number; test consent and links.
- [ ] Review security headers, CSP, data region, incident response, and privacy requests.
- [ ] Check responsive/mobile experience and accessibility on target browsers.
- [ ] Review free-tier usage, terms, hibernation, backup limits, and possible charges.
- [ ] Confirm no secrets or real customer data are committed.
