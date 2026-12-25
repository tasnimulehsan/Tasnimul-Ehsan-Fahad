import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// @payloadcms/storage-s3 also adds media._objectKey (+ prefix, re-asserted).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "prefix" varchar;
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_object_key" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" DROP COLUMN IF EXISTS "_object_key";
  `)
}
