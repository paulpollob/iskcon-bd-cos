import { ROLE_LABELS } from "@/lib/auth/constants";
import LogoutButton from "./LogoutButton";

// Top bar for every logged-in user: logo, role, name/email and logout
export default function TopBar({ session }) {
  return (
    <header className="border-b border-[var(--line)] bg-white">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ISKCON_Logo.png" alt="ইসকন" className="h-10 w-10 object-contain" />
        <div className="min-w-0">
          <p className="font-display truncate font-bold">{ROLE_LABELS[session.role]}</p>
          <p className="truncate text-xs text-[var(--stone)]">{session.name || session.email}</p>
        </div>
        <div className="ml-auto">
          <LogoutButton />
        </div>
      </div>
    </header>
  );
}
