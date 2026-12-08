// Approving or rejecting sign-up requests. Server only.
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminAuth, adminDb } from "@/lib/firebase/admin";
import { ROLE_LABELS, ROLE_VALUES } from "@/lib/auth/constants";
import { logActivity } from "./activity";

// Requests waiting for a decision, oldest first
export async function listPending() {
  const snap = await adminDb.collection("users").where("status", "==", "pending").get();
  return snap.docs
    .map((d) => {
      const u = d.data();
      return {
        uid: d.id,
        fullName: u.fullName ?? "",
        email: u.email ?? "",
        mobile: u.mobile ?? "",
        username: u.username ?? "",
        requestedRole: u.requestedRole ?? "",
        createdAt: u.createdAt?.toMillis?.() ?? 0,
      };
    })
    .sort((a, b) => a.createdAt - b.createdAt);
}

// action: "approve" (with a role) or "reject"
export async function reviewSignup({ uid, action, role, reviewer }) {
  if (!/^[A-Za-z0-9]{6,128}$/.test(uid)) return { error: "invalid-user" };
  if (action !== "approve" && action !== "reject") return { error: "invalid-action" };
  if (action === "approve" && !ROLE_VALUES.includes(role)) return { error: "invalid-role" };

  const ref = adminDb.collection("users").doc(uid);
  const snap = await ref.get();
  if (!snap.exists) return { error: "not-found" };

  const user = snap.data();
  if (user.status !== "pending") return { error: "already-reviewed" };

  const reviewerName = reviewer.name || reviewer.email;
  const review = { reviewedBy: reviewer.uid, reviewedAt: Timestamp.now() };

  if (action === "approve") {
    // The login claim is what actually gives access, so it is set first
    await adminAuth.setCustomUserClaims(uid, { role, status: "approved" });
    await ref.update({ status: "approved", role, ...review });
  } else {
    await adminAuth.setCustomUserClaims(uid, { status: "rejected" });
    await ref.update({ status: "rejected", ...review });
  }

  await logActivity({
    type: action,
    actorUid: reviewer.uid,
    actorName: reviewerName,
    actorRole: "central",
    targetUid: uid,
    targetName: user.fullName || user.email,
    detail:
      action === "approve"
        ? `${ROLE_LABELS[role]} হিসেবে অনুমোদন`
        : `${ROLE_LABELS[user.requestedRole] ?? "আবেদন"} প্রত্যাখ্যান`,
  });

  return { ok: true };
}
