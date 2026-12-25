"use client";

import Link from "next/link";
import { ClipboardList, LayoutDashboard, MessageSquare } from "lucide-react";

const ICONS = {
  dashboard: LayoutDashboard,
  messaging: MessageSquare,
  activities: ClipboardList,
};

// Tab bar inside a coloured panel bar.  tabs = [{ slug, label }], active = slug of the open tab.
// The first tab opens "/", the others open "/?tab=<slug>".
export default function PanelNav({ tabs, active, accent }) {
  return (
    <nav aria-label="প্যানেল মেনু" className="ml-auto flex flex-wrap gap-1 rounded-full border border-white/40 p-1">
      {tabs.map(({ slug, label }, index) => {
        const Icon = ICONS[slug];
        const isActive = slug === active;
        return (
          <Link
            key={slug}
            href={index === 0 ? "/" : `/?tab=${slug}`}
            aria-current={isActive ? "page" : undefined}
            style={isActive ? { color: accent } : undefined}
            className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
              isActive ? "bg-white" : "text-white hover:bg-white/15"
            }`}
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
