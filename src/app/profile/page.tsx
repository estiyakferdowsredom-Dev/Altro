import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/site-footer";
import { RequireAuth } from "@/components/site/require-auth";
import { AuthShell } from "@/components/site/auth-shell";
import { ProfileForm } from "./profile-form";

export const metadata: Metadata = { title: "My Profile — Altro" };

export default function ProfilePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <RequireAuth>
        <AuthShell
          title="Your profile."
          subtitle="Update how you appear across the Altro community."
          footer="Your name and photo show up on the events you join."
        >
          <ProfileForm />
        </AuthShell>
      </RequireAuth>
      <SiteFooter />
    </div>
  );
}
