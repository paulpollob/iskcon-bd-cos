// Adds (or removes) a few SAMPLE temples so the dashboard cards show numbers.
//
//   node --env-file=.env.local scripts/seed-sample.mjs          add samples
//   node --env-file=.env.local scripts/seed-sample.mjs remove   delete them again

import { cert, initializeApp } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

initializeApp({
  credential: cert({
    projectId: process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
  }),
});

const db = getFirestore();
const temples = db.collection("temples");

if (process.argv[2] === "remove") {
  const snap = await temples.where("isSample", "==", true).get();
  const batch = db.batch();
  snap.docs.forEach((d) => batch.delete(d.ref));
  await batch.commit();
  console.log(`Removed ${snap.size} sample temples.`);
} else {
  const samples = [
    { name: "নমুনা মন্দির ১", category: "পূর্ণাঙ্গ মন্দির", division: "ঢাকা", district: "ঢাকা", residents: 45, dailyDevotees: 180, annualBudget: 70 },
    { name: "নমুনা মন্দির ২", category: "পূর্ণাঙ্গ মন্দির", division: "চট্টগ্রাম", district: "চট্টগ্রাম", residents: 32, dailyDevotees: 120, annualBudget: 55 },
    { name: "নমুনা মন্দির ৩", category: "মাঝারি মন্দির", division: "সিলেট", district: "সিলেট", residents: 18, dailyDevotees: 55, annualBudget: 30 },
    { name: "নমুনা প্রচার কেন্দ্র", category: "প্রচার কেন্দ্র", division: "খুলনা", district: "যশোর", residents: 10, dailyDevotees: 40, annualBudget: 12 },
    { name: "নমুনা নামহট্ট", category: "নামহট্ট মন্দির", division: "রাজশাহী", district: "রাজশাহী", residents: 5, dailyDevotees: 25, annualBudget: 6 },
  ];
  const batch = db.batch();
  samples.forEach((s) => batch.set(temples.doc(), { ...s, isSample: true, createdAt: FieldValue.serverTimestamp() }));
  await batch.commit();
  console.log(`Added ${samples.length} sample temples.`);
}
