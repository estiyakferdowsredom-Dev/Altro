import { ArrowRight, Mail } from "lucide-react";

/**
 * Email signup banner: coral band with a serif headline on the left
 * and an email input + CTA on the right.
 */
export function Newsletter() {
  return (
    <section className="bg-brand w-full">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 sm:py-14 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-white/80 text-xs font-bold tracking-[0.2em] uppercase">
            A little good in your inbox
          </p>
          <h2 className="font-serif mt-3 text-3xl font-semibold text-white sm:text-4xl">
            Stay close to what <span className="italic">matters.</span>
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/80">
            Local events, community stories, and gentle reminders that people
            are pretty wonderful.
          </p>
        </div>

        <form action="#" className="lg:justify-self-end lg:w-full lg:max-w-md">
          <div className="flex gap-2">
            <label className="bg-card relative flex h-11 flex-1 items-center gap-2 rounded-lg px-3">
              <Mail className="text-accent-slate size-4" />
              <input
                type="email"
                name="newsletter-email"
                required
                placeholder="Your email address"
                className="text-accent-slate placeholder:text-muted-foreground w-full bg-transparent text-sm outline-none"
              />
            </label>
            <button
              type="submit"
              className="bg-accent-slate text-primary-foreground hover:bg-accent-slate/90 inline-flex h-11 shrink-0 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors"
            >
              Keep me in the loop
              <ArrowRight className="size-4" />
            </button>
          </div>
          <p className="mt-2 text-center text-[11px] text-white/70">
            No spam, just good news you can unsubscribe from.
          </p>
        </form>
      </div>
    </section>
  );
}
