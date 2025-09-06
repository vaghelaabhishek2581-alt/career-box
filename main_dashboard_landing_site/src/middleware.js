// // Supports both a single string value or an array of matchers
// import { NextResponse } from "next/server";

// export function middleware(request) {
//   const userToken = request.cookies.get("token")?.value;

//   if (!userToken) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }
// }

// export const config = {
//   matcher: ["/user/:path*"],
import { NextResponse } from "next/server";

export function middleware(request) {
  const url = request.nextUrl;
  const { pathname, searchParams } = url;
  const userToken = request.cookies.get("token")?.value;

  const isLoginRoute = pathname === "/login";
  const isForgotPin =
    isLoginRoute && searchParams.get("state") === "forgot-pin";
  const isProtectedUserArea = pathname.startsWith("/user/");

  // 1) If user has a token, keep them out of login/forgot-pin pages
  if (userToken && (isLoginRoute || isForgotPin)) {
    const redirectUrl = new URL("/user/explore", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // 2) If user lacks a token, block protected routes
  if (!userToken && isProtectedUserArea) {
    const redirectUrl = new URL("/login", request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Otherwise allow through
  return NextResponse.next();
}

export const config = {
  // Run on login pages (to bounce authenticated users) and on protected user area
  matcher: ["/login", "/user/:path*"],
};
