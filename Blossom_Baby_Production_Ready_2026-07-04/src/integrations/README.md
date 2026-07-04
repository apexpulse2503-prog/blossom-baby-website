# Integration boundary

HubSpot, Salesforce, Mailchimp, Brevo, Google Sheets, Notion, Zapier and Make are
represented by typed adapters. They are disabled by default. Production connectors
must run from background jobs, use secret-manager references, retry with exponential
backoff, preserve idempotency keys and write an audit record for every synchronization.

No placeholder API key, account ID, email address or webhook URL is shipped to the
browser bundle.
