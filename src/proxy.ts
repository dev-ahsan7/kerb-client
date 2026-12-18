import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getSessionCookie } from 'better-auth/cookies';
import { auth } from '@/lib/auth';
import { getRedirect, withRedirect } from '@/lib/redirect';
import { getRole, roleHome } from '@/lib/roles';

// Shows an error page, but the address in the browser stays the same
const showError = (request: NextRequest, href: string) =>
  NextResponse.rewrite(new URL(href, request.url));

export async function proxy(request: NextRequest) {
  const { pathname, search, searchParams } = request.nextUrl;
  const session = await auth.api.getSession({ headers: request.headers });
  const isAuthPage = pathname === '/login' || pathname === '/register';

  if (!session) {
    if (isAuthPage) return NextResponse.next();
    // There is still a cookie, so this user was logged in before
    if (getSessionCookie(request, { cookiePrefix: 'kerb' })) {
      return showError(request, withRedirect('/unauthorized', pathname + search));
    }
    // Not logged in: go to Login, then come back to this page
    return NextResponse.redirect(new URL(withRedirect('/login', pathname + search), request.url));
  }

  // Logged in users don't need Login or Register
  const role = getRole(session.user.role);
  if (isAuthPage) {
    const next = getRedirect(searchParams.get('redirect')) ?? roleHome[role];
    return NextResponse.redirect(new URL(next, request.url));
  }

  // Each dashboard belongs to one role
  let allowed = 'customer';
  if (pathname.startsWith('/admin')) allowed = 'admin';
  if (pathname.startsWith('/operator')) allowed = 'operator';
  if (role !== allowed || session.user.isActive === false) {
    return showError(request, `/access-denied?only=${allowed}`);
  }
}

export const config = {
  matcher: ['/login', '/register', '/dashboard/:path*', '/operator/:path*', '/admin/:path*'],
};
