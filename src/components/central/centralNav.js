"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BarChart3, Building2, Database, HeartHandshake, History,
  Landmark, LayoutDashboard, MessageSquare, Users,
} from "lucide-react";
import { MENU } from "@/lib/central/menu";

const ICONS = {
  dashboard: LayoutDashboard,
  temples: Landmark,
  ministries: Building2,
  "governing-body": Users,
  "special-services": HeartHandshake,
  analytics: BarChart3,
  inbox: MessageSquare,
  "master-data": Database,
  approvals: History,
};

const bn = (n) => Number(n).toLocaleString("bn-BD");

// active = the slug of the tab that is open now (given by centraladmin.js)
export default function CentralNav({ active }) {
  const [unread, setUnread] = useState(0);

  // Unread messages: check now, every 15 seconds, and when the inbox says it opened a conversation
  useEffect(() => {
    let alive = true;

    async function load() {
      try {
        const res = await fetch("/api/central/unread", { cache: "no-store" });
        if (res.ok && alive) setUnread((await res.json()).total ?? 0);
      } catch {
        // keep showing the last number
      }
    }

    load();
    const timer = setInterval(load, 15000);
    window.addEventListener("inbox-read", load);
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener("inbox-read", load);
    };
  }, [active]);

  return (
    <nav aria-label="সেন্ট্রাল অ্যাডমিন মেনু" className="mt-3 flex flex-wrap gap-2">
      {MENU.map(({ slug, label }, index) => {
        const href = index === 0 ? "/" : `/?tab=${slug}`;
        const isActive = slug === active;
        const Icon = ICONS[slug];

        return (
          <Link
            key={slug}
            href={href}
            aria-current={isActive ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${
              isActive
                ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                : "border-[var(--line)] bg-white hover:border-[var(--ink)]"
            }`}
          >
            <Icon size={16} aria-hidden="true" /> {label}
            {slug === "inbox" && unread > 0 && (
              <span
                aria-label={`${bn(unread)}টি অপঠিত মেসেজ`}
                className="rounded-full bg-[var(--lotus)] px-2 py-0.5 text-xs font-bold leading-none text-white"
              >
                {unread > 99 ? "৯৯+" : bn(unread)}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
