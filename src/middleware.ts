import { NextRequest, NextResponse } from "next/server";
import { ACCESS_TOKEN } from "./constants/auth";
import { checkTokenExpired, decrypt } from "./utils/auth";

const PROTECTED_ROUTES = [
  "/profile",
  "/change-password",
  "/store",
  "/giftbox",
  "/market-place",
  "/update-account",
  "/deposit",
];

const PUBLIC_ROUTES = [
  "/authentication",
  "/login",
  "/register",
  "/forgot-password",
  "/wait-verify",
];

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const cookie = req.cookies.get(ACCESS_TOKEN)?.value;
  const token = await decrypt(cookie);
  const isTokenExpired = checkTokenExpired(token);

  const isProtectedRoute = PROTECTED_ROUTES.some((route) =>
    pathname.startsWith(route),
  );
  const isPublicRoute = PUBLIC_ROUTES.some((route) =>
    pathname.startsWith(route),
  );
  const isRedirectToLogin = isProtectedRoute && (!token?.id || isTokenExpired);
  console.log(
    "============================================> pathname ",
    pathname,
  );
  console.log(
    "============================================> isProtectedRoute ",
    isProtectedRoute,
  );
  console.log(
    "============================================> tokenInfo ",
    token?.id,
    isTokenExpired,
  );
  console.log(
    "============================================> isRedirect ",
    isRedirectToLogin,
  );
  const isRedirectToHome = isPublicRoute && token?.id;

  // No login
  if (isRedirectToLogin) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Redirect to /home if the user is authenticated
  if (isRedirectToHome) {
    return NextResponse.redirect(new URL(`/home`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/((?!api|_next|.*\\..*).*)"], // Apply to all pages except API & static files
};
