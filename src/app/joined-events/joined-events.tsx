"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { HandHeart } from "lucide-react";
import { EventCard } from "@/app/upcoming-events/card";
import { BACKEND_URL, type EventDoc } from "@/lib/events";

export function JoinedEvents() {
  const [events, setEvents] = useState<EventDoc[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BACKEND_URL}/events/joined`, { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data) => {
        if (!cancelled) setEvents(data.events);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Your calendar</p>
      <h1 className="text-ink font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
        Joined <span className="text-brand italic">events.</span>
      </h1>
      <p className="text-muted-foreground mt-3 max-w-xl text-[15px] leading-relaxed">
        Every event you&apos;ve signed up for, sorted by date — your little record of showing up.
      </p>

      <div className="mt-10">
        {failed ? (
          <p role="alert" className="text-destructive text-sm font-medium">
            Could not load your events — is the backend running on port 8000?
          </p>
        ) : events === null ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="bg-cream border-ink/15 h-72 animate-pulse rounded-xl border" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="bg-background border-ink/15 rounded-xl border border-dashed p-10 text-center">
            <HandHeart className="text-brand mx-auto size-9" />
            <p className="text-ink mt-4 font-semibold">You haven&apos;t joined an event yet.</p>
            <Link
              href="/upcoming-events"
              className="bg-brand text-white hover:bg-brand/90 mt-5 inline-flex h-9 items-center rounded-lg px-5 text-sm font-semibold transition"
            >
              Browse upcoming events
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event._id} event={event} joined />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
