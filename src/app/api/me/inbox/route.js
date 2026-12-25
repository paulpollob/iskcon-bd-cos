// import { NextResponse } from "next/server";
// import { getApiSession } from "@/lib/auth/api-session";
// import { listUserConversations } from "@/lib/user-inbox";

// // GET /api/me/inbox  ->  { groups, direct }   (only what this user may open)
// export async function GET() {
//   const session = await getApiSession();
//   if (!session) return NextResponse.json({ error: "forbidden" }, { status: 403 });

//   try {
//     return NextResponse.json(await listUserConversations(session));
//   } catch (err) {
//     console.error("me/inbox: list failed", err);
//     return NextResponse.json({ error: "server-error" }, { status: 500 });
//   }
// }

import { NextResponse } from "next/server";
import { getApiSession } from "@/lib/auth/api-session";
import { PROFILE_TYPES } from "@/lib/profile/fields";
import { validateProfile } from "@/lib/profile/validate";
import { saveProfile } from "@/lib/profile/profile";

// PUT /api/me/profile  ->  saves the logged-in person's own profile.
// The kind of profile comes from his role, never from what the browser sends.
export async function PUT(request) {
  const session = await getApiSession();
  if (!session) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  const type = session.role;
  if (!Object.hasOwn(PROFILE_TYPES, type)) {
    return NextResponse.json({ error: "no-profile" }, { status: 403 });
  }

  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled below: empty required fields are rejected
  }

  const result = validateProfile(type, body);
  if (result.error) {
    return NextResponse.json({ error: "invalid-input", field: result.error }, { status: 400 });
  }

  try {
    await saveProfile(session.uid, type, result.data);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("profile: save failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
