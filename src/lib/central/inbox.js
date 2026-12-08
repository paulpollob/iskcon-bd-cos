// Messaging data for the Central Admin. Server only.
//
// Firestore layout:
//   threads/{threadId}                  { type, title, lastText, lastAt, lastSenderName }
//   threads/{threadId}/messages/{id}    { text, senderUid, senderName, senderRole, createdAt }
// Thread ids: group-temples | group-ministries | group-governing | dm-<user uid>
import "server-only";
import { cookies } from "next/headers";
import { Timestamp } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { SESSION_COOKIE } from "@/lib/auth/constants";
import { GROUPS, MAX_MESSAGE_LENGTH, dmThreadId } from "./inbox-config";

const threads = () => adminDb.collection("threads");

// Used by the API routes: returns the Central Admin or null
export async function getCentralSession() {
  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!cookie) return null;
  try {
    const decoded = await adminAuth.verifySessionCookie(cookie, true);
    if (decoded.role !== "central") return null;
    return { uid: decoded.uid, email: decoded.email ?? "", name: decoded.name ?? "" };
  } catch {
    return null;
  }
}

// Is this a real conversation? Returns { type, title, uid? } or null
export async function resolveThread(threadId) {
  const group = GROUPS.find((g) => g.id === threadId);
  if (group) return { type: "group", title: group.title };

  const match = /^dm-([A-Za-z0-9]{6,128})$/.exec(threadId);
  if (!match) return null;

  const snap = await adminDb.collection("users").doc(match[1]).get();
  if (!snap.exists || snap.data().status !== "approved") return null;
  const user = snap.data();
  return { type: "dm", title: user.fullName || user.email, uid: match[1] };
}

export async function listConversations() {
  const usersSnap = await adminDb.collection("users").where("status", "==", "approved").limit(300).get();
  const users = usersSnap.docs
    .map((d) => ({ uid: d.id, ...d.data() }))
    .filter((u) => u.role && u.role !== "central");

  const refs = [
    ...GROUPS.map((g) => threads().doc(g.id)),
    ...users.map((u) => threads().doc(dmThreadId(u.uid))),
  ];
  const snaps = await adminDb.getAll(...refs);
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
    groups: GROUPS.map((g) => ({ id: g.id, title: g.title, roles: g.roles, ...last(g.id) })),
    direct: users
      .map((u) => ({
        id: dmThreadId(u.uid),
        title: u.fullName || u.email,
        role: u.role,
        ...last(dmThreadId(u.uid)),
      }))
      .sort((a, b) => b.lastAt - a.lastAt || a.title.localeCompare(b.title, "bn")),
  };
}

// Newest 100 messages, oldest first
export async function listMessages(threadId) {
  const snap = await threads()
    .doc(threadId)
    .collection("messages")
    .orderBy("createdAt", "desc")
    .limit(100)
    .get();

  return snap.docs.reverse().map((d) => {
    const m = d.data();
    return {
      id: d.id,
      text: m.text,
      senderName: m.senderName,
      senderRole: m.senderRole,
      createdAt: m.createdAt.toMillis(),
    };
  });
}

export async function sendMessage(threadId, session, rawText) {
  const text = String(rawText ?? "").trim();
  if (!text || text.length > MAX_MESSAGE_LENGTH) return { error: "invalid-text" };

  const thread = await resolveThread(threadId);
  if (!thread) return { error: "unknown-thread" };

  const now = Timestamp.now();
  const senderName = session.name || session.email;
  const ref = threads().doc(threadId);

  const batch = adminDb.batch();
  batch.set(ref.collection("messages").doc(), {
    text,
    senderUid: session.uid,
    senderName,
    senderRole: "central",
    createdAt: now,
  });
  batch.set(
    ref,
    {
      type: thread.type,
      title: thread.title,
      ...(thread.uid ? { uid: thread.uid } : {}),
      lastText: text.slice(0, 120),
      lastAt: now,
      lastSenderName: senderName,
    },
    { merge: true }
  );
  await batch.commit();

  return { ok: true };
}
