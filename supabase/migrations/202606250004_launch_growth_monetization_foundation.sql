alter table public.leads add column if not exists referral_code text;
create index if not exists leads_referral_code_idx on public.leads (referral_code) where referral_code is not null;

create table public.early_access_registrations (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid unique not null references public.leads(id) on delete cascade,
  country text,
  language text not null,
  source text not null,
  referral_code text,
  referral_source text,
  registration_order bigint generated always as identity unique,
  queue_position bigint,
  priority_score integer not null default 0,
  priority_access boolean not null default false,
  beta_eligibility text not null default 'unknown',
  newsletter_status text not null default 'not-subscribed',
  invitation_status text not null default 'not-invited',
  status text not null default 'confirmation-pending',
  registered_at timestamptz not null default now(),
  confirmed_at timestamptz,
  invited_at timestamptz
);
create index early_access_country_order_idx on public.early_access_registrations (country, registration_order);
create index early_access_status_priority_idx on public.early_access_registrations (status, priority_score desc, registration_order);

create table public.waitlist_cohorts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  countries text[] not null default '{}',
  languages text[] not null default '{}',
  capacity integer not null check (capacity >= 0),
  invitation_starts_at timestamptz,
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table public.waitlist_entries (
  id uuid primary key default gen_random_uuid(),
  registration_id uuid unique not null references public.early_access_registrations(id) on delete cascade,
  cohort_id uuid references public.waitlist_cohorts(id) on delete set null,
  global_position bigint not null,
  country_position bigint not null,
  priority_score integer not null default 0,
  score_breakdown jsonb not null default '{}'::jsonb,
  beta_eligibility boolean not null default false,
  status text not null default 'active',
  calculated_at timestamptz not null default now()
);
create index waitlist_global_position_idx on public.waitlist_entries (status, global_position);
create index waitlist_cohort_position_idx on public.waitlist_entries (cohort_id, status, priority_score desc);

create table public.referral_programs (
  id uuid primary key default gen_random_uuid(),
  program_key text unique not null,
  name text not null,
  status text not null default 'draft',
  countries text[],
  starts_at timestamptz,
  ends_at timestamptz,
  reward_policy jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.referral_codes (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.referral_programs(id) on delete cascade,
  owner_lead_id uuid references public.leads(id) on delete cascade,
  owner_user_id uuid references public.user_accounts(id) on delete cascade,
  code text unique not null,
  country text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  expires_at timestamptz,
  check (owner_lead_id is not null or owner_user_id is not null)
);
create index referral_codes_owner_idx on public.referral_codes (owner_lead_id, owner_user_id);

create table public.referral_attributions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.referral_codes(id) on delete cascade,
  anonymous_id text not null,
  landing_page text,
  country text,
  attributed_at timestamptz not null default now(),
  expires_at timestamptz not null,
  unique (code_id, anonymous_id)
);

create table public.referral_conversions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.referral_codes(id) on delete cascade,
  referred_lead_id uuid references public.leads(id) on delete cascade,
  referred_user_id uuid references public.user_accounts(id) on delete cascade,
  country text,
  status text not null default 'registered',
  fraud_score integer not null default 0 check (fraud_score between 0 and 100),
  occurred_at timestamptz not null default now()
);
create index referral_conversions_code_status_idx on public.referral_conversions (code_id, status, occurred_at desc);

create table public.referral_rewards (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.referral_programs(id) on delete cascade,
  owner_reference text not null,
  reward_type text not null,
  amount numeric not null default 0,
  status text not null default 'pending',
  reason text not null,
  created_at timestamptz not null default now(),
  issued_at timestamptz
);

create table public.newsletter_segments (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  newsletter_type text not null,
  rules jsonb not null default '[]'::jsonb,
  created_by uuid references public.user_accounts(id) on delete set null,
  created_at timestamptz not null default now()
);

create table public.newsletter_campaigns (
  id uuid primary key default gen_random_uuid(),
  newsletter_type text not null,
  segment_id uuid not null references public.newsletter_segments(id) on delete restrict,
  locale text not null,
  subject text not null,
  template_key text not null,
  status text not null default 'draft',
  scheduled_at timestamptz,
  created_by uuid references public.user_accounts(id) on delete set null,
  created_at timestamptz not null default now()
);
create index newsletter_campaigns_status_schedule_idx on public.newsletter_campaigns (status, scheduled_at);

