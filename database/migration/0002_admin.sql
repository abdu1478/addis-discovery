-- Lets chosen accounts add events and approve them. Run after 0001.
--
-- Make yourself the admin: sign up in the app, confirm your email, then run this once:
--   insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';

create table public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.admins enable row level security;

-- Nobody can make themselves an admin from the app: accounts can only check their own row.
revoke all on public.admins from anon, authenticated;
grant select on public.admins to authenticated;

create policy "People see whether they are an admin"
  on public.admins for select to authenticated
  using ((select auth.uid()) = user_id);

grant insert, update on public.events to authenticated;

create policy "Admins read every event"
  on public.events for select to authenticated
  using ((select auth.uid()) in (select user_id from public.admins));

create policy "Admins add events"
  on public.events for insert to authenticated
  with check ((select auth.uid()) in (select user_id from public.admins));

create policy "Admins change events"
  on public.events for update to authenticated
  using ((select auth.uid()) in (select user_id from public.admins))
  with check ((select auth.uid()) in (select user_id from public.admins));
