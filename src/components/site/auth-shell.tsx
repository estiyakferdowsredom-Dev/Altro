import type { ReactNode } from "react";

/** Shared centered card layout for Login and Register pages. */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <main className="bg-cream flex flex-1 items-center justify-center px-4 py-14">
      <div className="bg-background border-ink/10 w-full max-w-md rounded-2xl border p-7 shadow-sm sm:p-9">
        <h1 className="text-ink font-serif text-3xl font-semibold sm:text-4xl">
          {title}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">{subtitle}</p>
        {children}
        <div className="text-muted-foreground mt-6 text-center text-sm">{footer}</div>
      </div>
    </main>
  );
}

export function FieldLabel({ htmlFor, children }: { htmlFor: string; children: ReactNode }) {
  return (
    <label htmlFor={htmlFor} className="text-foreground mb-1.5 block text-sm font-semibold">
      {children}
    </label>
  );
}

export const fieldClass =
  "border-ink/20 bg-background text-foreground placeholder:text-muted-foreground focus:border-brand w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none";
