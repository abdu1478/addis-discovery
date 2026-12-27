# Addis Discovery

Event discovery for Addis Ababa: browse and search events, and save favorites to an account.
Built with Next.js, Tailwind CSS, Supabase and Leaflet.

## Database setup

In the Supabase SQL editor, run:

1. `database/migration/0001_events_and_favorites.sql`: tables and access rules. Run it once.
2. `database/seed.sql` (optional): seven demo events, labelled "Sample" on the site.

Then copy `.env.example` to `.env.local` and fill in the project URL and publishable key.

To add an event, insert a row in the `events` table. It stays hidden until its `status` is `published`.
Changes can take a few minutes to appear on the site.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
