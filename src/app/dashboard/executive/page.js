import { redirect } from "next/navigation";

// /dashboard/executive opens the first tab (ডাশবোর্ড) by default
export default function ExecutiveIndex() {
  redirect("/dashboard/executive/dashboard");
}
