import { Suspense } from "react";

import { Navbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/site-footer";

import { EventDetails } from "./event-details";

// Static shell — the dynamic `params` access happens inside the Suspense boundary.
export default function EventDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <Suspense fallback={<DetailsSkeleton />}>
          <EventDetails params={params} />
        </Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

function DetailsSkeleton() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="animate-pulse space-y-6">
        <div className="bg-accent-slate/15 aspect-[16/7] rounded-xl" />
        <div className="bg-accent-slate/15 h-8 w-2/3 rounded" />
        <div className="bg-accent-slate/15 h-4 w-1/2 rounded" />
        <div className="bg-accent-slate/15 h-24 w-full rounded-xl" />
      </div>
    </div>
  );
}
