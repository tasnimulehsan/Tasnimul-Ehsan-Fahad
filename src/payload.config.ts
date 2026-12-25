import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'
import { payloadTotp } from 'payload-totp'
import { s3Storage } from '@payloadcms/storage-s3'

import {
  Users,
  Media,
  Projects,
  Posts,
  Experiments,
  Services,
  Testimonials,
  Skills,
  TimelineItems,
  ContactSubmissions,
} from './collections'
import { SiteSettings, Navigation, Homepage } from './globals'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

// Vercel Marketplace Neon injects DATABASE_URL / POSTGRES_URL; DATABASE_URI wins if set.
const databaseUri =
  process.env.DATABASE_URI || process.env.DATABASE_URL || process.env.POSTGRES_URL || ''
const usePostgres = databaseUri.startsWith('postgres')

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: '· TEFAHAD Admin', icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }] },
    components: {
      // Cloudflare Turnstile captcha on login / forgot-password (env-gated).
      beforeLogin: ['/components/admin/TurnstileLogin'],
      afterLogin: ['/components/admin/LoginFooter'],
      graphics: {
        Logo: '/components/admin/BrandLogo',
        Icon: '/components/admin/BrandIcon',
      },
      // Clearly visible Log out button: top-right actions + end of nav links
      // (the built-in logout icon is easy to miss, especially on mobile).
      actions: ['/components/admin/LogoutLink'],
      afterNavLinks: ['/components/admin/LogoutLink'],
    },
  },
  plugins: [
    // Cloudflare R2 media storage (S3-compatible). Active only when all R2_*
    // env vars are set in Vercel; otherwise uploads stay on local disk (dev).
    // alwaysInsertFields keeps the DB schema identical in every environment.
    s3Storage({
      enabled: Boolean(
        process.env.R2_BUCKET &&
          process.env.R2_ACCESS_KEY_ID &&
          process.env.R2_SECRET_ACCESS_KEY &&
          process.env.R2_ENDPOINT,
      ),
      alwaysInsertFields: true,
      collections: {
        media: {
          generateFileURL: ({ filename, prefix }) =>
            `${(process.env.R2_PUBLIC_URL || 'https://media.tefahad.com').replace(/\/$/, '')}/${prefix ? `${prefix}/` : ''}${filename}`,
        },
      },
      bucket: process.env.R2_BUCKET || 'tefahad-media',
      config: {
        endpoint: process.env.R2_ENDPOINT,
        region: 'auto',
        credentials: {
          accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
        },
      },
    }),
    // TOTP 2FA. forceSetup stays off so the owner enrolls voluntarily from
    // Account settings and can never be locked out before enrollment.
    // Must remain the last plugin (it wraps collection/global access).
    payloadTotp({
      collection: 'users',
      forceSetup: false,
      forceWhiteBackgroundOnQrCode: true,
      totp: { issuer: 'tefahad.com' },
    }),
  ],
  collections: [
    Users,
    Media,
    Projects,
    Posts,
    Experiments,
    Services,
    Testimonials,
    Skills,
    TimelineItems,
    ContactSubmissions,
  ],
  globals: [SiteSettings, Navigation, Homepage],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-only-secret-change-me',
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  // Production: Neon Postgres via DATABASE_URI. Local without credentials: SQLite file.
  db: usePostgres
    ? postgresAdapter({
        pool: { connectionString: databaseUri },
        // Run committed migrations automatically on init in production/preview
        // (Vercel + Neon). Only creates Payload's own tables; never drops others.
        prodMigrations: migrations,
      })
    : sqliteAdapter({ client: { url: process.env.SQLITE_URL || 'file:./tefahad.db' } }),
  sharp,
  cors: [
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    'https://tefahad.com',
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ...(process.env.VERCEL_BRANCH_URL ? [`https://${process.env.VERCEL_BRANCH_URL}`] : []),
  ],
  csrf: [
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    'https://tefahad.com',
    ...(process.env.VERCEL_URL ? [`https://${process.env.VERCEL_URL}`] : []),
    ...(process.env.VERCEL_BRANCH_URL ? [`https://${process.env.VERCEL_BRANCH_URL}`] : []),
  ],
})
