# TEFAHAD Portfolio

Personal portfolio for Tasnimul Ehsan Fahad — a single-page site focused on AI, technology, web experiments, and open source.

## Stack

- Next.js App Router
- React
- Tailwind CSS
- Framer Motion
- Vercel deployment

## Features

- Responsive single-page portfolio
- Animated hero and project sections
- Accessible mobile navigation with keyboard focus states
- Canonical metadata, Open Graph, Twitter metadata, robots, and sitemap
- Person and WebSite structured data
- Dynamically generated Open Graph image
- Reduced-motion support

## Local development

Requirements: Node.js 20.9+ and npm.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Production test

The repository treats a successful production build as its automated application test:

```bash
npm ci
npm run test
```

`npm run test` runs `next build`, so the same build path used for deployment is validated in CI.

## Production build

```bash
npm ci
npm run build
npm start
```

## Deployment

The site is deployed from the `main` branch to Vercel. The public portfolio can still render without a database, but the private admin dashboard requires the Supabase setup below.

## Portfolio admin setup

The private `/admin` area manages projects and articles. It uses Supabase Auth and PostgreSQL through Supabase's REST endpoints; no service-role key or additional runtime dependency is used. Cover images are added by URL for now.

1. Create a Supabase project and run `supabase/migrations/20261222000000_portfolio_content.sql` in its SQL Editor.
2. In Supabase Authentication, create your owner user and disable public sign-ups.
3. Copy that user's UUID from the Auth users page. In the SQL Editor, run `insert into public.portfolio_admins (user_id) values ('YOUR-AUTH-USER-UUID');`.
4. Create `.env.local` with `SUPABASE_URL` and `SUPABASE_ANON_KEY` from the Supabase project settings. Use the anon/publishable key; never put the service-role key in the app.
5. Restart the dev server and open `/admin/login`. Only user IDs explicitly inserted into `portfolio_admins` can use the dashboard or edit content.
6. Add the same two environment variables to the Vercel project to enable the deployed dashboard.

The admin supports draft/published projects and Markdown articles. Supabase row-level security keeps drafts private and restricts writes to the allowlisted admin. Keep `.env.local` out of version control.

## Project structure

```text
app/
  layout.js          # Metadata and JSON-LD
  page.js            # Page composition
  globals.css        # Global styles and accessibility preferences
  robots.js          # Robots metadata
  sitemap.js         # Sitemap metadata
  opengraph-image.js # Dynamic social preview
  icon.svg           # Site icon
  admin/             # Private owner dashboard and content editors
components/
  Navbar.jsx
  Hero.jsx
  About.jsx
  Projects.jsx
  Obsession.jsx
  Contact.jsx
  Footer.jsx
data/
  projects.js
lib/
  supabase/          # Server-side Supabase REST and session helpers
supabase/
  migrations/        # Portfolio content schema and RLS policies
```

## Dependency maintenance

Dependencies are kept on supported release lines and monitored with Dependabot. Security updates should be reviewed and tested through the pull-request build before merging.

## License

The portfolio content and design are personal work. Contact the owner before reusing personal branding, copy, or assets.
