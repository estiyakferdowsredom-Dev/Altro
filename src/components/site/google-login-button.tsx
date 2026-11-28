"use client";

import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { BACKEND_URL } from "@/lib/events";

/**
 * Google sign-in through BetterAuth's OAuth redirect flow.
 * The button stays hidden until the backend confirms Google is configured.
 */
export function GoogleLoginButton() {
  const [enabled, setEnabled] = useState<boolean | null>(null);

  useEffect(() => {
    fetch(`${BACKEND_URL}/auth-config`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setEnabled(Boolean(data?.googleEnabled)))
      .catch(() => setEnabled(false));
  }, []);

  async function signInWithGoogle() {
    const next = new URLSearchParams(window.location.search).get("next") || "/";
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: new URL(next, window.location.origin).toString(),
    });
    if (error) {
      toast.add({
        type: "error",
        title: "Google sign-in failed",
        description: error.message ?? "Please try again.",
      });
    }
  }

  if (enabled === null) {
    return <div className="bg-ink/10 h-11 animate-pulse rounded-lg" />;
  }
  if (!enabled) {
    return (
      <div className="text-muted-foreground text-center text-xs">
        Google sign-in is available once the site owner configures Google OAuth credentials.
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={signInWithGoogle}
      className="border-ink/20 text-foreground hover:bg-muted flex h-11 w-full items-center justify-center gap-3 rounded-lg border text-sm font-semibold transition-colors"
    >
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
        />
        <path
          fill="#34A853"
          d="M12 23c2.97 0 5.46-.98 7.28-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z"
        />
        <path
          fill="#FBBC05"
          d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84z"
        />
        <path
          fill="#EA4335"
          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1A11 11 0 0 0 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51z"
        />
      </svg>
      Continue with Google
    </button>
  );
}
