-- RLS policy to allow anon SELECT on notification_analytics
-- Restrict anon to rows without a user_id (pre-login device events)

drop policy if exists "notification_analytics_select_anon" on public.notification_analytics;
create policy "notification_analytics_select_anon"
  on public.notification_analytics
  for select
  to anon
  using (user_id is null);

