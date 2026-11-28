"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";

import { BACKEND_URL, type EventDoc } from "@/lib/events";

// The home banner is static; this child fetches the live count on mount so the
// number follows the events in MongoDB instead of being a hardcoded marketing figure.
export function ImpactCard() {
  const [count, setCount] = useState<number | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND_URL}/events`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: { events?: EventDoc[] }) => {
        const events = Array.isArray(data.events) ? data.events : [];
        setCount(events.length);
      })
      .catch(() => setFailed(true));
  }, []);

  return (
    <Link
      href="/upcoming-events"
      aria-label={`${count ?? "See how many"} acts of good — view upcoming events`}
      className="bg-card mt-10 block self-end rounded-lg p-4 shadow-lg transition-shadow hover:shadow-xl sm:absolute sm:right-6 sm:mt-0 sm:mb-8 sm:bottom-0 lg:right-8"
    >
      <div className="flex items-start gap-3">
        <Heart className="text-brand mt-0.5 size-5" />
        <div>
          <p className="text-brand text-sm font-bold whitespace-nowrap" aria-live="polite">
            {failed ? "—" : (count ?? "…")} acts of good
          </p>
          <p className="text-muted-foreground text-xs whitespace-nowrap">upcoming events near you</p>
        </div>
      </div>
    </Link>
  );
}
