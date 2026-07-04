# Analytics configuration

Supported destinations are first-party events, GA4, Google Tag Manager, Meta Pixel, LinkedIn Insight and X Pixel. IDs are read only from ENV. Empty IDs keep providers disabled. `disabled`, `development` and `production` modes are supported.

Production tracking requires the matching consent purpose. Analytics and advertising are separate categories. Contracts cover page/language/country context, CTA, form, lead, funnel, video, scroll and conversion events. Do not send medical details, Leia conversation text, child data or direct identifiers to advertising providers.

Before launch validate consent denied/granted/withdrawn states, debug mode, duplicate page views, SPA navigation, conversion deduplication, UTM retention and server/client reconciliation.

RC3 leaves all destinations disabled when IDs or consent are absent. Provider credentials are optional until that provider is intentionally enabled; activation still requires the production-origin consent and conversion test above.
