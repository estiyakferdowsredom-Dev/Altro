"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { format } from "date-fns";
import { CalendarDays, Search, X } from "lucide-react";

import { BACKEND_URL, parseEventDate, type EventDoc } from "@/lib/events";

export function EventSearch() {
  const [query, setQuery] = useState("");
  const [events, setEvents] = useState<EventDoc[] | null>(null);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(false);
  const wrapper = useRef<HTMLDivElement>(null);
  const router = useRouter();

  function collapse() {
    setExpanded(false);
    setOpen(false);
    setQuery("");
  }

  // Fetch the event list only once, the first time the field is used.
  useEffect(() => {
    if (!open || events !== null || failed) return;
    fetch(`${BACKEND_URL}/events`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: { events?: EventDoc[] }) => setEvents(Array.isArray(data.events) ? data.events : []))
      .catch(() => setFailed(true));
  }, [open, events, failed]);

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (wrapper.current && !wrapper.current.contains(event.target as Node)) collapse();
    }
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const term = query.trim().toLowerCase();
  const results = term && events
    ? events
        .filter((event) =>
          [event.title, event.location, event.eventType, event.description].some((value) =>
            value?.toLowerCase().includes(term),
          ),
        )
        .slice(0, 6)
    : [];

  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape") {
      collapse();
      event.currentTarget.blur();
    }
    if (event.key === "Enter" && results.length > 0) {
      router.push(`/events/${results[0]._id}`);
      collapse();
      event.currentTarget.blur();
    }
  }

  return (
    <div
      ref={wrapper}
      className={`relative hidden transition-[width] duration-200 md:block ${
        expanded ? "w-40 lg:w-56" : "w-9"
      }`}
    >
      {expanded ? (
        <div className="border-ink/20 bg-background focus-within:border-brand flex h-9 w-full items-center gap-2 rounded-full border px-3 transition-colors">
          <Search className="text-muted-foreground size-3.5 shrink-0" />
          <input
            autoFocus
            type="text"
            inputMode="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setOpen(true);
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder="Search events"
            aria-label="Search events"
            className="text-foreground placeholder:text-muted-foreground min-w-0 flex-1 bg-transparent text-xs outline-none"
          />
          <button
            type="button"
            onClick={collapse}
            aria-label="Close search"
            className="text-muted-foreground hover:text-foreground shrink-0"
          >
            <X className="size-3.5" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setExpanded(true);
            setOpen(true);
          }}
          aria-label="Search events"
          className="text-foreground hover:bg-muted flex size-9 items-center justify-center rounded-full transition-colors"
        >
          <Search className="size-4" />
        </button>
      )}

      {expanded && open && term && (
        <div className="bg-card border-ink/15 absolute top-full right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border shadow-xl">
          <p className="text-muted-foreground border-ink/10 border-b px-4 py-2 text-[10px] font-bold tracking-[0.15em] uppercase">
            Matching events
          </p>

          {!events && !failed && <p className="text-muted-foreground px-4 py-4 text-sm">Searching…</p>}

          {failed && (
            <p className="text-muted-foreground px-4 py-4 text-sm">
              Search unavailable — is the backend running?
            </p>
          )}

          {events && results.length === 0 && (
            <p className="text-muted-foreground px-4 py-4 text-sm">No events match “{query.trim()}”.</p>
          )}

          {results.map((event) => (
            <Link
              key={event._id}
              href={`/events/${event._id}`}
              onClick={collapse}
              className="hover:bg-muted/60 flex items-start gap-3 px-4 py-3 transition-colors"
            >
              <CalendarDays className="text-brand mt-0.5 size-4 shrink-0" />
              <span className="min-w-0">
                <span className="text-ink block truncate text-sm font-semibold">{event.title}</span>
                <span className="text-muted-foreground block truncate text-xs">
                  {format(parseEventDate(event.eventDate), "MMM d")} · {event.location}
                </span>
              </span>
            </Link>
          ))}

          <Link
            href="/upcoming-events"
            onClick={collapse}
            className="text-brand border-ink/10 border-t block px-4 py-2.5 text-xs font-semibold hover:underline"
          >
            See all upcoming events →
          </Link>
        </div>
      )}
    </div>
  );
}
