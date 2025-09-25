-- Provider time off / vacation ranges
create table if not exists public.provider_time_off (
  id uuid primary key default gen_random_uuid(),
  provider_user_id uuid not null references public.users(id) on delete cascade,
  start_at timestamptz not null,
  end_at timestamptz not null,
  reason text,
  created_at timestamptz not null default now()
);

create index if not exists idx_provider_time_off_user_time
  on public.provider_time_off(provider_user_id, start_at, end_at);

alter table public.provider_time_off enable row level security;

-- RLS: providers can manage their own time off
create policy provider_time_off_insert_self on public.provider_time_off
  for insert to authenticated
  with check (auth.uid() = provider_user_id);

create policy provider_time_off_select_self on public.provider_time_off
  for select to authenticated
  using (auth.uid() = provider_user_id);

create policy provider_time_off_update_self on public.provider_time_off
  for update to authenticated
  using (auth.uid() = provider_user_id)
  with check (auth.uid() = provider_user_id);

create policy provider_time_off_delete_self on public.provider_time_off
  for delete to authenticated
  using (auth.uid() = provider_user_id);

-- service_role bypasses RLS by default

