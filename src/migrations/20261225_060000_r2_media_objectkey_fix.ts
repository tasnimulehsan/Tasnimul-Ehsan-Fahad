import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// Correct column name for media._objectKey is "_objectkey" (verified from schema).
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" ADD COLUMN IF NOT EXISTS "_objectkey" varchar;
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "media" DROP COLUMN IF EXISTS "_objectkey";
  `)
}
