import { NextResponse } from "next/server";
import { getApiSession } from "@/lib/auth/api-session";
import { listMessages } from "@/lib/central/inbox";
import { allowedThread, sendUserMessage } from "@/lib/user-inbox";

const forbidden = () => NextResponse.json({ error: "forbidden" }, { status: 403 });

// GET /api/me/inbox/<threadId>  ->  { messages }
export async function GET(_request, { params }) {
  const { threadId } = await params;
  const session = await getApiSession();
  if (!session) return forbidden();

  if (!allowedThread(session, threadId)) {
    return NextResponse.json({ error: "unknown-thread" }, { status: 404 });
  }

  try {
    return NextResponse.json({ messages: await listMessages(threadId) });
  } catch (err) {
    console.error("me/inbox: load failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}

// POST /api/me/inbox/<threadId>  { text }  ->  reply to the Central Admin
export async function POST(request, { params }) {
  const { threadId } = await params;
  const session = await getApiSession();
  if (!session) return forbidden();

  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled below: empty text is rejected
  }

  try {
    const result = await sendUserMessage(session, threadId, body?.text);
    if (result.error) {
      const status =
        result.error === "forbidden-thread" ? 404 : result.error === "read-only" ? 403 : 400;
      return NextResponse.json({ error: result.error }, { status });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("me/inbox: send failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
