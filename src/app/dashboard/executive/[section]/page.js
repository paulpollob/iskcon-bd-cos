import { notFound } from "next/navigation";
import { requireRole } from "@/lib/auth/session";

export const instant = false;

const SECTIONS = {
  messaging: "মেসেজিং",
  activities: "কার্যক্রম",
};

// Placeholder for tabs we have not built yet. To build one, create its own folder
// (for example executive/messaging/page.js): it replaces this placeholder automatically.
export default async function ExecutiveSection({ params }) {
  const { section } = await params;
  const title = SECTIONS[section];
  if (!title) notFound();

  await requireRole("executive");

  return (
    <section className="rounded-xl border border-[var(--line)] bg-white p-6">
      <h1 className="font-display text-xl font-bold sm:text-2xl">{title}</h1>
      <p className="mt-2 text-[var(--stone)]">এই অংশটি শীঘ্রই যুক্ত করা হবে।</p>
    </section>
  );
}
