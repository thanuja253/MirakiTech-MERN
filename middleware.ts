import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

const locales = ['en-in', 'en-us', 'en-gb', 'en-ae'] as const

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isLocalePrefixed = locales.some((locale) => pathname.startsWith(`/${locale}`))

  // Allow Next.js internals
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/images')
  ) {
    return NextResponse.next()
  }

  // If already locale-prefixed, rewrite internally to the underlying path
  if (isLocalePrefixed) {
    const url = request.nextUrl.clone()
    const stripped = pathname.replace(/^\/(en-in|en-us|en-gb|en-ae)(?=\/|$)/, '') || '/'
    url.pathname = stripped
    return NextResponse.rewrite(url)
  }

  // If no locale prefix, redirect to default locale while preserving the path
  const url = request.nextUrl.clone()
  url.pathname = `/en-in${pathname === '/' ? '' : pathname}`
  return NextResponse.redirect(url)

  // Not reached
  // return NextResponse.next()
}

export const config = {
  matcher: ['/((?!_next|.*\..*|api).*)'],
}
