-- Checks the admin rules. Changes nothing: everything is rolled back.
-- Run with: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f database/test/rls/admin.sql
begin;

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');
insert into public.admins (user_id) values ('00000000-0000-0000-0000-00000000000a');
insert into public.events (id, slug, title, category, area, venue, starts_at) values
  ('00000000-0000-0000-0000-0000000000e2', 'rls-draft', 'Draft', 'music', 'Bole', 'Venue', now());

create function pg_temp.denied(statement text) returns boolean language plpgsql as $$
begin
  execute statement;
  return false;
exception when insufficient_privilege then
  return true;
end $$;

set local role anon;
do $$ begin
  assert pg_temp.denied('select * from public.admins'), 'visitors cannot see who is an admin';
  assert pg_temp.denied('update public.events set title = title'), 'visitors cannot change events';
end $$;

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000b","role":"authenticated"}';
do $$
declare changed integer;
begin
  assert (select count(*) from public.admins) = 0, 'accounts cannot see who is an admin';
  assert pg_temp.denied($q$insert into public.admins values ('00000000-0000-0000-0000-00000000000b')$q$), 'accounts cannot make themselves admin';
  assert (select count(*) from public.events where slug = 'rls-draft') = 0, 'accounts cannot see drafts';
  assert pg_temp.denied($q$insert into public.events (slug, title, category, area, venue, starts_at)
    values ('rls-new', 'New', 'music', 'Bole', 'Venue', now())$q$), 'accounts cannot add events';
  update public.events set status = 'published';
  get diagnostics changed = row_count;
  assert changed = 0, 'accounts cannot approve events';
end $$;

set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
do $$
declare changed integer;
begin
  assert (select count(*) from public.events where slug = 'rls-draft') = 1, 'admins see drafts';
  insert into public.events (slug, title, category, area, venue, starts_at)
    values ('rls-new', 'New', 'music', 'Bole', 'Venue', now());
  update public.events set status = 'published' where slug = 'rls-new';
  get diagnostics changed = row_count;
  assert changed = 1, 'admins can add and approve events';
  assert pg_temp.denied($q$insert into public.admins values ('00000000-0000-0000-0000-00000000000b')$q$), 'admins cannot add admins from the app';
end $$;

rollback;
