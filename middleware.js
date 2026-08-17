import { NextResponse } from 'next/server';

export function middleware(request) {
  // Example: Protect routes or handle custom headers
  const response = NextResponse.next();
  response.headers.set('x-custom-header', 'contact-directory-app');
  return response;
}

export const config = {
  matcher: ['/contacts/:path*'],
};