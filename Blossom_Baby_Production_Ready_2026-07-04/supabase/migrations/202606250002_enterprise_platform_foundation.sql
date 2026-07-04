create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.tenants(id) on delete restrict,
  tenant_kind text not null,
  slug text unique not null,
  name text not null,
  countries text[] not null default '{}',
  regions text[] not null default '{}',
  default_locale text not null default 'en',
  supported_locales text[] not null default array['en'],
  branding jsonb not null default '{}'::jsonb,
  settings jsonb not null default '{}'::jsonb,
  status text not null default 'provisioning',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_accounts (
  id uuid primary key,
  tenant_id uuid references public.tenants(id) on delete restrict,
  display_name_encrypted text,
  locale text not null default 'en',
  country text,
  timezone text,
  preferences jsonb not null default '{}'::jsonb,
  notification_settings jsonb not null default '{}'::jsonb,
  privacy_settings jsonb not null default '{}'::jsonb,
  subscription_status text not null default 'free',
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index user_accounts_tenant_idx on public.user_accounts (tenant_id, created_at desc);
create index user_accounts_country_locale_idx on public.user_accounts (country, locale);

create table public.auth_identities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  provider text not null,
  provider_subject_hash text not null,
  verified_at timestamptz,
  created_at timestamptz not null default now(),
  unique (provider, provider_subject_hash)
);

create table public.auth_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  tenant_id uuid references public.tenants(id) on delete restrict,
  refresh_token_hash text not null,
  authentication_method text not null,
  assurance_level text not null default 'aal1',
  device_id text not null,
  ip_hash text not null,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  expires_at timestamptz not null,
  revoked_at timestamptz
);
create index auth_sessions_user_active_idx on public.auth_sessions (user_id, expires_at) where revoked_at is null;

create table public.platform_roles (
  id uuid primary key default gen_random_uuid(),
  key text unique not null,
  description text,
  system_role boolean not null default true
);

create table public.platform_permissions (
  id uuid primary key default gen_random_uuid(),
  resource text not null,
  action text not null,
  unique (resource, action)
);

create table public.role_permissions (
  role_id uuid not null references public.platform_roles(id) on delete cascade,
  permission_id uuid not null references public.platform_permissions(id) on delete cascade,
  scope text not null default 'own',
  primary key (role_id, permission_id, scope)
);

insert into public.platform_roles (key, description) values
  ('guest', 'Unauthenticated public visitor'),
  ('registered-user', 'Standard authenticated account'),
  ('premium-user', 'Paid family account'),
  ('moderator', 'Community moderation account'),
  ('healthcare-partner', 'Verified healthcare organization or professional'),
  ('advertiser', 'Approved advertising partner'),
  ('investor', 'Approved investor relations account'),
  ('content-manager', 'Knowledge and media editor'),
  ('support-manager', 'Customer support manager'),
  ('administrator', 'Platform administrator'),
  ('super-administrator', 'Global platform administrator')
on conflict (key) do nothing;

insert into public.platform_permissions (resource, action)
select resource, action
from (
  values
    ('platform', 'read'),
    ('platform', 'create'),
    ('platform', 'update'),
    ('platform', 'delete'),
    ('platform', 'export'),
    ('platform', 'analytics-access'),
    ('platform', 'user-management'),
    ('platform', 'content-management')
) as permissions(resource, action)
on conflict (resource, action) do nothing;

create table public.user_roles (
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  role_id uuid not null references public.platform_roles(id) on delete cascade,
  tenant_id uuid references public.tenants(id) on delete cascade,
  granted_by uuid references public.user_accounts(id) on delete set null,
  granted_at timestamptz not null default now(),
  expires_at timestamptz,
  primary key (user_id, role_id, tenant_id)
);

