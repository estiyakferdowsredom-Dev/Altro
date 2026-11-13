"use client";

import { useEffect, useState, use } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BadgeCheck,
  CalendarDays,
  Clock,
  HandHeart,
  Mail,
  MapPin,
} from "lucide-react";
import { format } from "date-fns";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { BACKEND_URL, parseEventDate, type EventDoc } from "@/lib/events";

type LoadState = "loading" | "ready" | "notfound" | "error";

export function EventDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [event, setEvent] = useState<EventDoc | null>(null);
  const [organizerVerified, setOrganizerVerified] = useState(false);
  const [state, setState] = useState<LoadState>("loading");
  const [joinOpen, setJoinOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch(`${BACKEND_URL}/events/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("notfound");
        if (!res.ok) throw new Error("error");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        setEvent(data.event);
        setOrganizerVerified(Boolean(data.organizerVerified));
        setState("ready");
      })
      .catch((err) => {
        if (cancelled) return;
        setState(err.message === "notfound" ? "notfound" : "error");
      });
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (state === "loading") {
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

  if (state === "notfound" || state === "error") {
    return (
      <div className="flex flex-1 items-center justify-center">
        <div className="border-accent-slate/15 mx-4 max-w-md rounded-xl border border-dashed bg-background p-10 text-center">
          <HandHeart className="text-brand mx-auto size-10" />
          <h1 className="text-accent-slate font-serif mt-4 text-2xl font-semibold">
            {state === "notfound" ? "Event not found" : "Could not load the event"}
          </h1>
          <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
            {state === "notfound"
              ? "It may have been removed, or the link is wrong."
              : "Is the backend running on port 8000?"}
          </p>
          <Link
            href="/upcoming-events"
            className="bg-brand text-primary-foreground hover:bg-brand/90 mt-5 inline-flex h-9 items-center gap-1.5 rounded-lg px-5 text-sm font-semibold transition"
          >
            <ArrowLeft className="size-4" />
            Back to all events
          </Link>
        </div>
      </div>
    );
  }

  // state === "ready"
  const date = parseEventDate(event!.eventDate);

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/upcoming-events"
        className="text-accent-slate/70 hover:text-accent-slate inline-flex items-center gap-1.5 text-sm font-semibold transition"
      >
        <ArrowLeft className="size-4" />
        All events
      </Link>

      {/* Hero banner */}
      <div className="border-accent-slate/15 relative mt-5 aspect-[16/7] overflow-hidden rounded-xl border">
        {event!.thumbnail ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event!.thumbnail}
            alt={event!.title}
            className="size-full object-cover"
          />
        ) : (
          <div className="bg-accent-slate/10 text-accent-slate/40 flex size-full items-center justify-center">
            <CalendarDays className="size-12" />
          </div>
        )}
        <div className="bg-brand text-primary-foreground absolute top-4 left-4 flex w-14 flex-col items-center rounded-lg px-2 py-2 text-center shadow-md">
          <span className="text-[10px] font-bold tracking-widest">
            {format(date, "EEE").toUpperCase()}
          </span>
          <span className="font-serif text-2xl leading-none font-semibold">
            {format(date, "d")}
          </span>
          <span className="text-[10px] font-bold tracking-widest">
            {format(date, "MMM").toUpperCase()}
          </span>
        </div>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
        {/* Left: about */}
        <div>
          <span className="bg-accent-slate/10 text-accent-slate inline-block rounded-full px-3 py-1 text-xs font-semibold">
            {event!.eventType ?? "Community"}
          </span>
          <h1 className="text-accent-slate font-serif mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
            {event!.title}
          </h1>

          <div className="text-muted-foreground mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="text-brand size-4" />
              {event!.location || "Location to be announced"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="text-brand size-4" />
              {format(date, "MMMM d, yyyy")}
            </span>
            {event!.startTime && (
              <span className="inline-flex items-center gap-1.5">
                <Clock className="text-brand size-4" />
                {event!.startTime}
              </span>
            )}
          </div>

          <h2 className="text-accent-slate font-serif mt-8 text-xl font-semibold">
            About this event
          </h2>
          <p className="text-foreground/80 mt-3 whitespace-pre-line text-[15px] leading-relaxed">
            {event!.description?.trim() ||
              "The organizer hasn't added a description yet — but every gathering is better with you in it."}
          </p>
        </div>

        {/* Right: organizer + join */}
        <aside className="space-y-5 lg:sticky lg:top-6 lg:self-start">
          <div className="border-accent-slate/15 rounded-xl border bg-background p-6">
            <h2 className="text-accent-slate font-serif text-lg font-semibold">
              Organized by
            </h2>

            <div className="mt-4 flex items-center gap-3">
              <span className="bg-brand/15 text-brand font-serif flex size-12 shrink-0 items-center justify-center rounded-full text-xl font-semibold">
                {(event!.organizerName || "?").charAt(0).toUpperCase()}
              </span>
              <div className="min-w-0">
                <p className="text-accent-slate truncate font-semibold">
                  {event!.organizerName || "Name not provided"}
                </p>
                <p className="text-muted-foreground truncate text-sm">
                  {event!.organization || "Individual organizer"}
                </p>
              </div>
            </div>

            {organizerVerified && (
              <p className="text-emerald-700 mt-3 inline-flex items-center gap-1.5 text-xs font-semibold">
                <BadgeCheck className="size-4" />
                Verified organizer
              </p>
            )}

            {event!.organizerEmail && (
              <p className="text-muted-foreground mt-3 flex items-center gap-1.5 break-all text-sm">
                <Mail className="text-brand size-4 shrink-0" />
                {event!.organizerEmail}
              </p>
            )}

            <Button
              onClick={() => setJoinOpen(true)}
              className="bg-brand text-primary-foreground hover:bg-brand/90 mt-5 h-10 w-full font-semibold"
            >
              <HandHeart className="size-4" />
              Join this event
            </Button>
            <p className="text-muted-foreground mt-2 text-center text-xs">
              Joining saves your spot — login keeps it safe.
            </p>
          </div>
        </aside>
      </div>

      {/* Join gate — auth isn't wired yet; per requirements joining needs login */}
      <Dialog
        open={joinOpen}
        onOpenChange={(open) => {
          if (!open) setJoinOpen(false);
        }}
      >
        <DialogContent showCloseButton={false}>
          <DialogHeader>
            <DialogTitle className="text-accent-slate flex items-center gap-2 text-lg font-semibold">
              <HandHeart className="text-brand size-5" />
              Login required
            </DialogTitle>
            <DialogDescription>
              You&apos;ll need to log in to join this event. Login is coming
              soon — hang tight!
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Got it</Button>} />
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
