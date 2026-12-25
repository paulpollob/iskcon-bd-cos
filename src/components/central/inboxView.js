import { listConversations } from "@/lib/central/inbox";
import { GROUPS } from "@/lib/central/inbox-config";
import InboxClient from "@/components/central/InboxClient";

export default async function InboxView() {
  let initial;
  try {
    initial = await listConversations();
  } catch (err) {
    console.error("inbox: first load failed", err.message);
    initial = {
      groups: GROUPS.map((g) => ({ id: g.id, title: g.title, roles: g.roles, lastText: "", lastAt: 0, lastSender: "" })),
      direct: [],
    };
  }

  return <InboxClient initial={initial} />;
}
