// For API routes: returns { uid, email, name, role } for any logged-in user, or null. Server only.
import "server-only";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";
import { ROLE_VALUES, SESSION_COOKIE } from "./constants";

export async function getApiSession() {
  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!cookie) return null;
  try {
    const decoded = await adminAuth.verifySessionCookie(cookie, true);
    if (!ROLE_VALUES.includes(decoded.role)) return null;
    return { uid: decoded.uid, email: decoded.email ?? "", name: decoded.name ?? "", role: decoded.role };
  } catch {
    return null;
  }
}
