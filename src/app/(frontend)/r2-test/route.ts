import { timingSafeEqual } from 'crypto'
import { NextResponse } from 'next/server'
import { payloadClient } from '@/lib/payload'

// TEMPORARY guarded R2 upload test endpoint. Removed immediately after the
// end-to-end verification; requires R2_TEST_SECRET header, fails closed.
export const dynamic = 'force-dynamic'

function authorized(req: Request): boolean {
  const secret = process.env.R2_TEST_SECRET || ''
  const given = req.headers.get('x-r2-test-secret') || ''
  if (!secret || given.length !== secret.length) return false
  return timingSafeEqual(Buffer.from(given), Buffer.from(secret))
}

const PNG_1X1 =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8Xw8AAwMCAO+ip1sAAAAASUVORK5CYII='

export async function POST(req: Request) {
  if (!authorized(req)) return NextResponse.json({ error: 'not found' }, { status: 404 })
  const body = (await req.json().catch(() => ({}))) as { action?: string; id?: number | string }
  const payload = await payloadClient()

  if (body.action === 'delete' && body.id != null) {
    await payload.delete({ collection: 'media', id: body.id, overrideAccess: true })
    return NextResponse.json({ deleted: body.id })
  }

  const data = Buffer.from(PNG_1X1, 'base64')
  const name = `r2-test-${Date.now()}.png`
  const doc = await payload.create({
    collection: 'media',
    overrideAccess: true,
    data: { alt: 'Temporary R2 upload test (safe to delete)' },
    file: { data, mimetype: 'image/png', name, size: data.length },
  })
  return NextResponse.json({
    id: doc.id,
    filename: doc.filename,
    url: doc.url,
    r2Enabled: Boolean(
      process.env.R2_BUCKET &&
        process.env.R2_ACCESS_KEY_ID &&
        process.env.R2_SECRET_ACCESS_KEY &&
        process.env.R2_ENDPOINT,
    ),
  })
}
