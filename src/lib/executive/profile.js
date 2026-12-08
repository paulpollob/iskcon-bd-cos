// Profile of the logged-in person. Server only.
//   profiles/{uid}  { name, designation, mobile, photoUrl, description, members, budget, updatedAt }
// Anything not filled in yet falls back to the sign-up details in users/{uid}.
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";

export async function getProfile(session) {
  const [profileSnap, userSnap] = await Promise.all([
    adminDb.collection("profiles").doc(session.uid).get(),
    adminDb.collection("users").doc(session.uid).get(),
  ]);
  const user = userSnap.exists ? userSnap.data() : {};
  const p = profileSnap.exists ? profileSnap.data() : {};

  return {
    username: user.username || session.email.split("@")[0],
    name: p.name ?? (user.fullName || session.name || ""),
    designation: p.designation ?? "",
    mobile: p.mobile ?? user.mobile ?? "",
    photoUrl: p.photoUrl ?? "",
    description: p.description ?? "",
    members: p.members ?? null,
    budget: p.budget ?? null,
  };
}

export async function saveProfile(uid, data) {
  await adminDb
    .collection("profiles")
    .doc(uid)
    .set({ ...data, updatedAt: Timestamp.now() }, { merge: true });
}
