# Business security boundary

Public forms must submit to a server-owned CRM endpoint. The browser never receives
database service credentials or vendor API secrets. The server is responsible for:

- schema validation and normalized email/phone values;
- honeypot, timing, bot-score and rate-limit checks;
- consent evidence and policy-version capture;
- field-level encryption for personal data;
- deduplication and idempotency;
- audit logging for every admin mutation and export;
- role checks before CRM, analytics or export access;
- signed, expiring export downloads.

The frontend repository intentionally contains only contracts and inactive adapter
registries. Production credentials belong in the deployment secret manager.
