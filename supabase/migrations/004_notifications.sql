create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('message', 'mention', 'like', 'follow', 'system', 'friend_request')),
  title text not null,
  body text,
  data jsonb,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.notification_preferences (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  push_enabled boolean not null default true,
  email_enabled boolean not null default false,
  message_notifications boolean not null default true,
  mention_notifications boolean not null default true,
  like_notifications boolean not null default true,
  follow_notifications boolean not null default true,
  system_notifications boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists notification_preferences_set_updated_at on public.notification_preferences;
create trigger notification_preferences_set_updated_at
before update on public.notification_preferences
for each row execute function public.set_updated_at();

alter table public.notifications enable row level security;
alter table public.notification_preferences enable row level security;

create policy "notifications_select_own" on public.notifications
  for select using (user_id = auth.uid());

create policy "notifications_update_own" on public.notifications
  for update using (user_id = auth.uid());

create policy "notifications_delete_own" on public.notifications
  for delete using (user_id = auth.uid());

create policy "preferences_select_own" on public.notification_preferences
  for select using (user_id = auth.uid());

create policy "preferences_insert_own" on public.notification_preferences
  for insert with check (user_id = auth.uid());

create policy "preferences_update_own" on public.notification_preferences
  for update using (user_id = auth.uid());

create index idx_notifications_user on public.notifications(user_id);
create index idx_notifications_user_read on public.notifications(user_id, read_at);
create index idx_notifications_created_at on public.notifications(created_at desc);