"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BACKEND_URL, type EventDoc } from "@/lib/events";

import { EventCard } from "@/app/upcoming-events/card";

function SkeletonCard() {
  return (
    <div className="bg-cream border-accent-slate/15 animate-pulse overflow-hidden rounded-xl border">
      <div className="bg-accent-slate/15 aspect-[4/3]" />
      <div className="space-y-3 p-5">
        <div className="bg-accent-slate/15 h-5 w-20 rounded-full" />
        <div className="bg-accent-slate/15 h-5 w-3/4 rounded" />
        <div className="bg-accent-slate/15 h-9 w-28 rounded-lg" />
      </div>
    </div>
  );
}

// Home page section: 6 upcoming events max (latest first), via the backend's ?limit=6.
export function RecentEvents() {
  const [events, setEvents] = useState<EventDoc[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND_URL}/events?limit=6`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data) => setEvents(data.events))
      .catch(() => setFailed(true));
  }, []);

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            What&apos;s happening
          </p>
          <h2 className="text-accent-slate font-serif mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
            Recent upcoming <span className="text-brand italic">events.</span>
          </h2>
        </div>
        <Link
          href="/upcoming-events"
          className="text-brand inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
        >
          See all upcoming events
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-8">
        {failed ? (
          <p role="alert" className="text-destructive text-sm font-medium">
            Could not load events — is the backend running on port 8000?
          </p>
        ) : events === null ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="bg-cream border-accent-slate/15 rounded-xl border border-dashed p-10 text-center">
            <p className="text-accent-slate font-medium">No upcoming events yet.</p>
            <Link
              href="/create-event"
              className="text-brand mt-2 inline-block text-sm font-semibold hover:underline"
            >
              Host the first one →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
