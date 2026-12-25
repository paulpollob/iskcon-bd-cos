// Profile of the logged-in person. Server only.
//   profiles/{uid}  { type, ...every field in lib/profile/fields.js, updatedAt }
// Fields not filled in yet start from the sign-up details in users/{uid}.
import "server-only";
import { Timestamp } from "firebase-admin/firestore";
import { adminDb } from "@/lib/firebase/admin";
import { PROFILE_TYPES, allFields } from "./fields";

export async function getProfile(session, type) {
  const [profileSnap, userSnap] = await Promise.all([
    adminDb.collection("profiles").doc(session.uid).get(),
    adminDb.collection("users").doc(session.uid).get(),
  ]);
  const user = userSnap.exists ? userSnap.data() : {};
  const saved = profileSnap.exists ? profileSnap.data() : {};

  const signUp = {
    fullName: user.fullName || session.name || "",
    mobile: user.mobile || "",
    email: user.email || session.email || "",
  };

  const values = {};
  for (const f of allFields(PROFILE_TYPES[type])) {
    values[f.key] = f.type === "fixed" ? f.value : (saved[f.key] ?? signUp[f.key] ?? "");
  }
  return { ...values, username: user.username || session.email.split("@")[0] };
}

export async function saveProfile(uid, type, data) {
  await adminDb
    .collection("profiles")
    .doc(uid)
    .set({ ...data, type, updatedAt: Timestamp.now() }, { merge: true });
}
