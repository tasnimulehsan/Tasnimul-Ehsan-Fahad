import { APIError } from 'payload'

/**
 * Cloudflare Turnstile verification for admin auth operations.
 * Enforced only when BOTH keys are configured, so the owner can never be
 * locked out before keys exist. Once configured, fails closed.
 */
export const turnstileConfigured = () =>
  Boolean(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY && process.env.TURNSTILE_SECRET_KEY)

export async function verifyTurnstileToken(token: unknown, remoteIp?: string | null) {
  if (!turnstileConfigured()) return
  if (typeof token !== 'string' || !token) {
    throw new APIError('Captcha verification required. Please complete the captcha and try again.', 400)
  }
  let result: { success?: boolean }
  try {
    const body = new URLSearchParams({
      secret: process.env.TURNSTILE_SECRET_KEY as string,
      response: token,
    })
    if (remoteIp) body.set('remoteip', remoteIp)
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body,
    })
    result = (await res.json()) as { success?: boolean }
  } catch {
    throw new APIError('Captcha verification failed. Please try again.', 400)
  }
  if (!result.success) {
    throw new APIError('Captcha verification failed. Please complete the captcha and try again.', 400)
  }
}

/** Payload beforeOperation hook: captcha-check login + forgot-password. */
export const turnstileBeforeOperation = async (args: {
  args: Record<string, unknown>
  operation: string
}) => {
  if (args.operation === 'login' || args.operation === 'forgotPassword') {
    const data = (args.args?.data ?? {}) as Record<string, unknown>
    const req = args.args?.req as { headers?: Headers } | undefined
    const ip =
      req?.headers?.get?.('x-forwarded-for')?.split(',')[0]?.trim() ||
      req?.headers?.get?.('cf-connecting-ip') ||
      null
    await verifyTurnstileToken(data.turnstileToken, ip)
    delete data.turnstileToken
  }
  return args.args
}
