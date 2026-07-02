create table public.leia_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete set null,
  anonymous_id text,
  tenant_id uuid references public.tenants(id) on delete restrict,
  locale text not null,
  country text,
  title_encrypted text,
  mode text not null default 'text',
  status text not null default 'active',
  consent jsonb not null default '{}'::jsonb,
  metadata jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  last_message_at timestamptz not null default now(),
  archived_at timestamptz,
  deleted_at timestamptz,
  check (user_id is not null or anonymous_id is not null)
);
create index leia_conversations_user_time_idx on public.leia_conversations (user_id, last_message_at desc);
create index leia_conversations_anonymous_time_idx on public.leia_conversations (anonymous_id, last_message_at desc);
create index leia_conversations_dimensions_idx on public.leia_conversations (country, locale, started_at desc);

create table public.leia_safety_assessments (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid references public.leia_conversations(id) on delete cascade,
  risk text not null,
  categories text[] not null default '{}',
  action text not null,
  medical_disclaimer_required boolean not null default false,
  emergency_resources_required boolean not null default false,
  reasons jsonb not null default '[]'::jsonb,
  model_version text not null,
  created_at timestamptz not null default now()
);
create index leia_safety_risk_time_idx on public.leia_safety_assessments (risk, created_at desc);

create table public.leia_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.leia_conversations(id) on delete cascade,
  role text not null,
  content_encrypted text,
  content_redacted text,
  content_type text not null default 'text',
  locale text not null,
  citations jsonb not null default '[]'::jsonb,
  safety_assessment_id uuid references public.leia_safety_assessments(id) on delete set null,
  model_provider text,
  model_version text,
  prompt_version text,
  knowledge_source_ids uuid[] not null default '{}',
  latency_ms integer,
  cached boolean not null default false,
  created_at timestamptz not null default now()
);
create index leia_messages_conversation_time_idx on public.leia_messages (conversation_id, created_at);

create table public.leia_memories (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete cascade,
  anonymous_id text,
  family_profile_id uuid references public.family_profiles(id) on delete cascade,
  memory_kind text not null,
  value_encrypted text not null,
  confidence numeric(5,4) not null default 1 check (confidence between 0 and 1),
  source text not null,
  consent_version text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  expires_at timestamptz,
  deleted_at timestamptz,
  check (user_id is not null or anonymous_id is not null)
);
create index leia_memories_user_kind_idx on public.leia_memories (user_id, memory_kind) where deleted_at is null;
create index leia_memories_anonymous_kind_idx on public.leia_memories (anonymous_id, memory_kind) where deleted_at is null;

