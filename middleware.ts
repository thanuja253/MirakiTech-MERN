import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['en-us', 'en-in', 'en-ca', 'en-ae'] as const

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isLocalePrefixed = locales.some((locale) => pathname.startsWith(`/${locale}`))

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/images')
  ) {
    return NextResponse.next()
  }

  if (!isLocalePrefixed && pathname === '/') {
    const url = request.nextUrl.clone()
    url.pathname = '/en-us'
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|.*\..*|api).*)'],
}
