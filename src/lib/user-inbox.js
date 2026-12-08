// Messaging for a normal user (Executive Committee and the other roles). Server only.
// Uses the same Firestore data as the Central Admin inbox:
//   threads/{threadId}  and  threads/{threadId}/messages/{id}
//
// A user can open only:
//   - the notice group(s) for his role   (read only)
//   - his own chat with the Central Admin (dm-<his uid>)  (can reply)
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { GROUPS, MAX_MESSAGE_LENGTH, dmThreadId } from "@/lib/central/inbox-config";

const threads = () => adminDb.collection("threads");

export const CENTRAL_TITLE = "সেন্ট্রাল অ্যাডমিন";

// Returns { type, title, canSend } if this user may open the thread, otherwise null
export function allowedThread(session, threadId) {
  const group = GROUPS.find((g) => g.id === threadId && g.roles.includes(session.role));
  if (group) return { type: "group", title: group.title, canSend: false };

  if (threadId === dmThreadId(session.uid)) {
    return { type: "dm", title: CENTRAL_TITLE, canSend: true };
  }
  return null;
}

export async function listUserConversations(session) {
  const groups = GROUPS.filter((g) => g.roles.includes(session.role));
  const dmId = dmThreadId(session.uid);

  const snaps = await adminDb.getAll(...groups.map((g) => threads().doc(g.id)), threads().doc(dmId));
  const meta = new Map(snaps.map((s) => [s.id, s.exists ? s.data() : null]));

  const last = (id) => {
    const m = meta.get(id);
    return {
      lastText: m?.lastText ?? "",
      lastAt: m?.lastAt?.toMillis?.() ?? 0,
      lastSender: m?.lastSenderName ?? "",
    };
  };

  return {
    groups: groups.map((g) => ({ id: g.id, title: g.title, ...last(g.id) })),
    direct: [{ id: dmId, title: CENTRAL_TITLE, ...last(dmId) }],
  };
}

export async function sendUserMessage(session, threadId, rawText) {
  const target = allowedThread(session, threadId);
  if (!target) return { error: "forbidden-thread" };
  if (!target.canSend) return { error: "read-only" };

  const text = String(rawText ?? "").trim();
  if (!text || text.length > MAX_MESSAGE_LENGTH) return { error: "invalid-text" };

  const now = Timestamp.now();
  const senderName = session.name || session.email;
  const ref = threads().doc(threadId);

  const batch = adminDb.batch();
  batch.set(ref.collection("messages").doc(), {
    text,
    senderUid: session.uid,
    senderName,
    senderRole: session.role,
    createdAt: now,
  });
  batch.set(
    ref,
    {
      type: "dm",
      title: senderName,
      uid: session.uid,
      lastText: text.slice(0, 120),
      lastAt: now,
      lastSenderName: senderName,
    },
    { merge: true }
  );
  await batch.commit();

  return { ok: true };
}
