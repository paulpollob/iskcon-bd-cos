import { NextResponse } from "next/server";
import { getCentralSession } from "@/lib/central/guard";
import { reviewSignup } from "@/lib/central/approvals";

// POST /api/central/approvals/<uid>  { action: "approve" | "reject", role }
export async function POST(request, { params }) {
  const { uid } = await params;
  const reviewer = await getCentralSession();
  if (!reviewer) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled below: an empty action is rejected
  }

  try {
    const result = await reviewSignup({ uid, action: body?.action, role: body?.role, reviewer });
    if (result.error) {
      const status = result.error === "not-found" ? 404 : result.error === "already-reviewed" ? 409 : 400;
      return NextResponse.json({ error: result.error }, { status });
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("approvals: review failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
