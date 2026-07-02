# Email configuration

Set `EMAIL_PROVIDER` to `resend`, `sendgrid` or `smtp`; configure only that provider’s credentials and an authenticated `EMAIL_FROM`. Supported aliases are `RESEND_API_KEY`/`RESEND_KEY`, `SENDGRID_API_KEY`/`SENDGRID_KEY`, and SMTP host/port/user/password.

Messages are persisted in `email_logs`, delivered by a worker and retried with bounded exponential delay up to five attempts. Permanent failures remain visible for operations. Templates cover Early Access, Contact, Healthcare, Advertiser, Investor, Newsletter, Media Kit, Password Reset, Email Verification, Admin Notifications and Welcome flows. Provider webhooks must validate `WEBHOOK_SECRET` before marking delivered, bounced or complained. Production refuses the console adapter.

Before launch verify SPF, DKIM, DMARC, unsubscribe handling, suppression lists, webhook signatures and every localized template. Never place API keys in `VITE_*` variables.

RC3 ENV validation accepts exactly one configured production provider, rejects the console provider in staging/production and verifies the selected provider's required credentials. The automated suite covers queueing, retry and provider selection; live deliverability remains an organization-owned launch check.
