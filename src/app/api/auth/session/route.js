import { NextResponse } from "next/server";
import { adminAuth } from "@/lib/firebase/admin";
import { ROLE_VALUES, SESSION_COOKIE, SESSION_MAX_AGE_MS } from "@/lib/auth/constants";
import { logActivity } from "@/lib/central/activity";

// POST /api/auth/session  { idToken }  ->  sets the session cookie
export async function POST(request) {
  let idToken;
  try {
    ({ idToken } = await request.json());
  } catch {
    // fall through to the check below
  }
  if (!idToken) {
    return NextResponse.json({ error: "missing-token" }, { status: 400 });
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken, true);

    // Only accept tokens from a sign-in that happened in the last 5 minutes
    if (Date.now() / 1000 - decoded.auth_time > 5 * 60) {
      return NextResponse.json({ error: "recent-signin-required" }, { status: 401 });
    }

    // The role is a custom claim set by an admin (see scripts/set-role.mjs)
    if (!ROLE_VALUES.includes(decoded.role)) {
      const error =
        decoded.status === "pending"
          ? "pending-approval"
          : decoded.status === "rejected"
            ? "rejected"
            : "no-role";
      return NextResponse.json({ error }, { status: 403 });
    }

    const sessionCookie = await adminAuth.createSessionCookie(idToken, {
      expiresIn: SESSION_MAX_AGE_MS,
    });

    await logActivity({
      type: "login",
      actorUid: decoded.uid,
      actorName: decoded.name || decoded.email || "",
      actorRole: decoded.role,
      detail: "সিস্টেমে লগইন",
    });

    const response = NextResponse.json({ role: decoded.role });
    response.cookies.set(SESSION_COOKIE, sessionCookie, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: SESSION_MAX_AGE_MS / 1000,
    });
    return response;
  } catch (err) {
    if (err?.code === "firebase-admin/missing-config") {
      console.error("auth/session: Firebase Admin configuration is missing", err.message);
      return NextResponse.json({ error: "server-configuration-error" }, { status: 500 });
    }
    return NextResponse.json({ error: "invalid-token" }, { status: 401 });
  }
}

// DELETE /api/auth/session  ->  logs out
export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set(SESSION_COOKIE, "", { path: "/", maxAge: 0 });
  return response;
}
