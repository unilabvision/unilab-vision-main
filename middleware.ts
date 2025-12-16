import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  const response = NextResponse.next()
  
  // Add pathname to headers for canonical URLs
  response.headers.set('x-pathname', pathname)
  
  // Block indexing of technical files
  const shouldNoIndex = 
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/_vercel/') ||
    pathname.startsWith('/api/') ||
    pathname.includes('/chunks/') ||
    pathname.endsWith('.js') ||
    pathname.endsWith('.css') ||
    pathname.endsWith('.map') ||
    pathname.endsWith('.json') ||
    pathname.includes('workbox') ||
    pathname.endsWith('sw.js')
  
  if (shouldNoIndex) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  
  return response
}

export const config = {
  matcher: [
    '/((?!favicon.ico|robots.txt|sitemap.xml).*)',
  ],
}