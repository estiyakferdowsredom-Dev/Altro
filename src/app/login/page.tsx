import type { Metadata } from "next";
import { AuthShell } from "@/components/site/auth-shell";
import { LoginForm } from "@/components/site/login-form";

export const metadata: Metadata = { title: "Log in — Altro" };

export default function LoginPage() {
  return (
    <AuthShell
      title="Welcome back."
      subtitle="Log in to create, join, and manage community events."
      footer="Good things happen when we show up together."
    >
      <LoginForm />
    </AuthShell>
  );
}
