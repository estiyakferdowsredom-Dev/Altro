import Link from "next/link";
import { Leaf } from "lucide-react";
import { cn } from "cn";

/**
 * Site logo. `light` renders the wordmark in white for dark backgrounds
 * (e.g. the footer); the default renders it in the foreground color.
 */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <span className="bg-brand flex size-8 items-center justify-center rounded-full">
        <Leaf className="size-4 fill-white text-white" />
      </span>
      <span
        className={cn(
          "text-lg font-bold tracking-[0.18em] uppercase",
          light ? "text-white" : "text-foreground"
        )}
      >
        Altro<span className="text-brand">.</span>
      </span>
    </Link>
  );
}
