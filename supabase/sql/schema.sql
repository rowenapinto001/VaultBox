create extension if not exists "pgcrypto";

create table if not exists public.resumes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  file_name text not null,
  file_path text not null,
  file_size integer not null check (file_size <= 5242880),
  created_at timestamptz not null default now()
);

create table if not exists public.analyses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  resume_id uuid references public.resumes(id) on delete set null,
  job_title text,
  job_description text not null,
  ats_score integer not null check (ats_score between 0 and 100),
  match_score integer not null check (match_score between 0 and 100),
  result_json jsonb not null,
  created_at timestamptz not null default now()
);

alter table public.resumes enable row level security;
alter table public.analyses enable row level security;

create policy "select own resumes" on public.resumes
for select using (auth.uid() = user_id);

create policy "insert own resumes" on public.resumes
for insert with check (auth.uid() = user_id);

create policy "delete own resumes" on public.resumes
for delete using (auth.uid() = user_id);

create policy "select own analyses" on public.analyses
for select using (auth.uid() = user_id);

create policy "insert own analyses" on public.analyses
for insert with check (auth.uid() = user_id);

create policy "delete own analyses" on public.analyses
for delete using (auth.uid() = user_id);
