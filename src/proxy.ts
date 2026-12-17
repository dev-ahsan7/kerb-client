import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { auth } from '@/lib/auth';
import { getRedirect, withRedirect } from '@/lib/redirect';
import { getRole, roleHome } from '@/lib/roles';

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const session = await auth.api.getSession({ headers: request.headers });
  const isAuthPage = pathname === '/login' || pathname === '/register';

  // Not logged in: go to Login, then come back to this page
  if (!session) {
    if (isAuthPage) return NextResponse.next();
    return NextResponse.redirect(new URL(withRedirect('/login', pathname + search), request.url));
  }

  // Logged in users don't need Login or Register
  const role = getRole(session.user.role);
  if (isAuthPage) {
    const next = getRedirect(searchParams.get('redirect')) ?? roleHome[role];
    return NextResponse.redirect(new URL(next, request.url));
  }

  // Each dashboard belongs to one role, everyone else goes back to their own
  let allowed = 'customer';
  if (pathname.startsWith('/admin')) allowed = 'admin';
  if (pathname.startsWith('/operator')) allowed = 'operator';
  if (role !== allowed) {
    return NextResponse.redirect(new URL(roleHome[role], request.url));
  }
}

export const config = {
  matcher: ['/login', '/register', '/dashboard/:path*', '/operator/:path*', '/admin/:path*'],
};