create table public.family_profiles (
  id uuid primary key default gen_random_uuid(),
  account_id uuid not null references public.user_accounts(id) on delete cascade,
  relationship text not null,
  profile_encrypted text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.account_activities (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.user_accounts(id) on delete cascade,
  activity_type text not null,
  occurred_at timestamptz not null default now(),
  metadata jsonb not null default '{}'::jsonb
);
create index account_activities_user_time_idx on public.account_activities (user_id, occurred_at desc);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete cascade,
  tenant_id uuid references public.tenants(id) on delete cascade,
  template_key text not null,
  locale text not null default 'en',
  channels text[] not null,
  payload_encrypted text,
  status text not null default 'queued',
  scheduled_at timestamptz not null default now(),
  idempotency_key text unique not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index notifications_status_schedule_idx on public.notifications (status, scheduled_at);
create index notifications_user_time_idx on public.notifications (user_id, created_at desc);

create table public.stored_assets (
  id uuid primary key default gen_random_uuid(),
  tenant_id uuid references public.tenants(id) on delete restrict,
  owner_id uuid references public.user_accounts(id) on delete set null,
  asset_kind text not null,
  storage_key text unique not null,
  mime_type text not null,
  bytes bigint not null check (bytes >= 0),
  checksum text not null,
  region text not null,
  visibility text not null default 'private',
  status text not null default 'uploading',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  deleted_at timestamptz
);
create index stored_assets_tenant_kind_idx on public.stored_assets (tenant_id, asset_kind, created_at desc);
create index stored_assets_metadata_gin_idx on public.stored_assets using gin (metadata);

create table public.asset_variants (
  asset_id uuid not null references public.stored_assets(id) on delete cascade,
  name text not null,
  storage_key text unique not null,
  mime_type text not null,
  width integer,
  height integer,
  bitrate integer,
  bytes bigint not null,
  primary key (asset_id, name)
);

create table public.platform_settings (
  id uuid primary key default gen_random_uuid(),
  setting_key text not null,
  category text not null,
  scope text not null,
  scope_id text,
  value jsonb not null,
  version integer not null default 1,
  sensitive boolean not null default false,
  updated_by uuid references public.user_accounts(id) on delete set null,
  updated_at timestamptz not null default now(),
  unique (setting_key, scope, scope_id, version)
);
create index platform_settings_resolution_idx on public.platform_settings (setting_key, scope, scope_id, version desc);

create table public.feature_flags (
  key text primary key,
  enabled boolean not null default false,
  environments text[] not null default '{}',
  countries text[],
  locales text[],
  tenant_ids uuid[],
  rollout_percent integer not null default 0 check (rollout_percent between 0 and 100),
  starts_at timestamptz,
  ends_at timestamptz,
  updated_by uuid references public.user_accounts(id) on delete set null,
  updated_at timestamptz not null default now()
);

insert into public.feature_flags (key, enabled, environments, rollout_percent) values
  ('community', true, array['development','staging','production'], 100),
  ('ask-leia', true, array['development','staging','production'], 100),
  ('podcast', true, array['development','staging','production'], 100),
  ('healthcare-directory', false, array['development','staging','production'], 0),
  ('advertising-platform', false, array['development','staging','production'], 0),
  ('premium-features', false, array['development','staging','production'], 0),
  ('marketplace', false, array['development','staging','production'], 0),
  ('appointments', false, array['development','staging','production'], 0),
  ('telemedicine', false, array['development','staging','production'], 0),
  ('ai-consultations', false, array['development','staging','production'], 0),
  ('courses', false, array['development','staging','production'], 0),
  ('events', false, array['development','staging','production'], 0),
  ('subscriptions', false, array['development','staging','production'], 0),
  ('premium-services', false, array['development','staging','production'], 0),
  ('healthcare-marketplace', false, array['development','staging','production'], 0),
  ('advertising-marketplace', false, array['development','staging','production'], 0),
  ('community-platform', false, array['development','staging','production'], 0)
on conflict (key) do nothing;

create table public.background_jobs (
  id uuid primary key default gen_random_uuid(),
  job_type text not null,
  queue text not null,
  payload jsonb not null default '{}'::jsonb,
  status text not null default 'queued',
  attempts integer not null default 0,
  max_attempts integer not null default 8,
  scheduled_at timestamptz not null default now(),
  started_at timestamptz,
  finished_at timestamptz,
  idempotency_key text unique not null,
  trace_id text not null,
  last_error text,
  created_at timestamptz not null default now()
);
create index background_jobs_queue_status_idx on public.background_jobs (queue, status, scheduled_at);

create table public.privacy_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete set null,
  email_hash text,
  tenant_id uuid references public.tenants(id) on delete set null,
  jurisdiction text not null,
  request_type text not null,
  status text not null default 'received',
  requested_at timestamptz not null default now(),
  due_at timestamptz not null,
  completed_at timestamptz,
  evidence_encrypted text
);
create index privacy_requests_status_due_idx on public.privacy_requests (status, due_at);

create table public.system_logs (
  id bigint generated always as identity primary key,
  occurred_at timestamptz not null default now(),
  level text not null,
  category text not null,
  service text not null,
  environment text not null,
  message text not null,
  request_id text,
  trace_id text,
  actor_id uuid,
  tenant_id uuid,
  metadata jsonb not null default '{}'::jsonb
);
create index system_logs_service_time_idx on public.system_logs (service, occurred_at desc);
create index system_logs_trace_idx on public.system_logs (trace_id) where trace_id is not null;

alter table public.tenants enable row level security;
alter table public.user_accounts enable row level security;
alter table public.auth_identities enable row level security;
alter table public.auth_sessions enable row level security;
alter table public.platform_roles enable row level security;
alter table public.platform_permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.user_roles enable row level security;
alter table public.family_profiles enable row level security;
alter table public.account_activities enable row level security;
alter table public.notifications enable row level security;
alter table public.stored_assets enable row level security;
alter table public.asset_variants enable row level security;
alter table public.platform_settings enable row level security;
alter table public.feature_flags enable row level security;
alter table public.background_jobs enable row level security;
alter table public.privacy_requests enable row level security;
alter table public.system_logs enable row level security;

comment on table public.auth_sessions is
  'Only hashes of refresh credentials are stored. Session cookies must be Secure, HttpOnly and rotated after authentication.';
comment on table public.stored_assets is
  'Private and medical files require server-authorized signed URLs, malware scanning and regional retention controls.';
comment on table public.platform_settings is
  'Sensitive settings store secret references only; secret values remain in the deployment secret manager.';
comment on table public.system_logs is
  'Logs must exclude personal data, credentials and raw access tokens and should be exported to an external immutable log platform.';
