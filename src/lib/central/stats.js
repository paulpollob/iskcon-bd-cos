// Numbers for the Central Admin dashboard cards. Server only.
//
// Firestore collections used (they may be empty at first):
//   temples        { name, category, division, district, residents, dailyDevotees, annualBudget (in lakh) }
//   ministries, governingBody, specialServices   (one document per item)
//   users          (sign-up requests; status "pending" = waiting for approval)
import "server-only";
import { adminDb } from "@/lib/firebase/admin";
import { CATEGORIES } from "@/lib/data";

async function count(query) {
  return (await query.count().get()).data().count;
}

// A failed lookup must not break the whole dashboard: log it and show zeros
async function safe(fn, fallback) {
  try {
    return await fn();
  } catch (err) {
    console.error("central stats:", err.message);
    return fallback;
  }
}

const num = (v) => (typeof v === "number" && Number.isFinite(v) ? v : 0);

export async function getCentralStats() {
  const [temples, ministries, governing, special, pending] = await Promise.all([
    // One read of the few fields we need. Adding them up here (instead of a Firestore
    // "sum" query) means no extra index has to be created in the Firebase console.
    safe(
      async () =>
        (
          await adminDb
            .collection("temples")
            .select("category", "residents", "dailyDevotees", "annualBudget")
            .get()
        ).docs.map((d) => d.data()),
      []
    ),
    safe(() => count(adminDb.collection("ministries")), 0),
    safe(() => count(adminDb.collection("governingBody")), 0),
    safe(() => count(adminDb.collection("specialServices")), 0),
    safe(() => count(adminDb.collection("users").where("status", "==", "pending")), 0),
  ]);

  return {
    temples: {
      count: temples.length,
      residents: temples.reduce((sum, t) => sum + num(t.residents), 0),
      devotees: temples.reduce((sum, t) => sum + num(t.dailyDevotees), 0),
      budget: temples.reduce((sum, t) => sum + num(t.annualBudget), 0),
    },
    categories: CATEGORIES.map((name) => ({
      name,
      count: temples.filter((t) => t.category === name).length,
    })),
    ministries,
    governing,
    special,
    pending,
  };
}
