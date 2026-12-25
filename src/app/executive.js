import { Suspense } from "react";
import { Users } from "lucide-react";
import PanelNav from "@/components/PanelNav";
import ProfilePage from "@/components/profile/ProfilePage";
import MessagingView from "@/components/shared/MessagingView";
import ComingSoon from "@/components/ComingSoon";
import { PROFILE_TYPES } from "@/lib/profile/fields";

const TABS = [
  { slug: "dashboard", label: "ডাশবোর্ড" },
  { slug: "messaging", label: "মেসেজিং" },
  { slug: "activities", label: "কার্যক্রম" },
];

// Tabs that are built. The others show "coming soon".
const VIEWS = {
  dashboard: ProfilePage,
  messaging: MessagingView,
};

// The Executive Committee's home: coloured bar + the screen of the chosen tab (/?tab=...)
export default function Executive({ session, tab }) {
  const item = TABS.find((t) => t.slug === tab) ?? TABS[0];
  const View = VIEWS[item.slug];
  const accent = PROFILE_TYPES.executive.accent;

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-4 py-10">
      <section style={{ background: accent }} className="flex flex-wrap items-center gap-4 rounded-xl px-5 py-4 text-white">
        <Users size={22} aria-hidden="true" />
        <p className="font-display text-lg font-bold">Executive Committee প্যানেল</p>
        <PanelNav tabs={TABS} active={item.slug} accent={accent} />
      </section>

      <Suspense key={item.slug} fallback={<p className="text-[var(--stone)]">লোড হচ্ছে...</p>}>
        {View ? <View session={session} /> : <ComingSoon title={item.label} />}
      </Suspense>
    </div>
  );
}
