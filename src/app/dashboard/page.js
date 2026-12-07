import { redirect } from "next/navigation";
import { requireSession } from "@/lib/auth/session";

// /dashboard -> send each user to their own panel
export default async function DashboardIndex() {
  const session = await requireSession();
  redirect(`/dashboard/${session.role}`);
}
