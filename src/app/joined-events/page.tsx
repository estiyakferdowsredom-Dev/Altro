import type { Metadata } from "next";
import { Navbar } from "@/components/site/navbar";
import { RequireAuth } from "@/components/site/require-auth";
import { SiteFooter } from "@/components/site/site-footer";
import { JoinedEvents } from "./joined-events";

export const metadata: Metadata = { title: "Joined Events — Altro" };

export default function JoinedEventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <RequireAuth>
          <JoinedEvents />
        </RequireAuth>
      </main>
      <SiteFooter />
    </div>
  );
}
