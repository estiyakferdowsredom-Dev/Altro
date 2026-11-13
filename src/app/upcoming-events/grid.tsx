"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, FilterX, HandHeart } from "lucide-react";

import { BACKEND_URL, EVENT_TYPES, type EventDoc, type EventType } from "@/lib/events";

import { EventCard } from "./card";

type Filter = "All" | EventType;

// Skeletons keep the grid height stable while the request is in flight.
function SkeletonCard() {
  return (
    <div className="bg-cream border-accent-slate/15 animate-pulse overflow-hidden rounded-xl border">
      <div className="bg-accent-slate/15 aspect-[4/3]" />
      <div className="space-y-3 p-5">
        <div className="bg-accent-slate/15 h-5 w-20 rounded-full" />
        <div className="bg-accent-slate/15 h-5 w-3/4 rounded" />
        <div className="bg-accent-slate/15 h-4 w-1/2 rounded" />
        <div className="bg-accent-slate/15 h-9 w-28 rounded-lg" />
      </div>
    </div>
  );
}

export function UpcomingEventsGrid() {
  const [events, setEvents] = useState<EventDoc[] | null>(null); // null = still loading
  const [failed, setFailed] = useState(false);
  const [filter, setFilter] = useState<Filter>("All");

  useEffect(() => {
    fetch(`${BACKEND_URL}/events`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data) => setEvents(data.events))
      .catch(() => setFailed(true));
  }, []);

  const filtered =
    filter === "All" ? (events ?? []) : (events ?? []).filter((e) => e.eventType === filter);

  if (failed) {
    return (
      <p role="alert" className="text-destructive text-center text-sm font-medium">
        Could not load events — is the backend running on port 8000?
      </p>
    );
  }

  if (events === null) {
    return (
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (events.length === 0) {
    return (
      <div className="bg-cream border-accent-slate/15 rounded-xl border border-dashed p-12 text-center">
        <HandHeart className="text-brand mx-auto size-10" />
        <h2 className="text-accent-slate font-serif mt-4 text-2xl font-semibold">
          No upcoming events yet
        </h2>
        <p className="text-muted-foreground mx-auto mt-2 max-w-sm text-sm leading-relaxed">
          Be the first to host one — your neighbors are waiting.
        </p>
        <Link
          href="/create-event"
          className="bg-brand text-primary-foreground hover:bg-brand/90 mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg px-5 text-sm font-semibold transition"
        >
          Create an event
          <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Type filter chips — single-select, "All" resets. Filter keeps the DB's soonest-first order. */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter events by type">
        {(["All", ...EVENT_TYPES] as Filter[]).map((type) => (
          <button
            key={type}
            type="button"
            aria-pressed={filter === type}
            onClick={() => setFilter(type)}
            className={
              filter === type
                ? "bg-brand text-primary-foreground rounded-full px-4 py-1.5 text-sm font-semibold transition"
                : "text-accent-slate hover:bg-accent-slate/10 border-accent-slate/25 rounded-full border px-4 py-1.5 text-sm font-medium transition"
            }
          >
            {type}
          </button>
        ))}
      </div>

      <p className="text-muted-foreground text-sm" aria-live="polite">
        Showing {filtered.length} of {events.length} events
      </p>

      {filtered.length === 0 ? (
        <div className="bg-cream border-accent-slate/15 flex flex-col items-center gap-3 rounded-xl border border-dashed p-10 text-center">
          <FilterX className="text-accent-slate/50 size-8" />
          <p className="text-accent-slate font-medium">
            No {filter} events yet — try another type.
          </p>
          <button
            type="button"
            onClick={() => setFilter("All")}
            className="text-brand text-sm font-semibold hover:underline"
          >
            Show all events
          </button>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
}
