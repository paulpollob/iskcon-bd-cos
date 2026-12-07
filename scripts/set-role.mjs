// Approves a user (or changes a role). Creates the Firebase user first if it does not exist.
//
// Usage (from the project root):
//   node --env-file=.env.local scripts/set-role.mjs <email> <role> [password]
//
// Roles: central, temple, ministry, executive, ministry_rep, national_council,
//        division_secretary, temple_president, jps, child_protection
// The password is only needed when the user does not exist yet (min 8 characters).

import { cert, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";

const ROLES = [
  "central", "temple", "ministry", "executive", "ministry_rep",
  "national_council", "division_secretary", "temple_president", "jps", "child_protection",
];
const [email, role, password] = process.argv.slice(2);

if (!email || !ROLES.includes(role)) {
  console.error("Usage: node --env-file=.env.local scripts/set-role.mjs <email> <role> [password]");
  console.error("Roles: " + ROLES.join(", "));
  process.exit(1);
}

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const auth = getAuth();
const db = getFirestore();
let user;

try {
  user = await auth.getUserByEmail(email);
} catch (err) {
  if (err.code !== "auth/user-not-found") throw err;
  if (!password || password.length < 8) {
    console.error("This user does not exist yet. Add a password (8+ characters) as the third argument to create it.");
    process.exit(1);
  }
  user = await auth.createUser({ email, password, emailVerified: true });
  console.log(`Created user ${email}`);
}

await auth.setCustomUserClaims(user.uid, { role, status: "approved" });

// Keep the Firestore record in step (only if the user signed up through the site)
const ref = db.collection("users").doc(user.uid);
if ((await ref.get()).exists) {
  await ref.update({ status: "approved", role });
}

console.log(`Role "${role}" set for ${email}. They can log in now.`);
