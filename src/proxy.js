import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import { ROLE_VALUES, SESSION_COOKIE } from "@/lib/auth/constants";

// Runs before a page is built.
//   /                -> the home of every logged-in user. No login cookie: go to /login
//   /login, /signup  -> a logged-in user has no reason to see them: go to /
export async function proxy(request) {
  const { pathname } = request.nextUrl;
  const cookie = request.cookies.get(SESSION_COOKIE)?.value;

  if (pathname === "/") {
    // Quick check only. The page (src/app/page.js) checks the cookie properly.
    if (!cookie) return NextResponse.redirect(new URL("/login", request.url));
    return NextResponse.next();
  }

  if (cookie) {
    try {
      const decoded = await adminAuth.verifySessionCookie(cookie, true);
      if (ROLE_VALUES.includes(decoded.role)) {
        return NextResponse.redirect(new URL("/", request.url));
      }
    } catch {
      // Expired or revoked cookie: delete it and show the login page
      const response = NextResponse.next();
      response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/login", "/signup"],
};
