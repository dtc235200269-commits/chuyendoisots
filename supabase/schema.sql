create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique,
  role text not null default 'employee' check (role in ('admin', 'employee')),
  email_verified boolean not null default false,
  created_at timestamptz not null default now()
);

do $$
begin
  if not exists (
    select 1
    from information_schema.columns
    where table_schema = 'public'
      and table_name = 'profiles'
      and column_name = 'email_verified'
  ) then
    alter table public.profiles
      add column email_verified boolean not null default false;

    update public.profiles p
    set email_verified = (u.email_confirmed_at is not null)
    from auth.users u
    where p.id = u.id;
  end if;
end;
$$;

create table if not exists public.farm_data (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.farm_data enable row level security;

drop policy if exists "Users can read their own profile" on public.profiles;
create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (id = (select auth.uid()));

drop policy if exists "Users can manage their own farm data" on public.farm_data;
create policy "Users can manage their own farm data"
  on public.farm_data for all to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;
revoke all on public.farm_data from anon, authenticated;
grant select, insert, update on public.farm_data to authenticated;

create table if not exists public.registration_events (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.registration_events enable row level security;
revoke all on public.registration_events from anon, authenticated;

create or replace function public.handle_new_aquasense_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  requested_username text := lower(trim(new.raw_user_meta_data ->> 'username'));
begin
  if requested_username is null or requested_username !~ '^[a-z0-9._-]{3,30}$' then
    raise exception 'A valid AquaSense username is required';
  end if;

  insert into public.profiles (id, username, role, email_verified)
  values (new.id, requested_username, 'employee', false);

  insert into public.farm_data (user_id, payload)
  values (new.id, '{}'::jsonb);

  insert into public.registration_events (user_id)
  values (new.id);

  return new;
end;
$$;

drop trigger if exists on_aquasense_user_created on auth.users;
create trigger on_aquasense_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_aquasense_user();
