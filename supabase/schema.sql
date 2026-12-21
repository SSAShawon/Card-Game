-- ITALY — Supabase schema
-- Run this once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- The Next.js server connects directly over PostgreSQL (DATABASE_URL), so Row Level
-- Security is enabled with NO public policies: anon/authenticated API keys cannot read
-- or write these tables; only the server-side connection can.

create table if not exists public.players (
  id uuid primary key default gen_random_uuid(),
  name varchar(24) not null,
  name_key varchar(24) not null unique,
  avatar varchar(16) not null default 'S-gold',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.rooms (
  code varchar(8) primary key,
  state jsonb not null,
  version integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.match_history (
  id serial primary key,
  player_id uuid not null references public.players(id) on delete cascade,
  mode varchar(16) not null,
  difficulty varchar(16),
  won boolean not null,
  team_score integer not null,
  opp_score integer not null,
  rounds integer not null,
  partner text,
  room_code varchar(8),
  created_at timestamptz not null default now()
);

create index if not exists match_history_player_created_idx
  on public.match_history (player_id, created_at desc);

-- Server-only access. Direct PostgreSQL connections used by the app still work
-- (they connect as the postgres/table owner, which bypasses RLS).
alter table public.players enable row level security;
alter table public.rooms enable row level security;
alter table public.match_history enable row level security;
