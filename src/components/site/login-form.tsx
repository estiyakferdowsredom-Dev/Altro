"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useAuth } from "@/lib/auth-context";
import { GoogleLoginButton } from "@/components/site/google-login-button";
import { FieldLabel, fieldClass } from "@/components/site/auth-shell";

export function LoginForm() {
  const { signIn } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    const result = await signIn(email, password);
    setBusy(false);
    toast.add({
      type: result.ok ? "success" : "error",
      title: result.ok ? "Welcome back!" : "Login failed",
      description: result.message,
    });
    if (result.ok) {
      const next = new URLSearchParams(window.location.search).get("next") || "/";
      router.push(next);
    }
  }

  return (
    <>
      <form onSubmit={submit} className="mt-7 space-y-4">
        <div>
          <FieldLabel htmlFor="login-email">Email</FieldLabel>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="you@example.com"
            className={fieldClass}
          />
        </div>
        <div>
          <FieldLabel htmlFor="login-password">Password</FieldLabel>
          <input
            id="login-password"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Your password"
            className={fieldClass}
          />
        </div>
        <button
          type="submit"
          disabled={busy}
          className="bg-brand hover:bg-brand/90 text-white h-11 w-full rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
        >
          {busy ? "Logging in…" : "Log in"}
        </button>
      </form>

      <div className="my-6 flex items-center gap-3">
        <span className="bg-ink/15 h-px flex-1" />
        <span className="text-muted-foreground text-xs uppercase">or</span>
        <span className="bg-ink/15 h-px flex-1" />
      </div>
      <GoogleLoginButton />

      <span className="text-brand mt-6 block text-center text-xs font-semibold">
        <Link href="/register">New here? Create an account →</Link>
      </span>
    </>
  );
}
