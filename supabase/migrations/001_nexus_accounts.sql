-- Apply in the intended Supabase project before enabling authentication.
begin;
create table public.nexus_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '' check (char_length(display_name)<=80),
  country text not null default '' check (char_length(country)<=80),
  language text not null default 'mn' check (language in ('mn','en')),
  interest text not null default 'all' check (interest in ('all','food','craft','life'))
);
create table public.nexus_trips (
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('favorite','plan')),
  trip_key text not null check (char_length(trip_key) between 1 and 100),
  payload jsonb not null default '{}'::jsonb check (jsonb_typeof(payload)='object' and octet_length(payload::text)<=4096),
  saved_at timestamptz not null default now(),
  primary key (user_id,kind,trip_key)
);
alter table public.nexus_profiles enable row level security;
alter table public.nexus_trips enable row level security;
revoke all on public.nexus_profiles, public.nexus_trips from public, anon, authenticated;
grant select, insert, update, delete on public.nexus_profiles, public.nexus_trips to authenticated;
create policy profile_select on public.nexus_profiles for select to authenticated using ((select auth.uid())=user_id);
create policy profile_insert on public.nexus_profiles for insert to authenticated with check ((select auth.uid())=user_id);
create policy profile_update on public.nexus_profiles for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy profile_delete on public.nexus_profiles for delete to authenticated using ((select auth.uid())=user_id);
create policy trip_select on public.nexus_trips for select to authenticated using ((select auth.uid())=user_id);
create policy trip_insert on public.nexus_trips for insert to authenticated with check ((select auth.uid())=user_id);
create policy trip_update on public.nexus_trips for update to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create policy trip_delete on public.nexus_trips for delete to authenticated using ((select auth.uid())=user_id);
commit;
