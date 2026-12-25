import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth/session";
import TopBar from "@/components/TopBar";
import CentralAdmin from "./centraladmin";
import Executive from "./executive";
import TemplePresident from "./templepresident";
import RolePanel from "./rolepanel";

export const instant = false;

// Which screen each role gets at "/". A role that is not listed here gets the placeholder panel.
const ROLE_SCREENS = {
  central: CentralAdmin,
  executive: Executive,
  temple_president: TemplePresident,
};

// Checks who is logged in and shows that person's own screen
async function RoleHome({ searchParams }) {
  const [{ tab }, session] = await Promise.all([searchParams, getSession()]);
  if (!session) redirect("/login");

  const Screen = ROLE_SCREENS[session.role] ?? RolePanel;

  return (
    <>
      <TopBar session={session} />
      <Screen session={session} tab={typeof tab === "string" ? tab : ""} />
    </>
  );
}

export default function HomePage({ searchParams }) {
  return (
    <Suspense fallback={<p className="p-10 text-center text-[var(--stone)]">লোড হচ্ছে...</p>}>
      <RoleHome searchParams={searchParams} />
    </Suspense>
  );
}
