import { Suspense } from "react";
import Link from "next/link";
import { requireSession } from "@/lib/auth/session";
import { ROLE_LABELS } from "@/lib/auth/constants";
import LogoutButton from "@/components/LogoutButton";

export const metadata = { title: "ড্যাশবোর্ড — ইসকন বাংলাদেশ" };

// The part that needs the logged-in user. It streams in after the page shell.
async function DashboardHeader() {
  const session = await requireSession();

  return (
    <header className="border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ISKCON_Logo.png" alt="ইসকন" className="h-10 w-10 object-contain" />
        <div className="min-w-0">
          <p className="font-display truncate font-bold">{ROLE_LABELS[session.role]}</p>
          <p className="truncate text-xs text-[var(--stone)]">{session.email}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          <Link href="/?public=1" className="text-sm hover:text-[var(--saffron-deep)]">পাবলিক সাইট</Link>
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Suspense fallback={<div className="h-[61px] border-b border-[var(--line)] bg-white" />}>
        <DashboardHeader />
      </Suspense>
      <main className="mx-auto max-w-6xl px-4 py-10">
        <Suspense fallback={<p className="text-[var(--stone)]">লোড হচ্ছে...</p>}>{children}</Suspense>
      </main>
    </div>
  );
}
