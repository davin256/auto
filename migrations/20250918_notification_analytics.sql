-- Notification analytics table and RLS policies
-- Roles: anon (insert-only), authenticated (insert/select own), service_role (bypass RLS)

-- Enable required extension for UUIDs (Supabase usually has this)
create extension if not exists pgcrypto;

create table if not exists public.notification_analytics (
  id uuid primary key default gen_random_uuid(),
  notification_id text,
  user_id uuid null,
  event text not null check (event in ('sent','delivered','received','clicked','dismissed','opened')),
  category text null,
  data jsonb null,
  timestamp timestamptz not null default timezone('utc', now()),
  created_at timestamptz not null default timezone('utc', now())
);

-- Helpful indexes
create index if not exists idx_notification_analytics_user_event_ts
  on public.notification_analytics (user_id, timestamp desc);
create index if not exists idx_notification_analytics_event
  on public.notification_analytics (event);
create index if not exists idx_notification_analytics_category
  on public.notification_analytics (category);

-- RLS
alter table public.notification_analytics enable row level security;

-- Insert: allow from anon and authenticated (for device-side event logging)
drop policy if exists "notification_analytics_insert_anon" on public.notification_analytics;
create policy "notification_analytics_insert_anon"
  on public.notification_analytics
  for insert
  to anon
  with check (true);

drop policy if exists "notification_analytics_insert_auth" on public.notification_analytics;
create policy "notification_analytics_insert_auth"
  on public.notification_analytics
  for insert
  to authenticated
  with check (true);

-- Select: only authenticated users can read rows where user_id = auth.uid()
drop policy if exists "notification_analytics_select_own" on public.notification_analytics;
create policy "notification_analytics_select_own"
  on public.notification_analytics
  for select
  to authenticated
  using (user_id = auth.uid());

-- Note: service_role bypasses RLS automatically and has full access.
-- If you also want anon SELECT (not recommended), add a policy similar to the above for role anon.

