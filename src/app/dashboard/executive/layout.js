import { Suspense } from "react";
import { Users } from "lucide-react";
import ExecutiveNav from "@/components/executive/ExecutiveNav";

export default function ExecutiveLayout({ children }) {
  return (
    <div className="space-y-6">
      <section className="flex flex-wrap items-center gap-4 rounded-xl bg-[#15803D] px-5 py-4 text-white">
        <Users size={22} aria-hidden="true" />
        <p className="font-display text-lg font-bold">Executive Committee প্যানেল</p>
        <ExecutiveNav />
      </section>
      <Suspense fallback={<p className="text-[var(--stone)]">লোড হচ্ছে...</p>}>{children}</Suspense>
    </div>
  );
}
