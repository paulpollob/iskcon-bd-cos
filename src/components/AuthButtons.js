import Link from "next/link";
import { getSession } from "@/lib/auth/session";
import { ROLE_LABELS } from "@/lib/auth/constants";
import LoginButton from "./LoginButton";
import LogoutButton from "./LogoutButton";

// Top-right area of the header: login button for visitors,
// name + dashboard link + logout for logged-in users.
export async function HeaderAuth() {
  const session = await getSession();

  if (!session) {
    return (
      <LoginButton className="shrink-0 rounded-md bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--ink-soft)]">
        লগইন
      </LoginButton>
    );
  }

  return (
    <>
      <div className="hidden min-w-0 text-right sm:block">
        <p className="max-w-[12rem] truncate text-sm font-semibold leading-tight">
          {session.name || session.email}
        </p>
        <p className="truncate text-xs text-[var(--stone)]">{ROLE_LABELS[session.role]}</p>
      </div>
      <Link
        href={`/dashboard/${session.role}`}
        className="shrink-0 rounded-md bg-[var(--ink)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--ink-soft)]"
      >
        ড্যাশবোর্ড
      </Link>
      <LogoutButton />
    </>
  );
}

// Big button in the hero section
export async function HeroAuthButton() {
  const session = await getSession();

  if (!session) {
    return (
      <LoginButton className="rounded-md bg-[var(--saffron)] px-6 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040]">
        সিস্টেম লগইন
      </LoginButton>
    );
  }

  return (
    <Link
      href={`/dashboard/${session.role}`}
      className="rounded-md bg-[var(--saffron)] px-6 py-3 font-semibold text-[var(--ink)] hover:bg-[#ffb040]"
    >
      ড্যাশবোর্ডে যান
    </Link>
  );
}
