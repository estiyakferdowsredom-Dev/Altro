"use client";

import Link from "next/link";
import { ArrowRight, Menu, Moon, Sun } from "lucide-react";
import { EventSearch } from "@/components/site/event-search";
import { Logo } from "@/components/site/logo";
import { useTheme } from "@/components/site/theme-provider";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/components/ui/toast";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const accountLinks = [
  { href: "/create-event", label: "Create Event" },
  { href: "/manage-events", label: "Manage Events" },
  { href: "/joined-events", label: "Joined Events" },
];

function Avatar({ name, photoURL }: { name: string; photoURL: string | null }) {
  if (!photoURL) {
    return (
      <span className="bg-brand text-white flex size-9 items-center justify-center rounded-full text-sm font-bold">
        {name.charAt(0).toUpperCase()}
      </span>
    );
  }
  return (
    // Avatar URLs come from users, so next/image would need remotePatterns for arbitrary hosts.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photoURL} alt={name} className="size-9 rounded-full object-cover" />
  );
}

export function Navbar() {
  const { user, loading, signOut } = useAuth();
  const { theme, toggle } = useTheme();

  const links = [
    { href: "/", label: "Home", active: true },
    { href: "/upcoming-events", label: "Upcoming events" },
    { href: "/#community", label: "Our impact" },
    // Private link: only appears once BetterAuth has a logged-in user.
    ...(user ? [{ href: "/create-event", label: "Create event" }] : []),
  ];

  async function logout() {
    const result = await signOut();
    toast.add({
      type: result.ok ? "success" : "error",
      title: result.ok ? "Logged out" : "Logout failed",
      description: result.message,
    });
  }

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

        {/* Actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          <EventSearch />
          <button
            type="button"
            onClick={toggle}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="text-foreground hover:bg-muted flex size-9 items-center justify-center rounded-full transition-colors"
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          {loading ? (
            <span className="bg-ink/10 size-9 animate-pulse rounded-full" />
          ) : user ? (
            <>
              <button
                type="button"
                onClick={logout}
                className="text-foreground hidden text-sm font-semibold hover:opacity-70 sm:block"
              >
                Logout
              </button>
              <DropdownMenu>
                <DropdownMenuTrigger className="group relative rounded-full outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Avatar name={user.name} photoURL={user.photoURL} />
                  {/* Hover name tooltip */}
                  <span className="bg-accent-slate pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded px-2 py-1 text-xs whitespace-nowrap text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {user.name}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" sideOffset={8}>
                  <DropdownMenuGroup>
                    <DropdownMenuLabel>
                      <span className="block font-semibold">{user.name}</span>
                      <span className="text-muted-foreground block text-xs font-normal">
                        {user.email}
                      </span>
                    </DropdownMenuLabel>
                  </DropdownMenuGroup>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem render={<Link href="/profile" />}>
                    My profile
                  </DropdownMenuItem>
                  {accountLinks.map((item) => (
                    <DropdownMenuItem key={item.href} render={<Link href={item.href} />}>
                      {item.label}
                    </DropdownMenuItem>
                  ))}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="sm:hidden">
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-foreground hidden text-sm font-semibold hover:opacity-70 sm:block"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="bg-brand text-white hover:bg-brand/90 inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors"
              >
                Join Altro
                <ArrowRight className="size-4" />
              </Link>
            </>
          )}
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
