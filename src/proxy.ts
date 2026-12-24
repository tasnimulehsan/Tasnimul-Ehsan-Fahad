import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// payload-totp needs the pathname server-side to avoid redirect loops.
export function proxy(request: NextRequest) {
  const response = NextResponse.next()
  response.headers.append('x-pathname', request.nextUrl.pathname)
  return response
}

export const config = {
  matcher: ['/admin/:path*'],
}
