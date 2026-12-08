// The audit trail. Server only.
//   activityLog/{id}  { type, actorUid, actorName, actorRole, targetUid, targetName, detail, createdAt }
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";

// Never throws: a failed log entry must not break login, sign-up or approval
export async function logActivity({
  type,
  actorUid = "",
  actorName = "",
  actorRole = "",
  targetUid = "",
  targetName = "",
  detail = "",
}) {
  try {
    await adminDb.collection("activityLog").add({
      type,
      actorUid,
      actorName,
      actorRole,
      targetUid,
      targetName,
      detail,
      createdAt: Timestamp.now(),
    });
  } catch (err) {
    console.error("activity log failed:", err.message);
  }
}

// Newest 200 entries
export async function listActivity() {
  const snap = await adminDb.collection("activityLog").orderBy("createdAt", "desc").limit(200).get();
  return snap.docs.map((d) => {
    const e = d.data();
    return {
      id: d.id,
      type: e.type,
      actorName: e.actorName,
      actorRole: e.actorRole,
      targetName: e.targetName,
      detail: e.detail,
      createdAt: e.createdAt.toMillis(),
    };
  });
}
