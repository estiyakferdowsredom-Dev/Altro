import { createAuthClient } from "better-auth/react";
import { BACKEND_URL } from "@/lib/events";

// BetterAuth's API lives on the Express server (:8000), not in Next.
// Cookies are cross-origin during development, so credentials must be included.
export const authClient = createAuthClient({
  baseURL: BACKEND_URL,
  fetchOptions: { credentials: "include" },
});
