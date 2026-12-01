-- ============================================================================
-- Supabase PostgreSQL Schema for Nafi Ahmed's Angular & Research Portfolios
-- Run this once in your Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Dynamic Portfolio Content Document (Read-Only for Public Visitors)
create table if not exists public.portfolio_documents (
id         text primary key,
data       jsonb not null,
updated_at timestamptz not null default now()
);

alter table public.portfolio_documents enable row level security;

drop policy if exists "Public can read portfolio" on public.portfolio_documents;
create policy "Public can read portfolio"
on public.portfolio_documents
for select
to anon
using (true);

-- 2. Contact & Research Inquiries (Insert-Only for Public Visitors)
create table if not exists public.research_inquiries (
id           uuid primary key default gen_random_uuid(),
name         text not null check (char_length(trim(name)) between 1 and 120),
email        text not null check (char_length(trim(email)) between 3 and 180),
organization text default '',
topic        text not null default 'Portfolio Contact',
message      text not null check (char_length(trim(message)) between 1 and 4000),
created_at   timestamptz not null default now()
);

alter table public.research_inquiries enable row level security;

drop policy if exists "Public can submit research inquiries" on public.research_inquiries;
create policy "Public can submit research inquiries"
on public.research_inquiries
for insert
to anon
with check (true);

-- 3. Privacy-Friendly Interaction Analytics (Insert-Only for Public Visitors)
--    Tracks BibTeX copies, paper clicks, and AWS/ML telemetry tab switches.
create table if not exists public.portfolio_views (
id         uuid primary key default gen_random_uuid(),
event_type text not null check (char_length(trim(event_type)) between 1 and 60),
target     text not null check (char_length(trim(target)) between 1 and 200),
created_at timestamptz not null default now()
);

alter table public.portfolio_views enable row level security;

drop policy if exists "Public can log portfolio events" on public.portfolio_views;
create policy "Public can log portfolio events"
on public.portfolio_views
for insert
to anon
with check (true);
