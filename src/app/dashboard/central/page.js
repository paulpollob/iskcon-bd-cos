import { redirect } from "next/navigation";

// The Central Admin has no "root page" of his own: this address
// opens the first menu item (সেন্ট্রাল ড্যাশবোর্ড) by default.
export default function CentralIndex() {
  redirect("/dashboard/central/dashboard");
}
