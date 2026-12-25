import { listPending } from "@/lib/central/approvals";
import { listActivity } from "@/lib/central/activity";
import ApprovalsClient from "@/components/central/ApprovalsClient";

export default async function ApprovalsView() {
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
