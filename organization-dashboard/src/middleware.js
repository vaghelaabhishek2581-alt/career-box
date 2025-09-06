// // Supports both a single string value or an array of matchers
// import { NextResponse } from "next/server";

// export function middleware(request) {
//   const userToken = request.cookies.get("token")?.value;

//   if (!userToken) {
//     return NextResponse.redirect(new URL("/login", request.url));
//   }
// }

// export const config = {
//   matcher: ["/"],
// };
// middleware.ts
import { NextResponse } from "next/server";
export function middleware(request) {
  const token = request.cookies.get("token")?.value;

  if (!token) {
    // Redirect to login if not authenticated
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // If token exists, allow request to proceed
  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
      Protect all routes except:
      - login
      - static files
      - public APIs if any
    */
    "/((?!login|_next/static|_next/image|favicon.ico).*)",
  ],
};
