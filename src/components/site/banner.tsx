import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Play, Sprout } from "lucide-react";

import { ImpactCard } from "@/components/site/impact-card";
import { NeighborsInvolved } from "@/components/site/neighbors-involved";
import { StatsStrip } from "@/components/site/stats-strip";

export function Banner() {
  return (
    <section>
      <div className="relative min-h-[620px] overflow-hidden">
        <Image
          src="/community-children.jpg"
          alt="A group of smiling children from the community"
          fill
          priority
          className="object-cover"
        />
        <div className="from-black/75 via-black/30 absolute inset-0 bg-gradient-to-r to-transparent" />
        <div className="from-black/40 absolute inset-0 bg-gradient-to-t to-transparent" />

        <div className="relative mx-auto flex max-w-7xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-brand-100 flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase">
            <Sprout className="size-4" />
            Change starts close to home
          </p>

          <h1 className="text-white font-serif mt-6 max-w-xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Good grows when we do it{" "}
            <span className="text-brand-100 italic">together.</span>
          </h1>

          <p className="text-white/90 mt-6 max-w-md text-base leading-relaxed sm:text-lg">
            Discover meaningful ways to show up for your community. One event, one neighbor, one
            small act at a time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="/#events"
              className="bg-brand text-white hover:bg-brand/90 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors"
            >
              Find your next event
              <ArrowRight className="size-4" />
            </Link>
            <Link href="/about#stories" className="group flex items-center gap-3">
              <span className="bg-white/20 group-hover:bg-white/30 ring-white/60 flex size-9 items-center justify-center rounded-full ring-1 transition-colors">
                <Play className="fill-white text-white size-3.5" />
              </span>
              <span className="text-white text-sm font-semibold">See our story</span>
            </Link>
          </div>

          <NeighborsInvolved />

          {/* Floating impact card — live event count, links to the events page */}
          <ImpactCard />
        </div>
      </div>

      {/* Stats strip — live counts from /stats */}
      <StatsStrip />
    </section>
  );
}
