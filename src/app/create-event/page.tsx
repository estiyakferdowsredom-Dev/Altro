import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";

import { Navbar } from "@/components/site/navbar";
import { RequireAuth } from "@/components/site/require-auth";
import { SiteFooter } from "@/components/site/site-footer";

import { CreateEventForm } from "./create-event-form";

const tips = [
  { heading: "Clear", rest: "about what volunteers will do" },
  { heading: "Welcoming", rest: "to all experience levels" },
  { heading: "Prepared", rest: "with supplies and safety info" },
];

export default function CreateEventPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <RequireAuth>
        <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">
            Host some good
          </p>
          <h1 className="text-ink font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            Create a new <span className="text-brand italic">event.</span>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-xl text-[15px] leading-relaxed">
            Bring people together around a cause you care about. We&rsquo;ll
            help with the rest.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-8">
            <CreateEventForm />

            {/* Side card: hosting tips (static, no functionality required) */}
            <aside className="bg-accent-slate text-white h-fit rounded-lg p-6 lg:self-start">
              <span className="bg-brand text-white flex size-10 items-center justify-center rounded-lg">
                <Sparkles className="size-5" />
              </span>
              <h2 className="font-serif mt-4 text-xl font-semibold">
                A great event is&hellip;
              </h2>
              <ul className="mt-4 space-y-3">
                {tips.map((tip) => (
                  <li key={tip.heading} className="flex items-start gap-2.5">
                    <Check className="text-brand-100 mt-0.5 size-4 shrink-0" />
                    <span className="text-sm leading-snug opacity-90">
                      <span className="font-semibold">{tip.heading}</span>{" "}
                      {tip.rest}
                    </span>
                  </li>
                ))}
              </ul>
              <Link
                href="#"
                className="text-brand-100 mt-5 inline-flex items-center gap-1.5 text-sm font-medium hover:underline"
              >
                Read our hosting guide
                <ArrowRight className="size-4" />
              </Link>
            </aside>
          </div>
        </div>
        </RequireAuth>
      </main>
      <SiteFooter />
    </div>
  );
}
