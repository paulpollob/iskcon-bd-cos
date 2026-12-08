"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

export default function CentralNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="সেন্ট্রাল অ্যাডমিন মেনু" className="mt-3 flex flex-wrap gap-2">
      {MENU.map(({ slug, label }) => {
        const href = `/dashboard/central/${slug}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        const Icon = ICONS[slug];

        return (
          <Link
            key={slug}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-medium ${
              active
                ? "border-[var(--ink)] bg-[var(--ink)] text-white"
                : "border-[var(--line)] bg-white hover:border-[var(--ink)]"
            }`}
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
