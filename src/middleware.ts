import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifySessionCookie } from '@/lib/session';

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Only protect /admin routes
  if (pathname.startsWith('/admin')) {
    // Exclude the login API and login page
    if (pathname.startsWith('/admin/login') || pathname.startsWith('/api/auth')) {
      return NextResponse.next();
    }

    const token = request.cookies.get('admin_token')?.value;

    console.log("Middleware checking token:", token ? "Exists" : "Missing");

    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    const payload = await verifySessionCookie(token);

    console.log("Middleware verified payload:", payload);

    if (!payload) {
      // Invalid token
      const response = NextResponse.redirect(new URL('/admin/login', request.url));
      response.cookies.delete('admin_token');
      return response;
    }

    // Token is valid, allow access
    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin/:path*'],
};
