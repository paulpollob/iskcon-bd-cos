import { ROLE_LABELS } from "@/lib/auth/constants";

// Screen for the roles that have no panel of their own yet.
// When one is built (for example temple.js), add it to ROLE_SCREENS in page.js.
const INBOX = "বার্তা ইনবক্স";
const PANELS = {
  temple: ["৬ ধাপের তথ্য ফর্ম", "ড্যাশবোর্ড ও অগ্রগতি", "ডসিয়ার ভিউ", INBOX],
  ministry: ["মিনিস্ট্রি প্রোফাইল", "তারিখভিত্তিক কার্যক্রম", INBOX, "পাবলিক পেজ সেটিংস"],
  ministry_rep: ["মিনিস্ট্রি তথ্য", "কার্যক্রম রিপোর্ট", INBOX],
  national_council: ["কাউন্সিল প্রোফাইল", "সিদ্ধান্ত ও নোটিশ", INBOX],
  division_secretary: ["বিভাগীয় মন্দির তালিকা", "রিপোর্ট", INBOX],
  jps: ["সার্ভিস প্রোফাইল", "কার্যক্রম", INBOX],
  child_protection: ["অফিস প্রোফাইল", "কেস ও রিপোর্ট", INBOX],
};

export default function RolePanel({ session }) {
  const items = PANELS[session.role] ?? [INBOX];

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="font-display text-2xl font-bold sm:text-3xl">{ROLE_LABELS[session.role]} প্যানেল</h1>
      <p className="mt-2 text-[var(--stone)]">লগইন সফল হয়েছে। নিচের মডিউলগুলো ধাপে ধাপে যুক্ত হবে।</p>

      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="border-l-4 border-[var(--saffron)] bg-white px-4 py-3">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
