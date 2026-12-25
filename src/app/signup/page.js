import AuthShell from "@/components/auth/authShell";
import SignupForm from "@/components/auth/signupForm";

export const metadata = { title: "সাইন আপ — ইসকন বাংলাদেশ" };

export default function SignupPage() {
  return (
    <AuthShell>
      <SignupForm />
    </AuthShell>
  );
}
