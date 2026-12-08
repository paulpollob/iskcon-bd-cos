import { NextResponse } from "next/server";
import { z } from "zod";
import { getApiSession } from "@/lib/auth/api-session";
import { saveProfile } from "@/lib/executive/profile";

const schema = z.object({
  name: z.string().trim().min(2).max(100),
  designation: z.string().trim().max(100),
  mobile: z.string().trim().regex(/^(?:\+?88)?01[3-9]\d{8}$/),
  photoUrl: z
    .string()
    .trim()
    .max(500)
    .refine((v) => v === "" || /^https:\/\//i.test(v)),
  description: z.string().trim().max(500),
  members: z.number().int().min(0).max(100000).nullable(),
  budget: z.number().min(0).max(10000000).nullable(),
});

// Accept Bangla digits, spaces and dashes in the mobile number
function normalizeMobile(value) {
  if (typeof value !== "string") return value;
  return value
    .replace(/[০-৯]/g, (d) => "০১২৩৪৫৬৭৮৯".indexOf(d))
    .replace(/[\s-]/g, "");
}

// PUT /api/me/profile  ->  saves the logged-in person's own profile
export async function PUT(request) {
  const session = await getApiSession();
  if (!session) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled by validation below
  }
  if (body && typeof body === "object") body.mobile = normalizeMobile(body.mobile);

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "invalid-input", field: String(parsed.error.issues[0]?.path?.[0] ?? "") },
      { status: 400 }
    );
  }

  try {
    await saveProfile(session.uid, { ...parsed.data, mobile: parsed.data.mobile.replace(/^\+?88/, "") });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("profile: save failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
