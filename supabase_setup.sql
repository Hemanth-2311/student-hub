-- Engineers Hub — Supabase Setup SQL (Free Plan, 100% Free App Edition)
-- Run this entire script in the Supabase SQL Editor after creating your project.
-- Keep "Confirm email" enabled under Authentication -> Providers -> Email.

-- 1. Extensions
create extension if not exists "pgcrypto";

-- 2. Profiles table (one row per student account; zero payment/admin/pro columns)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
  name text not null default '',
  year text not null default '1',
  branch text not null default 'CSE',
  app_data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  constraint name_len check (char_length(name) <= 80),
  constraint year_valid check (year in ('1', '2', '3', '4', 'grad')),
  constraint app_data_size check (pg_column_size(app_data) <= 524288) -- 512 KB max JSON payload
);

alter table public.profiles enable row level security;

-- 3. Guard immutable columns and update timestamp
create or replace function public.protect_profile_columns()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if tg_op = 'UPDATE' then
    new.id := old.id;
    new.email := old.email;
  end if;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_protect_profile_columns on public.profiles;
create trigger trg_protect_profile_columns
  before insert or update on public.profiles
  for each row execute function public.protect_profile_columns();

-- 4. Auto-create profile row when a new auth user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, name)
  values (
    new.id,
    coalesce(new.email, ''),
    left(coalesce(new.raw_user_meta_data->>'name', ''), 80)
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 5. Row-Level Security policies: users can ONLY read, insert, and update their own row
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own"
  on public.profiles for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- ============================================================
-- Configure Auth -> URL Configuration in Supabase Dashboard:
--   Site URL: https://YOUR-NETLIFY-SITE.netlify.app
--   Redirect URLs: https://YOUR-NETLIFY-SITE.netlify.app/**
--   Password reset links automatically expire (set OTP expiry <= 3600s).
-- ============================================================
