-- AjiraHub Database Schema
-- Paste this entire script into Supabase SQL Editor

create extension if not exists "uuid-ossp";
create extension if not exists "pg_trgm";

create table if not exists public.admins (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text unique not null,
  password_hash text not null,
  role text not null default 'super_admin' check (role in ('super_admin', 'admin')),
  avatar_url text,
  created_at timestamptz default now(),
  last_login timestamptz
);

create table if not exists public.companies (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  logo_url text,
  website text,
  verified boolean default false,
  created_at timestamptz default now()
);

create table if not exists public.jobs (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text unique not null,
  company_id uuid references public.companies(id) on delete set null,
  company_name text not null,
  location text not null,
  region text,
  salary_min integer,
  salary_max integer,
  salary_text text,
  description text not null,
  requirements text,
  how_to_apply text,
  original_url text not null,
  source text not null,
  category text,
  is_featured boolean default false,
  featured_until timestamptz,
  status text not null default 'published' check (status in ('published', 'draft', 'expired')),
  deadline date,
  posted_at timestamptz default now(),
  created_at timestamptz default now(),
  updated_at timestamptz default now(),
  views integer default 0
);

create index if not exists jobs_status_idx on public.jobs(status);
create index if not exists jobs_posted_at_idx on public.jobs(posted_at desc);
create index if not exists jobs_region_idx on public.jobs(region);
create index if not exists jobs_category_idx on public.jobs(category);
create index if not exists jobs_is_featured_idx on public.jobs(is_featured);
create index if not exists jobs_deadline_idx on public.jobs(deadline);
create index if not exists jobs_title_trgm_idx on public.jobs using gin (title gin_trgm_ops);
create index if not exists jobs_company_name_trgm_idx on public.jobs using gin (company_name gin_trgm_ops);

create table if not exists public.settings (
  id integer primary key default 1 check (id = 1),
  site_name text default 'AjiraHub',
  logo_url text,
  adsterra_code text,
  monetag_code text,
  ad_popunder text,
  ad_socialbar text,
  ad_smartlink text,
  ad_extra text,
  ai_prompt text default 'Find latest real job openings in Tanzania from BrighterMonday, ZoomTanzania, Ajira Portal and major company career pages. Only return jobs with real company names (never Unknown, N/A, or empty). Include working application links.',
  sources_enabled jsonb default '{"zoomtanzania": true, "brightermonday": true, "ajira": true}'::jsonb,
  updated_at timestamptz default now()
);

insert into public.settings (id) values (1) on conflict do nothing;

create table if not exists public.fetch_logs (
  id uuid primary key default uuid_generate_v4(),
  started_at timestamptz default now(),
  finished_at timestamptz,
  status text default 'running',
  jobs_found integer default 0,
  jobs_new integer default 0,
  jobs_duplicates integer default 0,
  details jsonb,
  error text
);

create table if not exists public.daily_stats (
  date date primary key,
  visitors integer default 0,
  jobs_posted integer default 0
);

alter table public.jobs enable row level security;
alter table public.companies enable row level security;
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.fetch_logs enable row level security;

drop policy if exists "Public can view published jobs" on public.jobs;
create policy "Public can view published jobs"
  on public.jobs for select
  using (status = 'published');

drop policy if exists "Public can view companies" on public.companies;
create policy "Public can view companies"
  on public.companies for select
  using (true);

create or replace function expire_old_jobs()
returns void as $$
begin
  update public.jobs
  set status = 'expired', updated_at = now()
  where status = 'published'
    and deadline is not null
    and deadline < current_date;
end;
$$ language plpgsql;


-- Application contact fields (run safely on existing DB)
alter table public.jobs add column if not exists application_email text;
alter table public.jobs add column if not exists application_address text;


-- Ensure daily_stats exists for visitor counter
create table if not exists public.daily_stats (
  date date primary key,
  visitors integer default 0,
  jobs_posted integer default 0
);

-- Prefer service role for increments; optional public insert if using anon key only
alter table public.daily_stats enable row level security;
