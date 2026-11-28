"use client";

import { createContext, useContext, type ReactNode } from "react";
import { authClient } from "@/lib/auth-client";
import type { AuthResult, AuthUser } from "@/lib/auth";

type AuthContextValue = {
  user: AuthUser | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<AuthResult>;
  signUp: (input: {
    name: string;
    email: string;
    photoURL: string;
    password: string;
  }) => Promise<AuthResult>;
  signOut: () => Promise<AuthResult>;
};

const AuthContext = createContext<AuthContextValue | null>(null);

function messageOf(error: { message?: string | null } | null | undefined, fallback: string) {
  return error?.message || fallback;
}

const NETWORK_MESSAGE = "Cannot reach the server — is the backend running on port 8000?";

async function callAuth<T extends { error?: { message?: string | null } | null }>(
  call: () => Promise<T>,
  fallback: string
): Promise<AuthResult> {
  try {
    const { error } = await call();
    return { ok: !error, message: error ? messageOf(error, fallback) : undefined };
  } catch {
    return { ok: false, message: NETWORK_MESSAGE };
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, isPending } = authClient.useSession();
  // BetterAuth calls the profile image `image`; the rest of our UI uses `photoURL`.
  const user: AuthUser | null = session?.user
    ? {
        name: session.user.name,
        email: session.user.email,
        photoURL: session.user.image || null,
      }
    : null;

  async function signIn(email: string, password: string): Promise<AuthResult> {
    return callAuth(() => authClient.signIn.email({ email, password }), "Login failed.");
  }

  async function signUp(input: {
    name: string;
    email: string;
    photoURL: string;
    password: string;
  }): Promise<AuthResult> {
    return callAuth(
      () =>
        authClient.signUp.email({
          name: input.name,
          email: input.email,
          password: input.password,
          image: input.photoURL || undefined,
        }),
      "Registration failed."
    );
  }

  async function signOut(): Promise<AuthResult> {
    return callAuth(() => authClient.signOut(), "Logout failed.");
  }

  return (
    <AuthContext.Provider value={{ user, loading: isPending, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>.");
  return context;
}
