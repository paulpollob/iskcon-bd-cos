import { notFound, redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";
import { ROLE_LABELS } from "@/lib/auth/constants";

// This panel depends on who is logged in, so it cannot be prepared in advance.
// Tell Next.js that waiting for it is fine (silences the "Instant" insight).
export const instant = false;

// Placeholder panels. We replace these with real modules one at a time.
const INBOX = "বার্তা ইনবক্স";
const PANELS = {
  central: [
    "মন্দির ব্যবস্থাপনা",
    "মন্ত্রণালয় ব্যবস্থাপনা",
    "কার্যনির্বাহী কমিটি",
    "অ্যানালিটিক্স",
    "বার্তা ও নোটিশ",
    "মাস্টার ডেটা",
    "সাইন আপ অনুমোদন ও অ্যাক্টিভিটি লগ",
  ],
  temple: ["৬ ধাপের তথ্য ফর্ম", "ড্যাশবোর্ড ও অগ্রগতি", "ডসিয়ার ভিউ", INBOX],
  ministry: ["মিনিস্ট্রি প্রোফাইল", "তারিখভিত্তিক কার্যক্রম", INBOX, "পাবলিক পেজ সেটিংস"],
  executive: ["কমিটি প্রোফাইল", "সভা ও সিদ্ধান্ত", INBOX],
  ministry_rep: ["মিনিস্ট্রি তথ্য", "কার্যক্রম রিপোর্ট", INBOX],
  national_council: ["কাউন্সিল প্রোফাইল", "সিদ্ধান্ত ও নোটিশ", INBOX],
  division_secretary: ["বিভাগীয় মন্দির তালিকা", "রিপোর্ট", INBOX],
  temple_president: ["মন্দিরের তথ্য ও অগ্রগতি", "ডসিয়ার ভিউ", INBOX],
  jps: ["সার্ভিস প্রোফাইল", "কার্যক্রম", INBOX],
  child_protection: ["অফিস প্রোফাইল", "কেস ও রিপোর্ট", INBOX],
};

export default async function RolePanel({ params }) {
  const { role } = await params;
  if (!PANELS[role]) notFound();

  const session = await requireSession();
  if (session.role !== role) redirect(`/dashboard/${session.role}`);

  return (
    <>
      <h1 className="font-display text-2xl font-bold sm:text-3xl">{ROLE_LABELS[role]} প্যানেল</h1>
      <p className="mt-2 text-[var(--stone)]">লগইন সফল হয়েছে। নিচের মডিউলগুলো ধাপে ধাপে যুক্ত হবে।</p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {PANELS[role].map((item) => (
          <li key={item} className="border-l-4 border-[var(--saffron)] bg-white px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
