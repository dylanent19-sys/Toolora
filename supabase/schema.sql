-- Optional next-phase schema for Supabase. Not wired into the starter UI yet.
create table if not exists public.tools (
  id uuid primary key default gen_random_uuid(), slug text unique not null,
  name text not null, tagline text not null, description text not null,
  category text not null, pricing text not null check (pricing in ('Free','Freemium','Paid')),
  website text not null, affiliate_url text, affiliate_program text,
  tags text[] not null default '{}', featured boolean not null default false,
  published boolean not null default true, created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.affiliate_clicks (
  id bigint generated always as identity primary key, tool_slug text not null,
  clicked_at timestamptz not null default now(), referrer text, country text
);
create index if not exists affiliate_clicks_tool_slug_idx on public.affiliate_clicks(tool_slug);
create index if not exists affiliate_clicks_clicked_at_idx on public.affiliate_clicks(clicked_at desc);
-- Before production: enable RLS, add policies, and write clicks only through a trusted server endpoint.
