import { requireRole } from "@/lib/auth/session";
import { listPending } from "@/lib/central/approvals";
import { listActivity } from "@/lib/central/activity";
import ApprovalsClient from "@/components/central/ApprovalsClient";

export const instant = false;

export const metadata = { title: "অনুমোদন ও কার্যক্রম লগ — ইসকন বাংলাদেশ" };

export default async function CentralApprovals() {
  await requireRole("central");

  let pending = [];
  let log = [];
  let failed = false;
  try {
    [pending, log] = await Promise.all([listPending(), listActivity()]);
  } catch (err) {
    console.error("approvals: load failed", err.message);
    failed = true;
  }

  return <ApprovalsClient pending={pending} log={log} failed={failed} />;
}
