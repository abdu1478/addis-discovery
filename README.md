# Addis Discovery

Event discovery for Addis Ababa: browse and search events, and save favorites to an account.
Built with Next.js, Tailwind CSS, Fastify, Supabase and Leaflet.

## How it fits together

- **Site** (`src/`, on Vercel): Next.js. It signs people in with Supabase and calls the API from the server.
- **API** (`backend/`, on Render): Fastify and TypeScript. It serves events, favorites and the admin actions.
- **Database** (Supabase Postgres): the API forwards each person's token, so row level security applies to every query.
  The API holds no secret key.

## Database setup

In the Supabase SQL editor, run:

1. `database/migration/0001_events_and_favorites.sql`: tables and access rules. Run it once.
2. `database/migration/0002_admin.sql`: the admin account rules. Run it once.
3. `database/seed.sql` (optional): seven demo events, labelled "Sample" on the site.

Then copy `.env.example` to `.env.local`, and `backend/.env.example` to `backend/.env`, and fill both in.

## Adding events

Sign up in the app and confirm your email, then make that account the admin in the SQL editor:

```sql
insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
```

"Admin" then appears in the account menu. New events are drafts, and show on the site once approved there.

## Getting Started

Run the API and the site in two terminals:

```bash
cd backend && npm install && npm run dev
npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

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
