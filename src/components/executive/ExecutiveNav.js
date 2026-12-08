"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ClipboardList, LayoutDashboard, MessageSquare } from "lucide-react";

const ITEMS = [
  { slug: "dashboard", label: "ডাশবোর্ড", Icon: LayoutDashboard },
  { slug: "messaging", label: "মেসেজিং", Icon: MessageSquare },
  { slug: "activities", label: "কার্যক্রম", Icon: ClipboardList },
];

export default function ExecutiveNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Executive Committee মেনু" className="ml-auto flex flex-wrap gap-1 rounded-full border border-white/40 p-1">
      {ITEMS.map(({ slug, label, Icon }) => {
        const href = `/dashboard/executive/${slug}`;
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link
            key={slug}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-semibold ${
              active ? "bg-white text-[#15803D]" : "text-white hover:bg-white/15"
            }`}
          >
            <Icon size={16} aria-hidden="true" /> {label}
          </Link>
        );
      })}
    </nav>
  );
}