create table public.growth_events (
  id uuid primary key,
  event_name text not null,
  anonymous_id text,
  user_id uuid references public.user_accounts(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  country text,
  language text,
  source text,
  campaign text,
  properties jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null
);
create index growth_events_name_time_idx on public.growth_events (event_name, occurred_at desc);
create index growth_events_dimensions_idx on public.growth_events (country, language, source, campaign);

create table public.community_invitations (
  id uuid primary key default gen_random_uuid(),
  inviter_user_id uuid not null references public.user_accounts(id) on delete cascade,
  invitee_email_hash text not null,
  referral_code text,
  status text not null default 'sent',
  sent_at timestamptz not null default now(),
  accepted_at timestamptz,
  expires_at timestamptz
);

create table public.saved_content (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  content_type text not null,
  content_id text not null,
  collection text,
  saved_at timestamptz not null default now(),
  unique (user_id, content_type, content_id)
);

create table public.partnership_requests (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  partnership_kind text not null,
  request_type text not null,
  status text not null default 'received',
  qualification_score integer not null default 0 check (qualification_score between 0 and 100),
  assigned_to uuid references public.user_accounts(id) on delete set null,
  metadata jsonb not null default '{}'::jsonb,
  requested_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index partnership_kind_status_idx on public.partnership_requests (partnership_kind, status, qualification_score desc);

create table public.meeting_requests (
  id uuid primary key default gen_random_uuid(),
  partnership_request_id uuid not null references public.partnership_requests(id) on delete cascade,
  preferred_times timestamptz[] not null default '{}',
  timezone text not null,
  status text not null default 'requested',
  scheduled_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.healthcare_partner_verifications (
  id uuid primary key default gen_random_uuid(),
  partnership_request_id uuid unique not null references public.partnership_requests(id) on delete cascade,
  partner_kind text not null,
  organization_name text,
  license_reference_encrypted text,
  country text not null,
  specialization text,
  partnership_interest text[] not null default '{}',
  verification_status text not null default 'unverified',
  verified_at timestamptz,
  expires_at timestamptz
);

create table public.investor_document_requests (
  id uuid primary key default gen_random_uuid(),
  partnership_request_id uuid not null references public.partnership_requests(id) on delete cascade,
  document_key text not null,
  nda_required boolean not null default false,
  status text not null default 'requested',
  requested_at timestamptz not null default now(),
  fulfilled_at timestamptz
);

create table public.media_kits (
  id uuid primary key default gen_random_uuid(),
  audience text not null,
  locale text not null,
  country text,
  sections text[] not null,
  asset_id uuid not null references public.stored_assets(id) on delete restrict,
  version integer not null default 1,
  status text not null default 'draft',
  approved_at timestamptz,
  expires_at timestamptz
);

create table public.media_kit_downloads (
  id uuid primary key default gen_random_uuid(),
  media_kit_id uuid not null references public.media_kits(id) on delete cascade,
  lead_id uuid references public.leads(id) on delete set null,
  anonymous_id text,
  country text,
  source text,
  downloaded_at timestamptz not null default now()
);
create index media_kit_downloads_kit_time_idx on public.media_kit_downloads (media_kit_id, downloaded_at desc);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  product_kind text not null,
  name text not null,
  status text not null default 'draft',
  countries text[] not null default '{}',
  locales text[] not null default '{}',
  entitlement_keys text[] not null default '{}',
  tax_category text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.prices (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  currency text not null,
  amount_minor bigint not null check (amount_minor >= 0),
  billing text not null,
  country text,
  provider_price_references jsonb not null default '{}'::jsonb,
  active boolean not null default false,
  created_at timestamptz not null default now()
);
create index prices_product_country_idx on public.prices (product_id, country, currency, active);

create table public.advertising_campaigns (
  id uuid primary key default gen_random_uuid(),
  advertiser_lead_id uuid not null references public.leads(id) on delete restrict,
  ad_format text not null,
  countries text[] not null default '{}',
  locales text[] not null default '{}',
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  budget_minor bigint not null check (budget_minor >= 0),
  currency text not null,
  targeting jsonb not null default '{}'::jsonb,
  status text not null default 'draft',
  safety_review_status text not null default 'pending',
  created_at timestamptz not null default now()
);
create index advertising_campaign_status_time_idx on public.advertising_campaigns (status, starts_at, ends_at);

create table public.payment_customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete set null,
  lead_id uuid references public.leads(id) on delete set null,
  country text,
  locale text not null,
  provider_references jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  check (user_id is not null or lead_id is not null)
);

create table public.payment_intents (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.payment_customers(id) on delete restrict,
  provider text not null,
  provider_reference text,
  amount_minor bigint not null check (amount_minor >= 0),
  currency text not null,
  status text not null default 'created',
  idempotency_key text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index payment_intents_status_time_idx on public.payment_intents (status, created_at desc);

create table public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.payment_customers(id) on delete restrict,
  product_id uuid not null references public.products(id) on delete restrict,
  price_id uuid not null references public.prices(id) on delete restrict,
  provider text not null,
  provider_reference text unique,
  status text not null,
  current_period_starts_at timestamptz not null,
  current_period_ends_at timestamptz not null,
  cancel_at_period_end boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index subscriptions_customer_status_idx on public.subscriptions (customer_id, status);

create table public.invoices (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.payment_customers(id) on delete restrict,
  subscription_id uuid references public.subscriptions(id) on delete set null,
  provider_reference text unique,
  invoice_number text unique not null,
  amount_due_minor bigint not null,
  amount_paid_minor bigint not null default 0,
  currency text not null,
  status text not null default 'draft',
  due_at timestamptz,
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.payment_webhook_events (
  id uuid primary key default gen_random_uuid(),
  provider text not null,
  provider_event_id text not null,
  event_type text not null,
  payload_hash text not null,
  status text not null default 'received',
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  error text,
  unique (provider, provider_event_id)
);

create table public.revenue_records (
  id uuid primary key default gen_random_uuid(),
  revenue_source text not null,
  country text,
  region text,
  tenant_id uuid references public.tenants(id) on delete set null,
  customer_id uuid not null references public.payment_customers(id) on delete restrict,
  payment_intent_id uuid references public.payment_intents(id) on delete set null,
  invoice_id uuid references public.invoices(id) on delete set null,
  gross_minor bigint not null,
  refunds_minor bigint not null default 0,
  tax_minor bigint not null default 0,
  fees_minor bigint not null default 0,
  net_minor bigint not null,
  currency text not null,
  recognized_at timestamptz not null
);
create index revenue_source_time_idx on public.revenue_records (revenue_source, recognized_at desc);
create index revenue_country_time_idx on public.revenue_records (country, recognized_at desc);

create table public.country_configurations (
  country_code text primary key,
  region_code text not null,
  enabled boolean not null default false,
  default_locale text not null,
  supported_locales text[] not null,
  supported_currencies text[] not null,
  timezone text not null,
  legal_document_set text not null,
  content_variant text,
  partnership_program text,
  campaign_restrictions text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table public.regional_campaigns (
  id uuid primary key default gen_random_uuid(),
  region_code text not null,
  countries text[] not null,
  locales text[] not null,
  campaign_type text not null,
  status text not null default 'draft',
  starts_at timestamptz not null,
  ends_at timestamptz not null
);

insert into public.feature_flags (key, enabled, environments, rollout_percent) values
  ('referral-program', false, array['development','staging','production'], 0),
  ('waitlist-position', false, array['development','staging','production'], 0),
  ('beta-invitations', false, array['development','staging','production'], 0),
  ('premium-membership', false, array['development','staging','production'], 0),
  ('payments', false, array['development','staging','production'], 0),
  ('advertiser-dashboard', false, array['development','staging','production'], 0),
  ('healthcare-partner-dashboard', false, array['development','staging','production'], 0),
  ('investor-data-room', false, array['development','staging','production'], 0)
on conflict (key) do nothing;

alter table public.early_access_registrations enable row level security;
alter table public.waitlist_cohorts enable row level security;
alter table public.waitlist_entries enable row level security;
alter table public.referral_programs enable row level security;
alter table public.referral_codes enable row level security;
alter table public.referral_attributions enable row level security;
alter table public.referral_conversions enable row level security;
alter table public.referral_rewards enable row level security;
alter table public.newsletter_segments enable row level security;
alter table public.newsletter_campaigns enable row level security;
alter table public.growth_events enable row level security;
alter table public.community_invitations enable row level security;
alter table public.saved_content enable row level security;
alter table public.partnership_requests enable row level security;
alter table public.meeting_requests enable row level security;
alter table public.healthcare_partner_verifications enable row level security;
alter table public.investor_document_requests enable row level security;
alter table public.media_kits enable row level security;
alter table public.media_kit_downloads enable row level security;
alter table public.products enable row level security;
alter table public.prices enable row level security;
alter table public.advertising_campaigns enable row level security;
alter table public.payment_customers enable row level security;
alter table public.payment_intents enable row level security;
alter table public.subscriptions enable row level security;
alter table public.invoices enable row level security;
alter table public.payment_webhook_events enable row level security;
alter table public.revenue_records enable row level security;
alter table public.country_configurations enable row level security;
alter table public.regional_campaigns enable row level security;

comment on table public.early_access_registrations is
  'Queue positions are calculated asynchronously and displayed as approximate until confirmed by the launch service.';
comment on table public.referral_conversions is
  'Referral rewards require confirmed conversions and fraud review; self-referral and duplicate identity controls are server-side.';
comment on table public.advertising_campaigns is
  'Healthcare and AI-targeted advertising requires safety review and must not target sensitive health conditions or children.';
comment on table public.payment_intents is
  'No raw card data is stored. Payment methods are tokenized or hosted by approved payment providers.';
comment on table public.revenue_records is
  'Revenue is derived from verified provider events; unsourced projections must not be stored as actual revenue.';
