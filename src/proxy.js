import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import { ROLE_VALUES, SESSION_COOKIE } from "@/lib/auth/constants";

// Runs before a page is built.
//   /            -> logged-in user goes to his own dashboard, everyone else sees the public home
//   /dashboard/* -> no login cookie means back to the public home
export async function proxy(request) {
  const { pathname, searchParams } = request.nextUrl;
  const cookie = request.cookies.get(SESSION_COOKIE)?.value;

  // Private area: quick check here, full check inside the pages (src/lib/auth/session.js)
  if (pathname.startsWith("/dashboard")) {
    if (!cookie) return NextResponse.redirect(new URL("/", request.url));
    return NextResponse.next();
  }

  // Public home: "/?public=1" lets a logged-in user still look at it
  if (pathname === "/" && cookie && searchParams.get("public") !== "1") {
    try {
      const decoded = await adminAuth.verifySessionCookie(cookie, true);
      if (ROLE_VALUES.includes(decoded.role)) {
        return NextResponse.redirect(new URL(`/dashboard/${decoded.role}`, request.url));
      }
    } catch {
      // Expired or revoked cookie: delete it and show the public home page
      const response = NextResponse.next();
      response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
      return response;
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/dashboard/:path*"],
};
