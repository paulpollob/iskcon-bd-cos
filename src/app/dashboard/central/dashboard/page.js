import { BellRing, Building2, HeartHandshake, Home, Landmark, Sparkles, Users, Wallet } from "lucide-react";
import { requireRole } from "@/lib/auth/session";
import { getCentralStats } from "@/lib/central/stats";
import StatCard from "@/components/central/statcard";

// The numbers depend on the logged-in admin, so this page is built per request
export const instant = false;

export const metadata = { title: "সেন্ট্রাল ড্যাশবোর্ড — ইসকন বাংলাদেশ" };

const bn = (n) => Number(n ?? 0).toLocaleString("bn-BD", { maximumFractionDigits: 1 });

export default async function CentralHome() {
  await requireRole("central");
  const s = await getCentralStats();
  const t = s.temples;
  const per = (total) => (t.count > 0 ? bn(total / t.count) : null);

  const cards = [
    { label: "মোট মন্দির/শাখা", value: `${bn(t.count)} টি`, note: `${bn(s.categories.length)}টি ক্যাটাগরিতে`, Icon: Landmark, color: "#15803D" },
    { label: "কেন্দ্রীয় পরিচালনা পর্ষদ", value: `${bn(s.governing)} জন`, Icon: Users, color: "#6D28D9" },
    { label: "স্পেশাল সার্ভিস", value: `${bn(s.special)} জন`, Icon: HeartHandshake, color: "#0F766E" },
    { label: "মুলতুবি অনুমোদন", value: `${bn(s.pending)} টি`, note: s.pending === 0 ? "সব ঠিক আছে" : "সাইন আপ আবেদন", Icon: BellRing, color: "#C2410C" },
    { label: "মোট মিনিস্ট্রি", value: `${bn(s.ministries)} টি`, Icon: Building2, color: "#1D4ED8" },
    { label: "মোট আবাসিক ভক্ত", value: `${bn(t.residents)} জন`, note: per(t.residents) && `গড় ${per(t.residents)} জন/মন্দির`, Icon: Home, color: "#B45309" },
    { label: "দৈনিক ভক্ত সমাগম", value: `${bn(t.devotees)} জন`, note: per(t.devotees) && `গড় ${per(t.devotees)} জন/মন্দির`, Icon: Sparkles, color: "#BE123C" },
    { label: "বাৎসরিক বাজেট", value: `${bn(t.budget)} লক্ষ ৳`, note: per(t.budget) && `গড় ${per(t.budget)} লক্ষ/মন্দির`, Icon: Wallet, color: "#9D174D" },
  ];

  return (
    <div className="space-y-8">
      <section className="rounded-xl border border-[var(--line)] bg-white p-5">
        <h1 className="font-display text-xl font-bold sm:text-2xl">
          টেম্পল · মন্ত্রণালয় · পরিচালনা পর্ষদ · স্পেশাল — সমগ্র সিস্টেম সারসংক্ষেপ
        </h1>

        {t.count === 0 && (
          <p className="mt-3 rounded-md bg-[var(--saffron)]/15 px-3 py-2 text-sm">
            এখনো কোনো মন্দিরের তথ্য নেই। মন্দির ব্যবস্থাপনা যুক্ত হলে সংখ্যাগুলো এখানে নিজে থেকেই দেখাবে।
          </p>
        )}

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c) => (
            <StatCard key={c.label} {...c} />
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-[var(--line)] bg-white p-5">
        <h2 className="font-display text-lg font-bold">ক্যাটাগরি অনুযায়ী মন্দির/শাখা</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {s.categories.map((c) => (
            <li key={c.name} className="border-l-4 border-[var(--saffron)] bg-[var(--conch)] px-4 py-3">
              <p className="text-sm text-[var(--stone)]">{c.name}</p>
              <p className="font-display text-2xl font-bold">{bn(c.count)} টি</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
