import { Suspense } from "react";
import CentralNav from "@/components/central/centralNav";

export default function CentralLayout({ children }) {
  return (
    <div className="space-y-6">
      <section className="rounded-xl border border-[var(--line)] bg-white p-4">
        <p className="text-sm text-[var(--stone)]">
          সেন্ট্রাল অ্যাডমিন কন্ট্রোল সেন্টার: ড্যাশবোর্ড, ক্যাটাগরি, মিনিস্ট্রি, অ্যানালিটিক্স ও মেসেজিং ইনবক্স।
        </p>
        <CentralNav />
      </section>
      <Suspense fallback={<p className="text-[var(--stone)]">লোড হচ্ছে...</p>}>{children}</Suspense>
    </div>
  );
}
