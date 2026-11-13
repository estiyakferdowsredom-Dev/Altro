import { Navbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/site-footer";

import { UpcomingEventsGrid } from "./grid";

export default function UpcomingEventsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            Mark your calendar
          </p>
          <h1 className="text-accent-slate font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            Upcoming <span className="text-brand italic">events.</span>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-xl text-[15px] leading-relaxed">
            Fresh ways to pitch in, sorted by date — soonest first. Pick a type
            and find your next good deed.
          </p>

          <div className="mt-10">
            <UpcomingEventsGrid />
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
