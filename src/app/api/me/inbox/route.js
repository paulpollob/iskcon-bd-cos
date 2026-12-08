import { NextResponse } from "next/server";
import { getApiSession } from "@/lib/auth/api-session";
import { listUserConversations } from "@/lib/user-inbox";

// GET /api/me/inbox  ->  { groups, direct }   (only what this user may open)
export async function GET() {
  const session = await getApiSession();
  if (!session) return NextResponse.json({ error: "forbidden" }, { status: 403 });

  try {
    return NextResponse.json(await listUserConversations(session));
  } catch (err) {
    console.error("me/inbox: list failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
