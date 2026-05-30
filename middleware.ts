import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import NextAuth from 'next-auth';
import { authConfig } from '@/lib/auth.config';

const { auth } = NextAuth(authConfig);

export default auth(async function middleware(request: NextRequest & { auth: any }) {
  const session = request.auth;
  const { pathname } = request.nextUrl;

  const isAuth = !!session?.user;
  const userRole = session?.user?.role || 'patient';

  // Dynamic Route categorization parameters
  const isPatientRoute = 
    pathname.startsWith('/dashboard') || 
    pathname.startsWith('/my-appointments') || 
    pathname.startsWith('/medical-records') || 
    pathname.startsWith('/profile');

  const isAdminRoute = pathname.startsWith('/admin');
  
  const isGuestRoute = 
    pathname.startsWith('/login') || 
    pathname.startsWith('/register') || 
    pathname.startsWith('/forgot-password') ||
    pathname.startsWith('/reset-password');

  // Case 1: Unauthorized access to patient dashboards
  if (isPatientRoute && !isAuth) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Case 2: Unauthorized access to administrative modules
  if (isAdminRoute) {
    if (!isAuth) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('callbackUrl', pathname);
      return NextResponse.redirect(loginUrl);
    }
    if (userRole !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  // Case 3: Logged-in user visiting guest auth modules (Login / Register)
  if (isGuestRoute && isAuth) {
    if (userRole === 'admin') {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  return NextResponse.next();
});

// Map targeted endpoints for quick middleware triggers
export const config = {
  matcher: [
    '/dashboard/:path*',
    '/my-appointments/:path*',
    '/medical-records/:path*',
    '/profile/:path*',
    '/admin/:path*',
    '/login',
    '/register',
    '/forgot-password',
    '/reset-password',
  ],
};
