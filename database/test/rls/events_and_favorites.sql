-- Checks the access rules. Changes nothing: everything is rolled back.
-- Run with: psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f database/test/rls/events_and_favorites.sql
begin;

insert into auth.users (id) values
  ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b');
insert into public.events (id, slug, title, category, area, venue, starts_at, status) values
  ('00000000-0000-0000-0000-0000000000e1', 'rls-published', 'Published', 'music', 'Bole', 'Venue', now(), 'published'),
  ('00000000-0000-0000-0000-0000000000e2', 'rls-draft', 'Draft', 'music', 'Bole', 'Venue', now(), 'draft');
insert into public.favorites (user_id, event_id) values
  ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000e1');

create function pg_temp.denied(statement text) returns boolean language plpgsql as $$
begin
  execute statement;
  return false;
exception when insufficient_privilege then
  return true;
end $$;

set local role anon;
do $$ begin
  assert (select count(*) from public.events where slug like 'rls-%') = 1, 'visitors see published events only';
  assert pg_temp.denied('select * from public.favorites'), 'visitors cannot read favorites';
  assert pg_temp.denied('delete from public.events'), 'visitors cannot change events';
end $$;

set local role authenticated;
set local request.jwt.claims = '{"sub":"00000000-0000-0000-0000-00000000000a","role":"authenticated"}';
do $$
declare removed integer;
begin
  assert (select count(*) from public.events where slug like 'rls-%') = 1, 'accounts see published events only';
  if not pg_temp.denied($q$update public.events set title = 'x'$q$) then
    -- After 0002 accounts hold the update grant, and the policy leaves them no rows to change.
    assert (select count(*) from public.events where title = 'x') = 0, 'accounts cannot change events';
  end if;
  assert (select count(*) from public.favorites) = 0, 'accounts cannot read other people''s favorites';
  assert pg_temp.denied($q$insert into public.favorites values
    ('00000000-0000-0000-0000-00000000000b', '00000000-0000-0000-0000-0000000000e2')$q$), 'accounts cannot save for someone else';
  delete from public.favorites;
  get diagnostics removed = row_count;
  assert removed = 0, 'accounts cannot remove other people''s favorites';
  insert into public.favorites (event_id) values ('00000000-0000-0000-0000-0000000000e1');
  assert (select count(*) from public.favorites) = 1, 'accounts can save and read their own';
  delete from public.favorites;
  get diagnostics removed = row_count;
  assert removed = 1, 'accounts can remove their own';
end $$;

rollback;
