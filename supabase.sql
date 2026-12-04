-- Supabase > SQL Editor mein ye poora paste karke Run karein
create extension if not exists "pgcrypto";

create table if not exists items (
  id uuid primary key default gen_random_uuid(),
  cat text not null,
  name text not null,
  descr text default '',
  img text default '',
  emoji text default '',
  options jsonb not null default '[]',
  is_new boolean default false,
  available boolean default true,
  sort int default 0,
  created_at timestamptz default now()
);
alter table items enable row level security;

insert into storage.buckets (id, name, public)
values ('menu', 'menu', true) on conflict (id) do nothing;
