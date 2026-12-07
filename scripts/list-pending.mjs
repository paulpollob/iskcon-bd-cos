// Lists sign-up requests waiting for approval.
//
// Usage: node --env-file=.env.local scripts/list-pending.mjs

import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const snap = await getFirestore().collection("users").where("status", "==", "pending").get();

if (snap.empty) {
  console.log("No pending requests.");
} else {
  for (const doc of snap.docs) {
    const u = doc.data();
    const warn = u.requestedRole === "central" ? "  <-- CENTRAL ADMIN request: verify this person first" : "";
    console.log(`${u.fullName} | ${u.email} | ${u.mobile} | requested: ${u.requestedRole}${warn}`);
  }
  console.log(`\nApprove with: node --env-file=.env.local scripts/set-role.mjs <email> <role>`);
}
