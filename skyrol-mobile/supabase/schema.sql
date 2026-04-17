-- Skyrol — Supabase schema
-- Run this in the Supabase SQL editor: https://supabase.com/dashboard/project/_/sql

-- =========================================================
-- Profiles: one row per authenticated user
-- =========================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text,
  email text,
  phone text,
  language text check (language in ('en', 'fr')) default 'en',
  currency text check (currency in ('EUR', 'USD', 'GBP')) default 'EUR',
  dark_mode boolean default false,
  notifications boolean default true,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Profiles are viewable by owner" on public.profiles;
create policy "Profiles are viewable by owner"
  on public.profiles for select
  using (auth.uid() = id);

drop policy if exists "Profiles are insertable by owner" on public.profiles;
create policy "Profiles are insertable by owner"
  on public.profiles for insert
  with check (auth.uid() = id);

drop policy if exists "Profiles are updatable by owner" on public.profiles;
create policy "Profiles are updatable by owner"
  on public.profiles for update
  using (auth.uid() = id);

-- Auto-create profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, email)
  values (new.id, new.email)
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =========================================================
-- Bookings: cart snapshot at checkout
-- =========================================================
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  items jsonb not null,
  total integer not null,
  group_size integer not null default 1,
  arrival_date date,
  departure_date date,
  status text not null check (status in ('pending', 'confirmed', 'cancelled', 'completed')) default 'pending',
  contact_name text not null,
  contact_email text not null,
  contact_phone text not null,
  created_at timestamptz not null default now()
);

create index if not exists bookings_user_id_created_at
  on public.bookings (user_id, created_at desc);

alter table public.bookings enable row level security;

drop policy if exists "Bookings are viewable by owner" on public.bookings;
create policy "Bookings are viewable by owner"
  on public.bookings for select
  using (auth.uid() = user_id);

drop policy if exists "Bookings are insertable by owner" on public.bookings;
create policy "Bookings are insertable by owner"
  on public.bookings for insert
  with check (auth.uid() = user_id);

drop policy if exists "Bookings are updatable by owner" on public.bookings;
create policy "Bookings are updatable by owner"
  on public.bookings for update
  using (auth.uid() = user_id);
