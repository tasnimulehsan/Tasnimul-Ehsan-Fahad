import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

// payload-totp: users.totp_secret + totp_attempts brute-force counter table.
export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "totp_secret" varchar;
    CREATE TABLE IF NOT EXISTS "totp_attempts" (
      "id" varchar PRIMARY KEY NOT NULL,
      "attempts" numeric DEFAULT 0 NOT NULL,
      "lock_until" timestamp(3) with time zone
    );
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
    DROP TABLE IF EXISTS "totp_attempts";
    ALTER TABLE "users" DROP COLUMN IF EXISTS "totp_secret";
  `)
}
