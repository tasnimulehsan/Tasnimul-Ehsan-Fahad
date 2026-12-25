# tefahad.com — Portfolio Platform

Next.js 16 (App Router, TypeScript) + Payload CMS 3 in one app. The public site and the
WordPress-like admin (`/admin`) ship together; content is edited in the admin, never in code.

## Run locally

```bash
npm install
cp .env.example .env.local   # set PAYLOAD_SECRET to a long random string
npm run seed                 # demo content (skips if projects already exist)
npm run dev                  # http://localhost:3000  ·  admin at /admin
```

First visit to `/admin` asks you to **create the first admin user** (email + password).
That account is yours — there is no default password. After that, log in normally;
add more users under Admin → Users.

## Database switch

- `DATABASE_URI` unset → local **SQLite** file `./tefahad.db` (zero setup, great for dev).
- `DATABASE_URI=postgresql://…` → **Postgres** via `@payloadcms/db-postgres`
  (production target: Neon free tier). The switch is in `src/payload.config.ts`.
- For production, run Payload migrations against Neon before first deploy
  (`npx payload migrate:create` then `npx payload migrate`), then `npm run seed`
  once against production if you want the demo content there.

## Environment variables

See `.env.example`. Summary:

| Variable | Purpose |
| --- | --- |
| `PAYLOAD_SECRET` | Signs admin auth tokens. Long random string, keep secret. |
| `DATABASE_URI` | Neon Postgres connection string (production). Unset = SQLite. |
| `NEXT_PUBLIC_SITE_URL` | Canonical URL for SEO/sitemap, e.g. `https://tefahad.com`. |
| `R2_BUCKET`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_ENDPOINT`, `R2_PUBLIC_URL` | Wired via `@payloadcms/storage-s3`: when all R2_* (except public URL, defaults to https://media.tefahad.com) are set, Media uploads go to Cloudflare R2 bucket `tefahad-media`, served at media.tefahad.com. Endpoint: `https://<account-id>.r2.cloudflarestorage.com`. Without them, uploads stay on local disk (dev only). Create the S3 token in Cloudflare dashboard → R2 → Manage R2 API Tokens (Object Read & Write, bucket tefahad-media); Access Key ID + Secret go into Vercel env (sensitive), never into code/chat. |
| `RESEND_API_KEY`, `CONTACT_NOTIFY_EMAIL` | Wired: new contact submissions email CONTACT_NOTIFY_EMAIL (default tasnimul.ef@gmail.com) from hello@tefahad.com via Resend, reply-to the sender, fail-soft. Set RESEND_API_KEY (sending-only, domain-restricted) in Vercel. |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile anti-spam for the contact form. Not wired yet. |

## What's inside

- Collections: Users, Media, Projects, Posts (EN/BN), Experiments, Services,
  Testimonials, Skills, Timeline Items, Contact Submissions (inbox).
- Globals: Site Settings, Navigation, Homepage (hero + section toggles).
- Drafts/versions on Projects and Posts; SEO title/description fields; Lexical rich text.
- Pages: `/`, `/work`, `/work/[slug]`, `/blog`, `/blog/[slug]`, `/about`,
  `/services`, `/contact`, plus `sitemap.xml` and `robots.txt`.
- Dark animated multicolor-gradient design, system theme default with toggle.

## Verify

```bash
npm run typecheck
npm run build
npm run start   # then open /, /admin, /blog
```

## Deploy to Vercel (next steps, owner approval required)

1. Create a free **Neon** project; copy its Postgres connection string.
2. Push this app to the GitHub repo (`tasnimulehsan/Tasnimul-Ehsan-Fahad`) on a branch.
3. Import the repo in **Vercel**; set env vars: `PAYLOAD_SECRET`, `DATABASE_URI`
   (Neon), `NEXT_PUBLIC_SITE_URL=https://tefahad.com`.
4. Run migrations + seed against Neon, create the admin user at `/admin`.
5. Wire R2 media storage, Resend email and Turnstile (env vars above).
6. Preview on the Vercel URL first. Only point `tefahad.com` (Cloudflare DNS)
   at the new deployment after owner approval — the live site stays untouched until then.

## Admin security

- **Login lockout:** 5 failed attempts locks the account for 15 minutes (also applies to wrong TOTP codes).
- **Captcha:** Cloudflare Turnstile on admin login (shown under the Password field), enforced when `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY` are set in Vercel. Widget `tefahad-admin-login` lives in the owner's Cloudflare account (Turnstile section); rotate the secret there and update Vercel env if ever exposed.
- **2FA (TOTP):** enroll per user at Admin → Account → "Authenticator app" → Setup, scan QR with an authenticator app, confirm the 6-digit code. Save the manual-entry secret in a password manager as recovery. After enrollment every login requires a code. Lost authenticator + secret: clear `totp_secret` for the user in the Neon database (or ask Muse), then re-enroll.
- **Registration:** closed — only an existing admin can create users.
- Sessions: 2 hours, httpOnly, Secure + SameSite=Lax cookies in production.

- **Forgot password: disabled.** The login page has no "Forgot password?" link and the
  forgot-password / reset-password API operations return 404. If the admin password is
  lost, recovery is only via direct database/admin intervention (e.g. reset the user's
  password hash in Neon, or ask Muse) — keep the password in a password manager.
- **Branding:** admin login shows the TEFAHAD wordmark (no Payload logo) with a
  protected-area footer notice.
