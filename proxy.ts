import { updateSession } from "@insforge/sdk/ssr/middleware";
import { NextRequest, NextResponse } from "next/server";

const authRoutes = ["/login"];
const protectedRoutePrefixes = ["/dashboard", "/profile", "/find-jobs"];

function isProtectedRoute(pathname: string) {
  return protectedRoutePrefixes.some(
    (routePrefix) =>
      pathname === routePrefix || pathname.startsWith(`${routePrefix}/`),
  );
}

function isAuthRoute(pathname: string) {
  return authRoutes.some(
    (routePrefix) =>
      pathname === routePrefix || pathname.startsWith(`${routePrefix}/`),
  );
}

export async function proxy(request: NextRequest) {
  const response = NextResponse.next({ request });
  const session = await updateSession({
    requestCookies: request.cookies,
    responseCookies: response.cookies,
  });

  const pathname = request.nextUrl.pathname;
  const isAuthenticated = Boolean(session.accessToken);

  if (isProtectedRoute(pathname) && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (isAuthRoute(pathname) && isAuthenticated) {
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
