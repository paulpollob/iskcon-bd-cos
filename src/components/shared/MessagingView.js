import { listUserConversations, CENTRAL_TITLE } from "@/lib/user-inbox";
import { GROUPS, dmThreadId } from "@/lib/central/inbox-config";
import UserInbox from "@/components/shared/UserInbox";

export default async function MessagingView({ session }) {
  let initial;
  try {
    initial = await listUserConversations(session);
  } catch (err) {
    console.error("executive inbox: first load failed", err.message);
    initial = {
      groups: GROUPS.filter((g) => g.roles.includes(session.role)).map((g) => ({
        id: g.id, title: g.title, lastText: "", lastAt: 0, lastSender: "",
      })),
      direct: [{ id: dmThreadId(session.uid), title: CENTRAL_TITLE, lastText: "", lastAt: 0, lastSender: "" }],
    };
  }

  return <UserInbox initial={initial} />;
}
