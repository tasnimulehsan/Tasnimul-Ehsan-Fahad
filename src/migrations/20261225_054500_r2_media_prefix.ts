import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// @payloadcms/storage-s3 (Cloudflare R2): media.prefix field (alwaysInsertFields).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "prefix" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" DROP COLUMN IF EXISTS "prefix";
  `)
}