create table public.leia_knowledge_sources (
  id uuid primary key default gen_random_uuid(),
  category text not null,
  locale text not null,
  title text not null,
  source_type text not null,
  canonical_url text,
  author text,
  reviewed_by text,
  reviewed_at timestamptz,
  next_review_at timestamptz,
  evidence_level text not null,
  status text not null default 'draft',
  checksum text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index leia_knowledge_category_locale_idx on public.leia_knowledge_sources (category, locale, status);
create index leia_knowledge_review_idx on public.leia_knowledge_sources (status, next_review_at);

create table public.leia_knowledge_chunks (
  id uuid primary key default gen_random_uuid(),
  source_id uuid not null references public.leia_knowledge_sources(id) on delete cascade,
  locale text not null,
  chunk_text text not null,
  token_count integer not null,
  embedding_reference text not null,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);
create index leia_knowledge_chunks_source_idx on public.leia_knowledge_chunks (source_id);

create table public.leia_recommendations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.user_accounts(id) on delete cascade,
  anonymous_id text,
  family_profile_id uuid references public.family_profiles(id) on delete cascade,
  recommendation_kind text not null,
  target_id text not null,
  target_url text not null,
  title text not null,
  reason text not null,
  score numeric(5,4) not null check (score between 0 and 1),
  locale text not null,
  model_version text not null,
  generated_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index leia_recommendations_subject_time_idx on public.leia_recommendations (user_id, anonymous_id, generated_at desc);

create table public.leia_recommendation_outcomes (
  id uuid primary key default gen_random_uuid(),
  recommendation_id uuid not null references public.leia_recommendations(id) on delete cascade,
  outcome text not null,
  occurred_at timestamptz not null default now()
);
create index leia_recommendation_outcomes_rec_idx on public.leia_recommendation_outcomes (recommendation_id, occurred_at);

create table public.leia_predictions (
  id uuid primary key default gen_random_uuid(),
  prediction_kind text not null,
  subject_id text not null,
  value jsonb not null,
  confidence numeric(5,4) not null check (confidence between 0 and 1),
  explanation text not null,
  model_version text not null,
  generated_at timestamptz not null default now(),
  expires_at timestamptz not null
);
create index leia_predictions_subject_idx on public.leia_predictions (subject_id, prediction_kind, generated_at desc);

create table public.leia_learning_events (
  id uuid primary key,
  signal text not null,
  anonymous_id text,
  user_id uuid references public.user_accounts(id) on delete set null,
  locale text not null,
  country text,
  topic text,
  content_id text,
  value numeric,
  consented_for_training boolean not null default false,
  occurred_at timestamptz not null
);
create index leia_learning_signal_time_idx on public.leia_learning_events (signal, occurred_at desc);
create index leia_learning_dimensions_idx on public.leia_learning_events (country, locale, topic);

create table public.leia_training_candidates (
  id uuid primary key default gen_random_uuid(),
  source_event_ids uuid[] not null,
  locale text not null,
  redacted_input text not null,
  reviewed_output text,
  quality_status text not null default 'pending',
  safety_reviewed boolean not null default false,
  lineage jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.leia_family_journeys (
  id uuid primary key default gen_random_uuid(),
  family_profile_id uuid not null references public.family_profiles(id) on delete cascade,
  stage text not null,
  started_at timestamptz,
  expected_transition_at timestamptz,
  completed_at timestamptz,
  milestones jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now(),
  unique (family_profile_id)
);

create table public.leia_voice_sessions (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.leia_conversations(id) on delete cascade,
  locale text not null,
  input_format text not null,
  output_voice text not null,
  status text not null default 'initializing',
  raw_audio_retained boolean not null default false,
  started_at timestamptz not null default now(),
  ended_at timestamptz
);
create index leia_voice_conversation_idx on public.leia_voice_sessions (conversation_id, started_at desc);

create table public.leia_content_generations (
  id uuid primary key default gen_random_uuid(),
  generation_task text not null,
  source_ids uuid[] not null default '{}',
  locale text not null,
  audience text not null,
  draft_encrypted text not null,
  safety_status text not null default 'pending',
  editorial_status text not null default 'draft',
  model_version text not null,
  prompt_version text not null,
  generated_at timestamptz not null default now(),
  reviewed_by uuid references public.user_accounts(id) on delete set null,
  reviewed_at timestamptz
);

create table public.leia_analytics_events (
  id uuid primary key,
  event_name text not null,
  conversation_id uuid references public.leia_conversations(id) on delete set null,
  anonymous_id text,
  user_id uuid references public.user_accounts(id) on delete set null,
  locale text not null,
  country text,
  topic text,
  duration_seconds integer,
  properties jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null
);
create index leia_analytics_name_time_idx on public.leia_analytics_events (event_name, occurred_at desc);
create index leia_analytics_dimensions_idx on public.leia_analytics_events (country, locale, topic);

insert into public.feature_flags (key, enabled, environments, rollout_percent) values
  ('leia-desktop-floating-button', false, array['development','staging','production'], 0),
  ('leia-mobile-floating-button', false, array['development','staging','production'], 0),
  ('leia-footer-widget', false, array['development','staging','production'], 0),
  ('leia-header-widget', false, array['development','staging','production'], 0),
  ('leia-inline-widget', false, array['development','staging','production'], 0),
  ('leia-cta-widget', false, array['development','staging','production'], 0),
  ('leia-context-widget', false, array['development','staging','production'], 0),
  ('leia-voice', false, array['development','staging','production'], 0),
  ('leia-video-response', false, array['development','staging','production'], 0),
  ('leia-personalization', false, array['development','staging','production'], 0)
on conflict (key) do nothing;

alter table public.leia_conversations enable row level security;
alter table public.leia_safety_assessments enable row level security;
alter table public.leia_messages enable row level security;
alter table public.leia_memories enable row level security;
alter table public.leia_knowledge_sources enable row level security;
alter table public.leia_knowledge_chunks enable row level security;
alter table public.leia_recommendations enable row level security;
alter table public.leia_recommendation_outcomes enable row level security;
alter table public.leia_predictions enable row level security;
alter table public.leia_learning_events enable row level security;
alter table public.leia_training_candidates enable row level security;
alter table public.leia_family_journeys enable row level security;
alter table public.leia_voice_sessions enable row level security;
alter table public.leia_content_generations enable row level security;
alter table public.leia_analytics_events enable row level security;

comment on table public.leia_messages is
  'Conversation content is encrypted; redacted content may be retained only under approved retention and consent policies.';
comment on table public.leia_memories is
  'Personalized memory is opt-in, inspectable, resettable and removable through privacy workflows.';
comment on table public.leia_knowledge_sources is
  'Healthcare answers must use approved, current sources with review and expiry metadata.';
comment on table public.leia_training_candidates is
  'Only explicitly consented and redacted interactions may become training candidates; human approval is mandatory.';
