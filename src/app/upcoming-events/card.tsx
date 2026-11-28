import Link from "next/link";
import { ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import { format } from "date-fns";

import { parseEventDate, type EventDoc } from "@/lib/events";

// Uniform date badge: weekday + "Jan 14" style day/month, rendered from the stored string.
function dateParts(eventDate: string) {
  const date = parseEventDate(eventDate);
  return {
    weekday: format(date, "EEE").toUpperCase(), // SAT
    day: format(date, "d"),                     // 14
    month: format(date, "MMM").toUpperCase(),   // JAN
  };
}

export function EventCard({
  event,
  joined = false,
}: {
  event: EventDoc;
  joined?: boolean;
}) {
  const { weekday, day, month } = dateParts(event.eventDate);

  return (
    <article className="bg-cream border-ink/15 hover:border-brand/40 hover:shadow-accent-slate/10 group flex h-full flex-col overflow-hidden rounded-xl border shadow-sm transition hover:shadow-md">
      {/* Thumbnail — fixed ratio keeps every image the same size across the grid */}
      <div className="bg-ink/10 relative aspect-[4/3] overflow-hidden">
        {event.thumbnail ? (
          // Arbitrary remote URLs aren't in next.config's image allowlist, hence the plain img tag.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={event.thumbnail}
            alt={event.title}
            className="size-full object-cover transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="text-ink/40 flex size-full items-center justify-center">
            <CalendarDays className="size-10" />
          </div>
        )}
        {/* Date badge */}
        <div className="bg-brand text-white absolute top-3 left-3 flex w-14 flex-col items-center rounded-lg px-2 py-2 text-center shadow-md">
          <span className="text-[10px] font-bold tracking-widest">{weekday}</span>
          <span className="font-serif text-2xl leading-none font-semibold">{day}</span>
          <span className="text-[10px] font-bold tracking-widest">{month}</span>
        </div>
        {/* Extra feature: joined badge */}
        {joined && (
          <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-1 text-[11px] font-bold text-white shadow">
            <Check className="size-3" />
            Joined
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="bg-ink/10 text-ink w-fit rounded-full px-3 py-1 text-xs font-semibold">
          {event.eventType ?? "Community"}
        </span>

        <h3 className="text-ink font-serif line-clamp-2 text-xl leading-snug font-semibold">
          {event.title}
        </h3>

        <p className="text-muted-foreground flex items-center gap-1.5 text-sm">
          <MapPin className="text-brand size-4 shrink-0" />
          <span className="truncate">{event.location}</span>
        </p>

        {event.description && (
          <p className="text-muted-foreground line-clamp-2 text-sm leading-relaxed">
            {event.description}
          </p>
        )}

        {Boolean(event.joinedBy?.length) && (
          <p className="text-brand inline-flex items-center gap-1.5 text-xs font-semibold">
            <Users className="size-3.5" />
            {event.joinedBy.length} {event.joinedBy.length === 1 ? "neighbor" : "neighbors"} going
          </p>
        )}

        {/* mt-auto pins the button to the bottom → equal card heights */}
        <div className="mt-auto pt-2">
          <Link
            href={`/events/${event._id}`}
            className="bg-brand text-white hover:bg-brand/90 inline-flex h-9 items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold transition"
          >
            View event
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
