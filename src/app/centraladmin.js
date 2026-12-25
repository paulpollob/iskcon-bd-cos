import { Suspense } from "react";
import CentralNav from "@/components/central/centralNav";
import DashboardView from "@/components/central/dashboardView";
import InboxView from "@/components/central/inboxView";
import ApprovalsView from "@/components/central/approvalsView";
import ComingSoon from "@/components/ComingSoon";
import { MENU } from "@/lib/central/menu";

// Menu items that are built. The others show "coming soon".
const VIEWS = {
  dashboard: DashboardView,
  inbox: InboxView,
  approvals: ApprovalsView,
};

// The Central Admin's home: menu bar + the screen of the chosen tab (/?tab=...)
export default function CentralAdmin({ tab }) {
  const item = MENU.find((m) => m.slug === tab) ?? MENU[0];
  const View = VIEWS[item.slug];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <section className="rounded-xl border border-[var(--line)] bg-white p-4">
        <p className="text-sm text-[var(--stone)]">
          সেন্ট্রাল অ্যাডমিন কন্ট্রোল সেন্টার: ড্যাশবোর্ড, ক্যাটাগরি, মিনিস্ট্রি, অ্যানালিটিক্স ও মেসেজিং ইনবক্স।
        </p>
        <CentralNav active={item.slug} />
      </section>

      <Suspense key={item.slug} fallback={<p className="text-[var(--stone)]">লোড হচ্ছে...</p>}>
        {View ? <View /> : <ComingSoon title={item.label} />}
      </Suspense>
    </div>
  );
}
