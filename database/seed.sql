-- Demo events, dated from today. Run it again to move their dates forward: saved favorites are kept.
-- Locations are approximate neighborhood points, not real venues.
insert into public.events
  (slug, title, category, area, venue, lat, lng, starts_at, price_etb,
   image_src, image_alt, image_width, image_height, status, is_sample)
select
  slug, title, category, area, venue, lat, lng,
  ((now() at time zone 'Africa/Addis_Ababa')::date + days_ahead + local_time) at time zone 'Africa/Addis_Ababa',
  price_etb, image_src, image_alt, 800, 500, 'published', true
from (values
  ('sunset-jazz-on-the-terrace', 'Sunset jazz on the terrace', 'music', 'Bole', 'Rooftop terrace', 8.995, 38.789, 3, time '19:30', 350, '/images/events/jazz.svg', 'Illustration of a vinyl record under stage lights with golden music notes'),
  ('addis-coffee-culture-weekend', 'Addis coffee culture weekend', 'food-coffee', 'Kazanchis', 'Community courtyard', 9.017, 38.772, 6, time '10:00', 0, '/images/events/coffee.svg', 'Illustration of a steaming coffee cup surrounded by roasted coffee beans'),
  ('contemporary-art-walk', 'Contemporary art walk', 'art-culture', 'Piassa', 'Gallery district', 9.035, 38.752, 10, time '16:00', 0, '/images/events/art.svg', 'Illustration of three framed abstract artworks in bright colors'),
  ('entoto-sunrise-community-run', 'Entoto sunrise community run', 'sports-wellness', 'Entoto', 'Entoto trailhead', 9.084, 38.763, 15, time '06:00', 0, '/images/events/run.svg', 'Illustration of a winding trail through green hills and eucalyptus trees at sunrise'),
  ('startup-meetup-build-in-public', 'Startup meetup: build in public', 'business-tech', 'Sarbet', 'Co-working space', 8.996, 38.735, 21, time '18:00', 0, '/images/events/meetup.svg', 'Illustration of overlapping chat bubbles for a community meetup'),
  ('weekend-craft-and-food-market', 'Weekend craft and food market', 'festivals-markets', 'Megenagna', 'Open-air market', 9.02, 38.801, 28, time '11:00', 50, '/images/events/market.svg', 'Illustration of a striped market stall with colorful bunting flags'),
  ('late-night-dj-set', 'Late-night DJ set', 'nightlife', 'Kazanchis', 'City lounge', 9.017, 38.772, 35, time '22:00', 400, '/images/events/night.svg', 'Illustration of a mirrored disco ball with beams of light')
) as sample (slug, title, category, area, venue, lat, lng, days_ahead, local_time, price_etb, image_src, image_alt)
on conflict (slug) do update set starts_at = excluded.starts_at where events.is_sample;
