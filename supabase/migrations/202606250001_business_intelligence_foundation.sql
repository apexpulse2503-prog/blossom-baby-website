create extension if not exists pgcrypto;

create type public.lead_type as enum (
  'early-access', 'parent', 'pregnant-woman', 'healthcare-professional',
  'clinic', 'hospital', 'advertiser', 'brand', 'investor', 'media',
  'partner', 'job-applicant', 'newsletter-subscriber', 'future-premium-user'
);

create type public.pipeline_stage as enum (
  'new', 'verified', 'contacted', 'qualified', 'negotiation',
  'approved', 'rejected', 'waiting', 'converted', 'archived'
);

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  anonymous_id text not null,
  session_id text not null,
  full_name_encrypted text,
  email_encrypted text,
  email_hash text,
  phone_encrypted text,
  phone_hash text,
  country text,
  language text not null default 'en',
  referral_source text not null default 'direct',
  utm jsonb not null default '{}'::jsonb,
  device text,
  operating_system text,
  browser text,
  landing_page text,
  lead_type public.lead_type not null,
  lead_score integer not null default 0 check (lead_score between 0 and 100),
  lifecycle_stage text not null default 'lead',
  pipeline_stage public.pipeline_stage not null default 'new',
  tags text[] not null default '{}',
  source_form text not null,
  consent jsonb not null default '{}'::jsonb,
  attributes jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index leads_type_stage_idx on public.leads (lead_type, pipeline_stage);
create index leads_visitor_idx on public.leads (anonymous_id, session_id);
create index leads_country_language_idx on public.leads (country, language);
create index leads_source_created_idx on public.leads (referral_source, created_at desc);
create index leads_email_hash_idx on public.leads (email_hash) where email_hash is not null;
create index leads_tags_gin_idx on public.leads using gin (tags);
create index leads_attributes_gin_idx on public.leads using gin (attributes);

create table public.lead_activities (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid not null references public.leads(id) on delete cascade,
  activity_type text not null,
  occurred_at timestamptz not null default now(),
  actor_id uuid,
  metadata jsonb not null default '{}'::jsonb
);
create index lead_activities_lead_time_idx on public.lead_activities (lead_id, occurred_at desc);

create table public.early_access_profiles (
  lead_id uuid primary key references public.leads(id) on delete cascade,
  family_role text,
  pregnancy_stage text,
  child_age_range text,
  invitation_status text not null default 'not-invited',
  priority_level text,
  newsletter_status text not null default 'not-subscribed',
  updated_at timestamptz not null default now()
);

create table public.healthcare_profiles (
  lead_id uuid primary key references public.leads(id) on delete cascade,
  organization_name text,
  organization_type text,
  specialty text,
  provider_count integer,
  country text,
  partnership_interest text,
  verification_status text not null default 'unverified',
  partnership_stage text not null default 'new',
  updated_at timestamptz not null default now()
);

create table public.advertiser_profiles (
  lead_id uuid primary key references public.leads(id) on delete cascade,
  company_name text,
  website text,
  monthly_budget text,
  campaign_interest text,
  target_markets text[],
  meeting_status text not null default 'not-scheduled',
  contract_status text not null default 'none',
  estimated_value numeric(14,2),
  updated_at timestamptz not null default now()
);

create table public.investor_profiles (
  lead_id uuid primary key references public.leads(id) on delete cascade,
  organization_name text,
  investor_type text,
  ticket_range text,
  markets text[],
  meeting_status text not null default 'not-scheduled',
  relationship_stage text not null default 'new',
  updated_at timestamptz not null default now()
);

create table public.newsletter_profiles (
  lead_id uuid primary key references public.leads(id) on delete cascade,
  newsletter_key text not null,
  status text not null default 'pending',
  double_opt_in_at timestamptz,
  unsubscribed_at timestamptz,
  topics text[] not null default '{}',
  updated_at timestamptz not null default now()
);

create table public.analytics_events (
  id uuid primary key,
  event_name text not null,
  occurred_at timestamptz not null,
  anonymous_id text not null,
  session_id text not null,
  path text not null,
  language text not null,
  country text,
  traffic_source text not null,
  properties jsonb not null default '{}'::jsonb,
  received_at timestamptz not null default now()
);
create index analytics_events_time_idx on public.analytics_events (occurred_at desc);
create index analytics_events_name_time_idx on public.analytics_events (event_name, occurred_at desc);
create index analytics_events_dimensions_idx on public.analytics_events (country, language, traffic_source);
create index analytics_events_properties_gin_idx on public.analytics_events using gin (properties);

create table public.email_jobs (
  id uuid primary key default gen_random_uuid(),
  lead_id uuid references public.leads(id) on delete set null,
  template_key text not null,
  locale text not null default 'en',
  status text not null default 'queued',
  scheduled_at timestamptz not null default now(),
  attempts integer not null default 0,
  idempotency_key text unique not null,
  provider_message_id text,
  last_error text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index email_jobs_status_schedule_idx on public.email_jobs (status, scheduled_at);

create table public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid,
  action text not null,
  resource text not null,
  resource_id text,
  request_id text not null,
  ip_hash text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index audit_logs_resource_time_idx on public.audit_logs (resource, created_at desc);
create index audit_logs_actor_time_idx on public.audit_logs (actor_id, created_at desc);

alter table public.leads enable row level security;
alter table public.lead_activities enable row level security;
alter table public.early_access_profiles enable row level security;
alter table public.healthcare_profiles enable row level security;
alter table public.advertiser_profiles enable row level security;
alter table public.investor_profiles enable row level security;
alter table public.newsletter_profiles enable row level security;
alter table public.analytics_events enable row level security;
alter table public.email_jobs enable row level security;
alter table public.audit_logs enable row level security;

comment on schema public is
  'No anonymous table policies are installed. Public submissions must pass through a rate-limited server endpoint using service credentials.';
comment on table public.leads is
  'Canonical CRM records. Personal fields are encrypted by the application and deterministic hashes support deduplication.';
comment on table public.analytics_events is
  'First-party consented event stream. Apply retention and aggregation policies before production launch.';
