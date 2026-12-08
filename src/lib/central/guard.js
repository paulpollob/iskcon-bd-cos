// Checks that the request comes from a logged-in Central Admin. Server only.
import "server-only";
import { cookies } from "next/headers";
import { adminAuth } from "@/lib/firebase/admin";
import { SESSION_COOKIE } from "@/lib/auth/constants";

// Returns { uid, email, name } or null
export async function getCentralSession() {
  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!cookie) return null;
  try {
    const decoded = await adminAuth.verifySessionCookie(cookie, true);
    if (decoded.role !== "central") return null;
    return { uid: decoded.uid, email: decoded.email ?? "", name: decoded.name ?? "" };
  } catch {
    return null;
  }
}
