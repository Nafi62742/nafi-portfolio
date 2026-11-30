-- Supabase schema for the Data Analyst & Researcher portfolio.
-- Run this once in the Supabase SQL Editor.

-- 1. Portfolio Content Document (single JSONB row, id = 'main')
--    Edit your publications, projects, experience, and skills right from the
--    Supabase Table Editor without touching front-end code.
create table if not exists public.portfolio_documents (
  id         text primary key,
  data       jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.portfolio_documents enable row level security;

-- Public visitors (anon key) may read the portfolio, never modify it.
drop policy if exists "Public can read portfolio" on public.portfolio_documents;
create policy "Public can read portfolio"
  on public.portfolio_documents
  for select
  to anon
  using (true);

-- 2. Research & Collaboration Inquiries (from the Contact section form)
--    Public visitors can insert new messages, but cannot read anyone else's.
create table if not exists public.research_inquiries (
  id           uuid primary key default gen_random_uuid(),
  name         text not null check (char_length(trim(name)) between 1 and 120),
  email        text not null check (char_length(trim(email)) between 3 and 180),
  organization text default '',
  topic        text not null default 'General Inquiry',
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
