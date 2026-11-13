import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Play, Sprout } from "lucide-react";

const stats = [
  { value: "18k", label: "Volunteer hours" },
  { value: "6.2k", label: "Neighbors connected" },
  { value: "240", label: "Local events" },
  { value: "34", label: "Communities growing" },
];

const involvedAvatars = ["/avatar-12.jpg", "/avatar-32.jpg", "/avatar-45.jpg", "/avatar-56.jpg"];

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
        <div className="from-foreground/60 via-foreground/20 absolute inset-0 bg-gradient-to-r to-transparent" />
        <div className="from-foreground/30 absolute inset-0 bg-gradient-to-t to-transparent" />

        <div className="relative mx-auto flex max-w-7xl flex-col px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <p className="text-brand-100 flex items-center gap-2 text-xs font-bold tracking-[0.2em] uppercase">
            <Sprout className="size-4" />
            Change starts close to home
          </p>

          <h1 className="text-background font-serif mt-6 max-w-xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-6xl lg:text-7xl">
            Good grows when we do it{" "}
            <span className="text-brand-100 italic">together.</span>
          </h1>

          <p className="text-background/90 mt-6 max-w-md text-base leading-relaxed sm:text-lg">
            Discover meaningful ways to show up for your community. One event, one neighbor, one
            small act at a time.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              href="#events"
              className="bg-brand text-primary-foreground hover:bg-brand/90 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors"
            >
              Find your next event
              <ArrowRight className="size-4" />
            </Link>
            <Link href="#story" className="group flex items-center gap-3">
              <span className="bg-background/20 group-hover:bg-background/30 ring-background/60 flex size-9 items-center justify-center rounded-full ring-1 transition-colors">
                <Play className="fill-background text-background size-3.5" />
              </span>
              <span className="text-background text-sm font-semibold">See our story</span>
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="flex -space-x-2.5">
              {involvedAvatars.map((src) => (
                <Image
                  key={src}
                  src={src}
                  alt=""
                  width={32}
                  height={32}
                  className="size-8 rounded-full border-2 border-white/70 object-cover"
                />
              ))}
            </div>
            <div>
              <p className="text-background text-sm font-bold">12,400+</p>
              <p className="text-background/70 text-[11px] font-medium tracking-[0.15em] uppercase">
                Neighbors already involved
              </p>
            </div>
          </div>

          {/* Floating impact card */}
          <div className="bg-card mt-10 self-end rounded-lg p-4 shadow-lg sm:absolute sm:right-6 sm:mt-0 sm:mb-8 sm:bottom-0 lg:right-8">
            <div className="flex items-start gap-3">
              <Heart className="text-brand mt-0.5 size-5" />
              <div>
                <p className="text-brand text-sm font-bold whitespace-nowrap">342 acts of good</p>
                <p className="text-muted-foreground text-xs whitespace-nowrap">
                  happening this month
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats strip */}
      <div className="bg-accent-slate">
        <div className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-accent-slate-border flex items-baseline gap-3 border-b px-2 py-8 first:border-b-0 sm:border-x sm:px-6 lg:border-b-0 lg:py-9"
            >
              <span className="font-serif text-brand-100 text-3xl font-semibold sm:text-4xl">
                {stat.value}
              </span>
              <span className="text-background/70 text-[11px] font-semibold tracking-[0.15em] uppercase">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
