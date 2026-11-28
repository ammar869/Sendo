create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  is_group boolean not null default false,
  name text,
  avatar_url text,
  created_by uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.conversation_participants (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  joined_at timestamptz not null default now(),
  left_at timestamptz,
  unique (conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  message_type text not null default 'text' check (message_type in ('text', 'image', 'file', 'system')),
  metadata jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists conversations_set_updated_at on public.conversations;
create trigger conversations_set_updated_at
before update on public.conversations
for each row execute function public.set_updated_at();

drop trigger if exists messages_set_updated_at on public.messages;
create trigger messages_set_updated_at
before update on public.messages
for each row execute function public.set_updated_at();

alter table public.conversations enable row level security;
alter table public.conversation_participants enable row level security;
alter table public.messages enable row level security;

create policy "conversations_select_participant" on public.conversations
  for select using (
    exists (
      select 1 from public.conversation_participants
      where conversation_id = id
      and user_id = auth.uid()
      and left_at is null
    )
  );

create policy "conversations_insert_own" on public.conversations
  for insert with check (created_by = auth.uid());

create policy "conversations_update_own" on public.conversations
  for update using (created_by = auth.uid());

create policy "participants_select_own" on public.conversation_participants
  for select using (
    user_id = auth.uid() or
    exists (
      select 1 from public.conversation_participants cp
      where cp.conversation_id = conversation_participants.conversation_id
      and cp.user_id = auth.uid()
      and cp.left_at is null
    )
  );

create policy "participants_insert_own" on public.conversation_participants
  for insert with check (
    exists (
      select 1 from public.conversation_participants
      where conversation_id = conversation_participants.conversation_id
      and user_id = auth.uid()
      and left_at is null
    )
  );

create policy "participants_update_own" on public.conversation_participants
  for update using (user_id = auth.uid());

create policy "messages_select_participant" on public.messages
  for select using (
    exists (
      select 1 from public.conversation_participants
      where conversation_id = messages.conversation_id
      and user_id = auth.uid()
      and left_at is null
    )
  );

create policy "messages_insert_participant" on public.messages
  for insert with check (
    sender_id = auth.uid() and
    exists (
      select 1 from public.conversation_participants
      where conversation_id = messages.conversation_id
      and user_id = auth.uid()
      and left_at is null
    )
  );

create policy "messages_update_own" on public.messages
  for update using (sender_id = auth.uid());

create index idx_conversation_participants_user on public.conversation_participants(user_id);
create index idx_conversation_participants_conv on public.conversation_participants(conversation_id);
create index idx_messages_conversation on public.messages(conversation_id);
create index idx_messages_sender on public.messages(sender_id);
create index idx_messages_created_at on public.messages(created_at desc);