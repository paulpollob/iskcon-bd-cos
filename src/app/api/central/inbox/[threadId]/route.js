import { NextResponse } from "next/server";
import { getCentralSession, listMessages, resolveThread, sendMessage } from "@/lib/central/inbox";

const forbidden = () => NextResponse.json({ error: "forbidden" }, { status: 403 });

// GET /api/central/inbox/<threadId>  ->  { messages }
export async function GET(_request, { params }) {
  const { threadId } = await params;
  if (!(await getCentralSession())) return forbidden();

  try {
    if (!(await resolveThread(threadId))) {
      return NextResponse.json({ error: "unknown-thread" }, { status: 404 });
    }
    return NextResponse.json({ messages: await listMessages(threadId) });
  } catch (err) {
    console.error("inbox: load failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}

// POST /api/central/inbox/<threadId>  { text }  ->  sends a message
export async function POST(request, { params }) {
  const { threadId } = await params;
  const session = await getCentralSession();
  if (!session) return forbidden();

  let body = null;
  try {
    body = await request.json();
  } catch {
    // handled below: empty text is rejected
  }

  try {
    const result = await sendMessage(threadId, session, body?.text);
    if (result.error) {
      const status = result.error === "unknown-thread" ? 404 : 400;
      return NextResponse.json({ error: result.error }, { status });
    }
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (err) {
    console.error("inbox: send failed", err);
    return NextResponse.json({ error: "server-error" }, { status: 500 });
  }
}
