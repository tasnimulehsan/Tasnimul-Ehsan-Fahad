import { timingSafeEqual } from 'crypto'
import { NextResponse } from 'next/server'
import config from '@payload-config'
import { getPayload } from 'payload'
import { runSeed } from '../../../../seed/run-seed'

// One-time demo-content seed endpoint. Guarded by SEED_SECRET; removed after use.
export const dynamic = 'force-dynamic'
export const maxDuration = 60

export async function POST(req: Request) {
  const expected = process.env.SEED_SECRET
  if (!expected) return NextResponse.json({ error: 'not found' }, { status: 404 })
  const provided = req.headers.get('x-seed-secret') || ''
  const a = Buffer.from(provided)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const payload = await getPayload({ config })
  const result = await runSeed(payload)
  return NextResponse.json({ ok: true, ...result })
}
