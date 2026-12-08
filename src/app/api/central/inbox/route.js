import { NextResponse } from "next/server";
import { getCentralSession, listConversations } from "@/lib/central/inbox";

// GET /api/central/inbox  ->  { groups, direct }
export async function GET() {
  if (!(await getCentralSession())) {
    return NextResponse.json({ error: "forbidden" }, { status: 403 });
  }

  try {
    return NextResponse.json(await listConversations());
  } catch (err) {
    console.error("inbox: list failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
