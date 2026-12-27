-- Events that people browse, and the events each account has saved.

create table public.events (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(trim(title)) > 0),
  description text,
  -- Matches CategorySlug in src/features/events/types/category.ts.
  category text not null check (category in (
    'music', 'art-culture', 'food-coffee', 'business-tech', 'sports-wellness',
    'family', 'festivals-markets', 'nightlife', 'community-learning'
  )),
  area text not null,
  venue text not null,
  address text,
  lat double precision check (lat between -90 and 90),
  lng double precision check (lng between -180 and 180),
  starts_at timestamptz not null,
  ends_at timestamptz,
  price_etb integer not null default 0 check (price_etb >= 0), -- 0 means free
  image_src text,
  image_alt text,
  image_width integer check (image_width > 0),
  image_height integer check (image_height > 0),
  status text not null default 'draft' check (status in ('draft', 'published')),
  is_sample boolean not null default false, -- demo listings: labelled in the UI and hidden from search engines
  created_at timestamptz not null default now(),
  constraint events_end_after_start check (ends_at is null or ends_at >= starts_at),
  constraint events_lat_lng_together check ((lat is null) = (lng is null)),
  constraint events_image_complete check (num_nulls(image_src, image_alt, image_width, image_height) in (0, 4))
);

create index events_published_starts_at_idx on public.events (starts_at) where status = 'published';

create table public.favorites (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  event_id uuid not null references public.events (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, event_id)
);

create index favorites_event_id_idx on public.favorites (event_id);

alter table public.events enable row level security;
alter table public.favorites enable row level security;

-- Start from no access, then allow only what the app needs.
revoke all on public.events, public.favorites from anon, authenticated;
grant select on public.events to anon, authenticated;
grant select, insert, delete on public.favorites to authenticated;

-- Events are added from the Supabase dashboard for now, so there is no policy that lets app users write them.
create policy "Anyone can read published events"
  on public.events for select to anon, authenticated
  using (status = 'published');

create policy "People read their own favorites"
  on public.favorites for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "People save their own favorites"
  on public.favorites for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "People remove their own favorites"
  on public.favorites for delete to authenticated
  using ((select auth.uid()) = user_id);
