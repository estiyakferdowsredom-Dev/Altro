"use client";

import { useEffect, useState } from "react";

import { BACKEND_URL } from "@/lib/events";

type Stats = { neighbors: number; avatars?: string[] };

// Until users add a profile photo, keep the bundled avatars as a visual fallback.
const fallbackAvatars = ["/avatar-12.jpg", "/avatar-32.jpg", "/avatar-45.jpg", "/avatar-56.jpg"];

export function NeighborsInvolved() {
  const [neighbors, setNeighbors] = useState<number | null>(null);
  const [avatars, setAvatars] = useState<string[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    fetch(`${BACKEND_URL}/stats`)
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data: Stats) => {
        setNeighbors(data.neighbors);
        if (Array.isArray(data.avatars)) setAvatars(data.avatars);
      })
      .catch(() => setFailed(true));
  }, []);

  const shown = avatars.length > 0 ? avatars : fallbackAvatars;

  return (
    <div className="mt-10 flex items-center gap-3">
      <div className="flex -space-x-2.5">
        {shown.map((src, index) => (
          // Profile images are arbitrary user URLs, so a plain img is intentional here.
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={`${src}-${index}`}
            src={src}
            alt=""
            width={32}
            height={32}
            className="size-8 rounded-full border-2 border-white/70 object-cover"
          />
        ))}
      </div>
      <div>
        <p className="text-white text-sm font-bold" aria-live="polite">
          {failed ? "—" : neighbors === null ? "…" : neighbors.toLocaleString()}
        </p>
        <p className="text-white/75 text-[11px] font-medium tracking-[0.15em] uppercase">
          Neighbors already involved
        </p>
      </div>
    </div>
  );
}
