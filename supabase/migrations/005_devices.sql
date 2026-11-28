create table if not exists public.devices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  device_token text not null,
  platform text not null check (platform in ('ios', 'android', 'web')),
  device_name text,
  device_model text,
  os_version text,
  app_version text,
  is_active boolean not null default true,
  last_used_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, device_token)
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists devices_set_updated_at on public.devices;
create trigger devices_set_updated_at
before update on public.devices
for each row execute function public.set_updated_at();

alter table public.devices enable row level security;

create policy "devices_select_own" on public.devices
  for select using (user_id = auth.uid());

create policy "devices_insert_own" on public.devices
  for insert with check (user_id = auth.uid());

create policy "devices_update_own" on public.devices
  for update using (user_id = auth.uid());

create policy "devices_delete_own" on public.devices
  for delete using (user_id = auth.uid());

create index idx_devices_user on public.devices(user_id);
create index idx_devices_user_active on public.devices(user_id, is_active);
create index idx_devices_token on public.devices(device_token);