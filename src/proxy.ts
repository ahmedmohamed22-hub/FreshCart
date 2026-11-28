import { getToken } from 'next-auth/jwt';
import { NextRequest, NextResponse } from 'next/server';

export async function proxy(request: NextRequest) {
  const protectedRoutes = [
    '/cart',
    '/wishlist',
    '/checkout',
    '/allorders',
    '/profile',
    '/changepassword',
  ];
  const authRoutes = [
    '/login',
    '/register',
    '/forgetpassword',
    '/resetpassword',
  ];

  // get path name
  const myPath = request.nextUrl.pathname;

  // get token

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
    secureCookie: process.env.NODE_ENV === 'production',
  });

  const accToken = token?.routeToken;

  if (!accToken && protectedRoutes.some((path) => myPath.startsWith(path))) {
    return NextResponse.redirect(new URL('/login', request.nextUrl));
  }

  if (accToken && authRoutes.some((path) => myPath.startsWith(path))) {
    return NextResponse.redirect(new URL('/', request.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/cart/:path*',
    '/wishlist/:path*',
    '/checkout/:path*',
    '/allorders',
    '/profile',
    '/changepassword',
    '/login',
    '/register',
    '/forgetpassword',
    '/resetpassword/:path*',
  ],
};
