import { NextResponse } from "next/server";
import { getCentralSession } from "@/lib/central/guard";
import { listPending } from "@/lib/central/approvals";
import { listActivity } from "@/lib/central/activity";

// GET /api/central/approvals  ->  { pending, log }
export async function GET() {
  if (!(await getCentralSession())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    const [pending, log] = await Promise.all([listPending(), listActivity()]);
    return NextResponse.json({ pending, log });
  } catch (err) {
    console.error("approvals: list failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
