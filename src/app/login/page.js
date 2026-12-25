import AuthShell from "@/components/auth/authShell";
import LoginForm from "@/components/auth/loginForm";

export const metadata = { title: "লগইন — ইসকন বাংলাদেশ" };

export default function LoginPage() {
  return (
    <AuthShell>
      <LoginForm />
    </AuthShell>
  );
}
