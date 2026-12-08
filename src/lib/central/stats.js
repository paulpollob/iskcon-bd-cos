// Numbers for the Central Admin dashboard cards. Server only.
//
// Firestore collections used (they may be empty at first):
//   temples        { name, category, division, district, residents, dailyDevotees, annualBudget (in lakh) }
//   ministries, governingBody, specialServices   (one document per item)
//   users          (sign-up requests; status "pending" = waiting for approval)
import "server-only";
import { AggregateField } from "firebase-admin/firestore";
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

export async function getCentralStats() {
  const temples = adminDb.collection("temples");

  const [totals, categories, ministries, governing, special, pending] = await Promise.all([
    safe(
      async () =>
        (
          await temples
            .aggregate({
              count: AggregateField.count(),
              residents: AggregateField.sum("residents"),
              devotees: AggregateField.sum("dailyDevotees"),
              budget: AggregateField.sum("annualBudget"),
            })
            .get()
        ).data(),
      { count: 0, residents: 0, devotees: 0, budget: 0 }
    ),
    safe(
      () =>
        Promise.all(
          CATEGORIES.map(async (name) => ({
            name,
            count: await count(temples.where("category", "==", name)),
          }))
        ),
      CATEGORIES.map((name) => ({ name, count: 0 }))
    ),
    safe(() => count(adminDb.collection("ministries")), 0),
    safe(() => count(adminDb.collection("governingBody")), 0),
    safe(() => count(adminDb.collection("specialServices")), 0),
    safe(() => count(adminDb.collection("users").where("status", "==", "pending")), 0),
  ]);

  return {
    temples: {
      count: totals.count ?? 0,
      residents: totals.residents ?? 0,
      devotees: totals.devotees ?? 0,
      budget: totals.budget ?? 0,
    },
    categories,
    ministries,
    governing,
    special,
    pending,
  };
}
