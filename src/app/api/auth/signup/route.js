import { NextResponse } from "next/server";
import { z } from "zod";
import { FieldValue } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { ROLE_LABELS, SIGNUP_ROLE_VALUES } from "@/lib/auth/constants";
import { logActivity } from "@/lib/central/activity";

const schema = z.object({
  role: z.enum(SIGNUP_ROLE_VALUES),
  fullName: z.string().trim().min(2).max(100),
  mobile: z.string().trim().regex(/^(?:\+?88)?01[3-9]\d{8}$/),
  email: z.string().trim().toLowerCase().email().max(120),
  username: z.string().trim().toLowerCase().regex(/^[a-z0-9_.]{3,30}$/),
  password: z.string().min(8).max(100),
});

const fail = (error, status, field) => NextResponse.json({ error, field }, { status });

// Accept Bangla digits, spaces and dashes in the mobile number: "০১৭১২-৩৪৫ ৬৭৮" -> "01712345678"
function normalizeMobile(value) {
  if (typeof value !== "string") return value;
  return value
    .replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/[\s-]/g, "");
}

// POST /api/auth/signup
// Creates the account with NO role. A central admin approves it later.
export async function POST(request) {
  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled by validation below
  }

  if (body && typeof body === "object") body.mobile = normalizeMobile(body.mobile);

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    // Shows WHICH field failed in the terminal (values are not logged)
    console.warn(
      "signup: invalid input ->",
      parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`)
    );
    return fail("invalid-input", 400, String(parsed.error.issues[0]?.path?.[0] ?? ""));
  }

  const { role, fullName, mobile, email, username, password } = parsed.data;
  const phone = mobile.replace(/^\+?88/, ""); // store as 01XXXXXXXXX

  let user;
  try {
    user = await adminAuth.createUser({ email, password, displayName: fullName });
  } catch (err) {
    if (err.code === "auth/email-already-exists") return fail("email-taken", 409);
    if (err.code === "auth/invalid-password") return fail("invalid-input", 400, "password");
    console.error("signup: createUser failed", err);
    return fail("server-error", 500);
  }

  try {
    // No "role" claim yet, so the account cannot log in until it is approved
    await adminAuth.setCustomUserClaims(user.uid, { status: "pending" });

    const usernameRef = adminDb.collection("usernames").doc(username);
    const userRef = adminDb.collection("users").doc(user.uid);

    await adminDb.runTransaction(async (tx) => {
      if ((await tx.get(usernameRef)).exists) throw new Error("username-taken");
      tx.set(usernameRef, { uid: user.uid });
      tx.set(userRef, {
        fullName,
        mobile: phone,
        email,
        username,
        requestedRole: role,
        status: "pending",
        createdAt: FieldValue.serverTimestamp(),
      });
    });

    await logActivity({
      type: "signup",
      actorUid: user.uid,
      actorName: fullName,
      actorRole: role,
      detail: `${ROLE_LABELS[role]} হিসেবে সাইন আপের আবেদন`,
    });

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    await adminAuth.deleteUser(user.uid).catch(() => {}); // undo, so the email is not left half-registered
    if (err.message === "username-taken") return fail("username-taken", 409);
    console.error("signup: failed", err);
    return fail("server-error", 500);
  }
}
