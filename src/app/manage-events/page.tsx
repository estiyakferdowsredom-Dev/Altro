import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { RequireAuth } from "@/components/site/require-auth";
import { SiteFooter } from "@/components/site/site-footer";
import { ManageEvents } from "./manage-events";

export const metadata: Metadata = { title: "Manage Events — Altro" };

export default function ManageEventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <RequireAuth>
          <ManageEvents />
        </RequireAuth>
      </main>
      <SiteFooter />
    </div>
  );
}
