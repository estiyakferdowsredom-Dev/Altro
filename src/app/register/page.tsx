import type { Metadata } from "next";
import { AuthShell } from "@/components/site/auth-shell";
import { RegisterForm } from "@/components/site/register-form";

export const metadata: Metadata = { title: "Register — Altro" };

export default function RegisterPage() {
  return (
    <AuthShell
      title="Join Altro."
      subtitle="Create your account and start making a difference nearby."
      footer="Find your people. Change your neighborhood."
    >
      <RegisterForm />
    </AuthShell>
  );
}
