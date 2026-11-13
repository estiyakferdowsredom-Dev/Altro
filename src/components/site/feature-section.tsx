import { BadgeCheck, ChartLine, HandHeart, PenLine, Search, Wrench } from "lucide-react";

const features = [
  {
    icon: PenLine,
    title: "Create in minutes",
    text: "Publish a community event with a title, date, location and cover image — no paperwork, no friction.",
  },
  {
    icon: Search,
    title: "Discover & filter",
    text: "Browse upcoming events by type — cleanups, plantations, donation drives and more — sorted by date.",
  },
  {
    icon: HandHeart,
    title: "Join in one click",
    text: "Found something that moves you? Sign up for the event instantly and show up ready to help.",
  },
  {
    icon: Wrench,
    title: "Manage your events",
    text: "Edit details, update the plan or cancel — organizers stay in full control of their own events.",
  },
  {
    icon: BadgeCheck,
    title: "Verified organizers",
    text: "Organizers verify their identity, so you always know who's behind the event you're joining.",
  },
  {
    icon: ChartLine,
    title: "Track your impact",
    text: "Every event you join is saved to your profile — a growing record of the good you've done.",
  },
] as const;

/**
 * "Why Altro works" feature grid: six static cards showcasing app features.
 * Pure UI — no data fetching.
 */
export function FeatureSection() {
  return (
    <section id="features" className="bg-cream w-full">
      <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            Why Altro works
          </p>
          <h2 className="text-accent-slate font-serif mt-3 text-3xl leading-tight font-semibold sm:text-4xl">
            Everything you need to <span className="text-brand italic">do good.</span>
          </h2>
          <p className="text-muted-foreground mt-3 text-[15px] leading-relaxed">
            From idea to impact — Altro walks with you the whole way.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="bg-background border-accent-slate/15 hover:border-brand/40 rounded-xl border p-6 transition hover:shadow-md"
            >
              <span className="bg-brand/15 text-brand flex size-10 items-center justify-center rounded-lg">
                <feature.icon className="size-5" />
              </span>
              <h3 className="text-accent-slate font-serif mt-4 text-lg font-semibold">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed">
                {feature.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
