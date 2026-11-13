import Link from "next/link";
import { ArrowRight, Menu } from "lucide-react";
import { Logo } from "@/components/site/logo";

const links = [
  { href: "#", label: "Home", active: true },
  { href: "/upcoming-events", label: "Upcoming events" },
  { href: "#impact", label: "Our impact" },
];

export function Navbar() {
  return (
    <header className="bg-background sticky top-0 z-50 w-full">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                link.active
                  ? "text-foreground border-brand border-b-2 pb-0.5"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions — logged-out state for now.
            TODO(auth): after login (Google/GitHub) is wired, swap this area for
            the logged-in version per REQUIREMENTS.md: profile picture (hover
            shows display name) with a dropdown — Create Event, Manage Events,
            Joined Events — plus a Logout button. */}
        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="#login"
            className="text-foreground hidden text-sm font-semibold hover:opacity-70 sm:block"
          >
            Log In
          </Link>
          <Link
            href="#join"
            className="bg-brand text-primary-foreground hover:bg-brand/90 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors"
          >
            Join Altro
            <ArrowRight className="size-4" />
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="text-foreground inline-flex size-9 items-center justify-center lg:hidden"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  );
}
