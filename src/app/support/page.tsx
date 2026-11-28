import Link from "next/link";

import { Navbar } from "@/components/site/navbar";
import { SiteFooter } from "@/components/site/site-footer";

export const metadata = { title: "Support — Altro" };

const faqs = [
  {
    question: "How do I join an event?",
    answer:
      "Create an account, open any event from the upcoming events page, and choose Join. Your name is added to the volunteer list and the event appears under Joined events.",
  },
  {
    question: "How do I post my own event?",
    answer:
      "Log in and choose Create event. Fill in the details, publish it, and it will appear in the upcoming events list for neighbors to find.",
  },
  {
    question: "Can I edit or cancel an event I posted?",
    answer:
      "Yes. Go to Manage events to update the details, change its status, or delete it. You only see events you created.",
  },
];

export default function SupportPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="bg-cream flex flex-1 flex-col">
        <section id="help" className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Support</p>
          <h1 className="text-ink font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
            Here to <span className="text-brand italic">help.</span>
          </h1>
          <p className="text-ink/70 mt-4 max-w-2xl text-[15px] leading-relaxed">
            Quick answers to the questions we hear most. If you still need a hand, reach out below.
          </p>

          <div className="mt-8 max-w-3xl space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="bg-background border-ink/15 group rounded-xl border px-5 py-4"
              >
                <summary className="text-ink cursor-pointer font-semibold">{faq.question}</summary>
                <p className="text-ink/65 mt-3 text-sm leading-relaxed">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="bg-background/40 scroll-mt-20 w-full">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Contact</p>
            <h2 className="text-ink font-serif mt-3 text-3xl font-semibold sm:text-4xl">
              Say <span className="text-brand italic">hello.</span>
            </h2>
            <p className="text-ink/70 mt-4 max-w-2xl text-[15px] leading-relaxed">
              Questions about an event, a partnership, or something else? Write to us and a neighbor
              will get back to you.
            </p>
            <a
              href="mailto:hello@altro.org"
              className="bg-brand hover:bg-brand/90 text-white mt-6 inline-flex h-11 items-center rounded-lg px-5 text-sm font-semibold transition-colors"
            >
              hello@altro.org
            </a>
          </div>
        </section>

        <section id="safety" className="scroll-mt-20 w-full">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Safety</p>
            <h2 className="text-ink font-serif mt-3 text-3xl font-semibold sm:text-4xl">
              Show up <span className="text-brand italic">safely.</span>
            </h2>
            <ul className="text-ink/70 mt-5 max-w-2xl space-y-3 text-[15px] leading-relaxed">
              <li>• Follow the instructions from the event host and local rules.</li>
              <li>• Bring your own water, sun protection and comfortable clothing when needed.</li>
              <li>• Let a friend know where you are if you are heading somewhere new.</li>
              <li>• If something feels wrong, contact the host and local services right away.</li>
            </ul>
            <Link
              href="/upcoming-events"
              className="text-brand mt-6 inline-flex items-center gap-1.5 text-sm font-semibold hover:underline"
            >
              Find an event
            </Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
