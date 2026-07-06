-- Run this in the Supabase SQL editor for your project (SQL Editor > New query).
-- This is a small, single-family app: one "owner" account (Risa) and one or
-- more "viewer" accounts (parents) who can read and export but never edit.

-- 1. Profiles: one row per auth user, tagged with a role.
create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  role text not null check (role in ('owner', 'viewer')),
  created_at timestamptz not null default now()
);

alter table profiles enable row level security;

-- Anyone signed in can see the profiles list (just names/roles, nothing
-- sensitive) — useful if you ever want to show "logged in as ___".
create policy "profiles are readable by any signed-in user"
  on profiles for select
  using (auth.role() = 'authenticated');

-- 2. Morning entries
create table if not exists morning_entries (
  id uuid primary key default gen_random_uuid(),
  entry_date date not null unique,
  sleep_quality int check (sleep_quality between 1 and 10),
  hours_slept numeric,
  todo text,
  mood int check (mood between 0 and 20),
  primary_emotion text,
  secondary_emotion text,
  energy int check (energy between 1 and 10),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table morning_entries enable row level security;

create policy "morning entries readable by any signed-in user"
  on morning_entries for select
  using (auth.role() = 'authenticated');

create policy "morning entries writable by owner only"
  on morning_entries for insert
  with check (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

create policy "morning entries updatable by owner only"
  on morning_entries for update
  using (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

create policy "morning entries deletable by owner only"
  on morning_entries for delete
  using (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

-- 3. Evening entries
create table if not exists evening_entries (
  id uuid primary key default gen_random_uuid(),
  entry_date date not null unique,
  medication_taken boolean default false,
  diary text,
  mood int check (mood between 0 and 20),
  primary_emotion text,
  secondary_emotion text,
  urges boolean default false,
  urges_description text,
  intrusive_thought_severity int check (intrusive_thought_severity between 1 and 10),
  coping_strategies text,
  exercise boolean default false,
  context_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table evening_entries enable row level security;

create policy "evening entries readable by any signed-in user"
  on evening_entries for select
  using (auth.role() = 'authenticated');

create policy "evening entries writable by owner only"
  on evening_entries for insert
  with check (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

create policy "evening entries updatable by owner only"
  on evening_entries for update
  using (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

create policy "evening entries deletable by owner only"
  on evening_entries for delete
  using (exists (select 1 from profiles where id = auth.uid() and role = 'owner'));

-- Keep updated_at current automatically on every edit.
create or replace function set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger morning_entries_set_updated_at
  before update on morning_entries
  for each row execute function set_updated_at();

create trigger evening_entries_set_updated_at
  before update on evening_entries
  for each row execute function set_updated_at();
