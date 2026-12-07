// Server-side session helpers. Use these in layouts, pages and Server Actions.
import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { adminAuth } from "@/lib/firebase/admin";
import { ROLE_VALUES, SESSION_COOKIE } from "./constants";

// Returns { uid, email, name, role } or null. Cached per request.
export const getSession = cache(async () => {
  // Request-time from here on: verifying a session cookie reads the clock (Date.now)
  await connection();

  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!cookie) return null;

  try {
    // true = also check that the session has not been revoked
    const decoded = await adminAuth.verifySessionCookie(cookie, true);
    if (!ROLE_VALUES.includes(decoded.role)) return null;
    return { uid: decoded.uid, email: decoded.email ?? "", name: decoded.name ?? "", role: decoded.role };
  } catch {
    return null;
  }
});

export async function requireSession() {
  const session = await getSession();
  if (!session) redirect("/");
  return session;
}

// Use at the top of any page or Server Action that only one role may use.
export async function requireRole(role) {
  const session = await requireSession();
  if (session.role !== role) redirect(`/dashboard/${session.role}`);
  return session;
}
