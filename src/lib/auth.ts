// Shared auth types and client-side rules (mirrored in Backend_server/index.js).

export type AuthUser = {
  name: string;
  email: string;
  photoURL: string | null;
};

export type AuthResult = { ok: boolean; message?: string };

export function passwordProblem(password: string): string | null {
  if (password.length < 6) return "Password must be at least 6 characters.";
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
    return "Password must include an uppercase and a lowercase letter.";
  }
  return null;
}
