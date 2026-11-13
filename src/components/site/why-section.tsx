import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";

const checklist = [
  "Local events, thoughtfully verified",
  "Welcoming to every age and ability",
  "Your impact, celebrated and shared",
];

/**
 * "Why Altro" split section: photo collage on the left,
 * heading + checklist on the right. Cream background.
 */
export function WhySection() {
  return (
    <section id="impact" className="bg-cream w-full">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Left: image collage */}
        <div className="grid grid-cols-5 gap-2 sm:gap-3">
          <div className="col-span-3 relative aspect-[3/4] overflow-hidden rounded-sm">
            <Image
              src="/hands-huddle.jpg"
              alt="Volunteers stacking hands in a circle"
              fill
              className="object-cover"
            />
          </div>
          <div className="col-span-2 flex flex-col gap-2 sm:gap-3">
            <div className="relative flex-1 overflow-hidden rounded-sm">
              <Image
                src="/kids-learning.jpg"
                alt="Children taking part in an after-school program"
                fill
                className="object-cover"
              />
            </div>
            <figure className="bg-plum text-background rounded-sm p-5 leading-snug">
              <Quote className="text-brand-100 size-5" />
              <blockquote className="font-serif text-lg italic">
                &ldquo;I came to help. I left feeling at home.&rdquo;
              </blockquote>
            </figure>
          </div>
        </div>

        {/* Right: copy */}
        <div>
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            Why Altro
          </p>
          <h2 className="text-accent-slate font-serif mt-4 text-4xl leading-tight font-semibold sm:text-5xl">
            Community isn&rsquo;t a place.{" "}
            <span className="text-brand italic">
              It&rsquo;s something we practice.
            </span>
          </h2>
          <p className="text-muted-foreground mt-5 max-w-md text-[15px] leading-relaxed">
            We believe real change begins when people feel connected&mdash;to a
            cause, to a place, and to each other. Altro makes those connections
            easier to find and meaningful to keep.
          </p>

          <ul className="mt-7 space-y-3.5">
            {checklist.map((item) => (
              <li key={item} className="flex items-center gap-3">
                <span className="bg-brand/15 text-brand flex size-5 shrink-0 items-center justify-center rounded-full">
                  <Check className="size-3" strokeWidth={3} />
                </span>
                <span className="text-foreground/80 text-sm font-medium">
                  {item}
                </span>
              </li>
            ))}
          </ul>

          <Link
            href="#story"
            className="bg-accent-slate hover:bg-accent-slate/90 mt-9 inline-flex h-10 items-center gap-2 rounded-lg px-5 text-sm font-semibold text-white transition-colors"
          >
            Our story
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
