import config from '@payload-config'
import { getPayload } from 'payload'

let cached: ReturnType<typeof getPayload> | null = null

export function payloadClient() {
  if (!cached) cached = getPayload({ config })
  return cached
}

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'
