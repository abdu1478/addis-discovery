# Addis Discovery

Event discovery for Addis Ababa: browse and search events, and save favorites to an account.
Built with Next.js, Tailwind CSS, GSAP, Fastify, Supabase and Leaflet.

## How it fits together

- **Site** (`src/`, on Vercel): Next.js. It signs people in with Supabase and calls the API from the server.
- **API** (`backend/`, on Render): Fastify and TypeScript. It serves events, favorites and the admin actions.
- **Database** (Supabase Postgres): the API forwards each person's token, so row level security applies to every query.
  Only the Telegram bot uses a secret key.

## Database setup

In the Supabase SQL editor, run:

1. `database/migration/0001_events_and_favorites.sql`: tables and access rules. Run it once.
2. `database/migration/0002_admin.sql`: the admin account rules. Run it once.
3. `database/migration/0003_telegram.sql`: lets the Telegram bot add events. Run it once.
4. `database/seed.sql` (optional): seven demo events, labelled "Sample" on the site.

Then copy `.env.example` to `.env.local`, and `backend/.env.example` to `backend/.env`, and fill both in.

## Sign-in setup

In Supabase, under Authentication > URL Configuration:

- **Site URL**: the site's main address, for example `https://addis-discovery.vercel.app`.
- **Redirect URLs**: `https://addis-discovery.vercel.app/callback**` and `http://localhost:3000/callback**`.

If these are missing, Supabase sends people to the Site URL's home page after Google or an email link.
Supabase's built-in email only reaches members of the Supabase organization, a few an hour. Set up custom SMTP
before other people sign up by email. Google sign-in does not need it.

## Adding events

Sign up in the app and confirm your email, then make that account the admin in the SQL editor:

```sql
insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
```

"Admin" then appears in the account menu. New events are drafts, and show on the site once approved there.

## Telegram bot

Send or forward an event to the bot, and it saves a draft with an Approve button. It reads the title, date, time, area,
venue, price and category with plain rules, and asks for what it cannot find. Reply to its message to correct an event,
or reply with a location to put it on the map. It obeys one Telegram account and ignores everyone else.

1. Create a bot with [@BotFather](https://t.me/BotFather) and set `TELEGRAM_BOT_TOKEN` on Render. The API connects
   itself to the bot when it starts.
2. Send the bot any message. It answers with your Telegram id: set it as `TELEGRAM_ADMIN_ID`.
3. Set `SUPABASE_SECRET_KEY` to a secret key from Supabase, under Project Settings > API Keys. It skips row level
   security, so keep it on Render only.

It does not import pictures, and it reads dates in the Gregorian calendar. A time without AM or PM is asked about,
because it could be on the Ethiopian clock.

## Getting Started

Run the API and the site in two terminals:

```bash
cd backend && npm install && npm run dev
npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Scroll scenes

The home page is an evening in Addis: the sky darkens, posters slide past, and a minibus drives its route as you scroll.
The scenes use GSAP and start in `src/lib/scenes.ts`, which loads GSAP only after the page is ready. It is never loaded
for people who ask for reduced motion, who save data, or who are on a 2G connection. They get the same page, standing still.

## Safeguards

- **Request limits** (`backend/src/app.ts`): 600 a minute from one address, and 120 a minute for one signed-in person.
- **Under load**: the API shares one database query between visitors for 15 seconds, and answers 503 at once when overloaded.
- **Slow or missing API**: public pages wait 5 seconds, then show demo events.
- **Browser rules** (`next.config.ts`): a content security policy, no framing, and no camera, microphone or location access.
  A new outside image host, script or font must be added there.

## Deploy the API on Render

Create a web service from this repository with these settings:

| Setting | Value |
| --- | --- |
| Root directory | `backend` |
| Build command | `npm ci --include=dev && npm run build` |
| Start command | `npm start` |
| Health check path | `/health` |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |

The bot's three settings are optional: see [Telegram bot](#telegram-bot).

Free services sleep after 15 minutes without visits and take about a minute to wake. The site shows demo events meanwhile.

## Deploy on Vercel

1. Import the repository at [vercel.com/new](https://vercel.com/new). The Next.js defaults are correct.
   On the Hobby plan, a private repository only deploys commits written by the Vercel account's owner, so make
   the repository public first if others have committed.
2. Add these environment variables before the first deploy:

   | Name | Value |
   | --- | --- |
   | `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
   | `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key |
   | `API_URL` | Address of the API on Render |

   They are built into the site, so redeploy after changing them. `NEXT_PUBLIC_SITE_URL` is optional: without it,
   links use the project's production domain on Vercel.
3. In Supabase, under Authentication > URL Configuration, set the Site URL to `https://<your-domain>` and add
   `https://<your-domain>/callback**` to the redirect URLs. Email confirmation, password reset and Google sign-in
   return there.

The build does not need the API. If the API or Supabase cannot be reached, the site shows the demo events from
`src/features/events/data/sample-events.ts`, labelled "Sample", and sign-in fails.
Free Supabase projects pause after about a week of low activity.
