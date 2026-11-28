"use client";

import { useEffect, useState } from "react";

import { BACKEND_URL } from "@/lib/events";

type Stats = {
  volunteers: number;
  neighbors: number;
  localEvents: number;
  communities: number;
};

const labels = ["Volunteer sign-ups", "Neighbors connected", "Local events", "Communities growing"];

// Counts come from the public /stats endpoint so the strip follows the database.
export function StatsStrip() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND_URL}/stats`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: Stats) => setStats(data))
      .catch(() => setFailed(true));
  }, []);

  const values = stats
    ? [stats.volunteers, stats.neighbors, stats.localEvents, stats.communities]
    : null;

  return (
    <div className="bg-accent-slate">
      <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {labels.map((label, index) => (
          <div
            key={label}
            className="border-white/15 flex items-baseline gap-3 border-b px-2 py-8 first:border-b-0 sm:border-x sm:px-6 lg:border-b-0 lg:py-9"
          >
            <span
              className="font-serif text-brand-100 text-3xl font-semibold sm:text-4xl"
              aria-live="polite"
            >
              {failed ? "—" : values ? values[index].toLocaleString() : "…"}
            </span>
            <span className="text-white/75 text-[11px] font-semibold tracking-[0.15em] uppercase">
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
