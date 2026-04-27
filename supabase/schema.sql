create extension if not exists "uuid-ossp";

create type link_status as enum ('pending', 'active', 'revoked');

create table if not exists public.profiles (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  full_name text not null,
  birth_date date,
  gender text,
  phone text,
  city text,
  state text,
  main_goal text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.professionals (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid unique references auth.users(id) on delete set null,
  full_name text not null,
  profession_type text not null,
  professional_register text,
  phone text,
  bio text,
  created_at timestamptz not null default now()
);

create table if not exists public.professional_links (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  professional_id uuid not null references public.professionals(id) on delete cascade,
  status link_status not null default 'active',
  permissions jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique(profile_id, professional_id)
);

create table if not exists public.daily_checkins (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  checkin_date date not null default current_date,
  mood_score int check (mood_score between 0 and 10),
  energy_score int check (energy_score between 0 and 10),
  anxiety_score int check (anxiety_score between 0 and 10),
  sleep_quality_score int check (sleep_quality_score between 0 and 10),
  pain_score int check (pain_score between 0 and 10),
  motivation_score int check (motivation_score between 0 and 10),
  notes text,
  created_at timestamptz not null default now(),
  unique(profile_id, checkin_date)
);

create table if not exists public.health_metrics (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  metric_date date not null default current_date,
  weight_kg numeric(6,2),
  body_fat_percentage numeric(5,2),
  systolic_pressure int,
  diastolic_pressure int,
  resting_heart_rate int,
  glucose_mg_dl int,
  waist_cm numeric(6,2),
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.exams (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references public.profiles(id) on delete cascade,
  exam_date date,
  exam_type text,
  title text not null,
  description text,
  file_url text,
  shared_with_professionals boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.professionals enable row level security;
alter table public.professional_links enable row level security;
alter table public.daily_checkins enable row level security;
alter table public.health_metrics enable row level security;
alter table public.exams enable row level security;

create or replace function public.is_profile_owner(p_profile_id uuid)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = p_profile_id and p.user_id = auth.uid()
  );
$$;

create policy "owner can read own profile"
on public.profiles for select to authenticated
using (user_id = auth.uid());

create policy "owner can insert own profile"
on public.profiles for insert to authenticated
with check (user_id = auth.uid());

create policy "owner can update own profile"
on public.profiles for update to authenticated
using (user_id = auth.uid())
with check (user_id = auth.uid());

create policy "owner can manage own checkins"
on public.daily_checkins for all to authenticated
using (public.is_profile_owner(profile_id))
with check (public.is_profile_owner(profile_id));

create policy "owner can manage own health metrics"
on public.health_metrics for all to authenticated
using (public.is_profile_owner(profile_id))
with check (public.is_profile_owner(profile_id));

create policy "owner can manage own exams"
on public.exams for all to authenticated
using (public.is_profile_owner(profile_id))
with check (public.is_profile_owner(profile_id));

insert into storage.buckets (id, name, public)
values ('exams', 'exams', false)
on conflict (id) do nothing;
