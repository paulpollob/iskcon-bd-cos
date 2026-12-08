import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";
import { MENU } from "@/lib/central/menu";

export const instant = false;

// Placeholder for menu pages we have not built yet.
// To build one, create its own folder (for example central/temples/page.js):
// a folder with a real page.js replaces this placeholder automatically.
export default async function CentralSection({ params }) {
  const { section } = await params;
  const item = MENU.find((m) => m.slug === section);
  if (!item) notFound();

  await requireRole("central");

  return (
    <section className="rounded-xl border border-[var(--line)] bg-white p-6">
      <h1 className="font-display text-xl font-bold sm:text-2xl">{item.label}</h1>
      <p className="mt-2 text-[var(--stone)]">এই অংশটি শীঘ্রই যুক্ত করা হবে।</p>
    </section>
  );
}
