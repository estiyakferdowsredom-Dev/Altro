import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Navbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = { title: "About us — Altro" };

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <section
          id="about"
          className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8"
        >
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Who we are</p>
          <h1 className="text-ink font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            Small acts, <span className="text-brand italic">shared purpose.</span>
          </h1>
          <p className="text-ink/70 mt-4 max-w-2xl text-[15px] leading-relaxed">
            Altro is a neighborhood-first community platform. We make it easy to find a good deed
            nearby, show up for it, and meet the people who care about the same things you do.
          </p>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Local by design",
                body: "Every event is hosted by someone who lives near you. Change starts on your own street.",
              },
              {
                title: "Open to everyone",
                body: "No experience or special equipment needed — just a little time and a willingness to help.",
              },
              {
                title: "Built together",
                body: "Hosts, volunteers and neighbors shape what we do next. The best ideas come from the people showing up.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-background border-ink/15 rounded-xl border p-6"
              >
                <h2 className="text-ink font-serif text-xl font-semibold">{item.title}</h2>
                <p className="text-ink/65 mt-2 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="stories" className="bg-background/40 scroll-mt-20 w-full">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">From the community</p>
            <h2 className="text-ink font-serif mt-3 text-3xl font-semibold sm:text-4xl">
              Stories from the <span className="text-brand italic">neighborhood.</span>
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  src: "/community-dinner.jpg",
                  alt: "Neighbors sharing a meal together",
                  title: "A table for everyone",
                  body: "A shared meal turned a street of strangers into a group of friends.",
                },
                {
                  src: "/garden-day.jpg",
                  alt: "Volunteers tending a community garden",
                  title: "A garden comes back",
                  body: "One Saturday, a dozen hands and a neglected plot became a green corner.",
                },
                {
                  src: "/volunteers-boxes.jpg",
                  alt: "Volunteers packing donation boxes",
                  title: "Boxes that travel far",
                  body: "A small donation drive grew into a monthly habit for the whole block.",
                },
              ].map((story) => (
                <article
                  key={story.title}
                  className="bg-background border-ink/15 overflow-hidden rounded-xl border"
                >
                  <div className="relative h-44">
                    <Image src={story.src} alt={story.alt} fill className="object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="text-ink font-serif text-lg font-semibold">{story.title}</h3>
                    <p className="text-ink/65 mt-2 text-sm leading-relaxed">{story.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="partner" className="scroll-mt-20 w-full">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Partner with us</p>
            <h2 className="text-ink font-serif mt-3 text-3xl font-semibold sm:text-4xl">
              Bring your <span className="text-brand italic">team along.</span>
            </h2>
            <p className="text-ink/70 mt-4 max-w-2xl text-[15px] leading-relaxed">
              Local businesses, schools and clubs can host an event, sponsor supplies, or simply
              give their people a day to volunteer together. Tell us what you can offer and we&apos;ll
              find a place for it.
            </p>
            <Link
              href="/support#contact"
              className="bg-brand hover:bg-brand/90 text-white mt-6 inline-flex h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors"
            >
              Get in touch
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
