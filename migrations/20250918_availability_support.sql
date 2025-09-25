-- Ensure provider_profiles has business_hours for availability
alter table if exists public.provider_profiles
  add column if not exists business_hours jsonb default '{}'::jsonb;

-- Helpful index for slot/availability queries
create index if not exists idx_bookings_provider_date
  on public.bookings(provider_id, booking_date);

-- Sanity: ensure time_off ranges are valid
alter table if exists public.provider_time_off
  add constraint if not exists provider_time_off_valid range_check
  check (start_at < end_at);

