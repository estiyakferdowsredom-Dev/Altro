"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { useAuth } from "@/lib/auth-context";
import { passwordProblem } from "@/lib/auth";
import { FieldLabel, fieldClass } from "@/components/site/auth-shell";

export function RegisterForm() {
  const { signUp } = useAuth();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    const problem = passwordProblem(password);
    if (problem) {
      toast.add({ type: "error", title: "Weak password", description: problem });
      return;
    }

    setBusy(true);
    const result = await signUp({ name, email, photoURL, password });
    setBusy(false);
    toast.add({
      type: result.ok ? "success" : "error",
      title: result.ok ? "Welcome to Altro!" : "Registration failed",
      description: result.message,
    });
    if (result.ok) router.push("/");
  }

  return (
    <form onSubmit={submit} className="mt-7 space-y-4">
      <div>
        <FieldLabel htmlFor="register-name">Name</FieldLabel>
        <input
          id="register-name"
          required
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Your display name"
          className={fieldClass}
        />
      </div>
      <div>
        <FieldLabel htmlFor="register-email">Email</FieldLabel>
        <input
          id="register-email"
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
        <FieldLabel htmlFor="register-photo">Photo URL</FieldLabel>
        <input
          id="register-photo"
          type="url"
          value={photoURL}
          onChange={(event) => setPhotoURL(event.target.value)}
          placeholder="https://example.com/your-photo.jpg"
          className={fieldClass}
        />
        <p className="text-muted-foreground mt-1 text-xs">Optional — used for your profile picture.</p>
      </div>
      <div>
        <FieldLabel htmlFor="register-password">Password</FieldLabel>
        <input
          id="register-password"
          type="password"
          required
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="At least 6 characters"
          className={fieldClass}
        />
        <p className="text-muted-foreground mt-1 text-xs">
          Must include an uppercase letter, a lowercase letter, and be at least 6 characters.
        </p>
      </div>
      <button
        type="submit"
        disabled={busy}
        className="bg-brand hover:bg-brand/90 text-white h-11 w-full rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
      >
        {busy ? "Creating account…" : "Create account"}
      </button>
      <span className="text-brand block text-center text-xs font-semibold">
        <Link href="/login">Already have an account? Log in →</Link>
      </span>
    </form>
  );
}
