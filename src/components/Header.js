import { Suspense } from "react";
import { HeaderAuth } from "./AuthButtons";

const links = [
  { href: "#ministries", label: "মন্ত্রণালয় পোর্টাল" },
  { href: "#temples", label: "মন্দির ডিরেক্টরি" },
  { href: "#publications", label: "প্রকাশনা" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[var(--line)] bg-[var(--conch)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        <a href="#" className="flex min-w-0 items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ISKCON_Logo.png" alt="ইসকন লোগো" className="h-11 w-11 shrink-0 object-contain" />
          <span className="min-w-0">
            <span className="font-display block truncate text-base font-bold leading-tight sm:text-lg">
              ইসকন বাংলাদেশ কেন্দ্রীয় অপারেটিং সিস্টেম
            </span>
            <span className="block truncate text-xs text-[var(--stone)]">Central Operating System</span>
          </span>
        </a>

        <nav aria-label="প্রধান মেনু" className="ml-auto hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium hover:text-[var(--saffron-deep)]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 md:ml-0">
          <Suspense fallback={<div className="h-9 w-20" />}>
            <HeaderAuth />
          </Suspense>
        </div>
      </div>
    </header>
  );
}
