# Project Guidelines

> **Product requirements live in `REQUIREMENTS.md`** — read it before starting any feature work; it defines the pages, auth system, event features, and UI standards.

## Project Structure

- Next.js App Router project (Next 16, React 19). Routes live in `src/app/`; keep route-specific files in their route folder. Use TypeScript (`.ts`/`.tsx`).
- Components are Server Components by default. Add `"use client"` only when browser APIs, state, effects, or event handlers are needed.
- Path alias `@/*` maps to `./src/*`.

## UI Components (shadcn / Base UI)

- `src/components/ui/` contains a pre-installed shadcn/ui set (style `base-nova`, configured in `components.json`). Use these components instead of rebuilding primitives.
- These components are built on **Base UI** (`@base-ui/react`), not Radix. Do not introduce Radix imports or copy docs/code written for radix-based shadcn components.
- Add new primitives with `npx shadcn add <component>` so they match the configured style; don't hand-write them against Radix examples.
- Tailwind v4 is CSS-first: there is no `tailwind.config` file. Theme tokens and variants live in `src/app/globals.css` (`@theme inline`, `@custom-variant dark`). Edit that file to change tokens.

## Development

- Install dependencies with `npm install`.
- Run the development server with `npm run dev`.
- Verify changes with `npm run lint` and `npm run build` (build is also the typecheck — there is no separate typecheck script). There are no tests configured.
- Keep `eslint-config-next` aligned with the installed Next major (currently `16.x`). The flat `eslint.config.mjs` imports `eslint-config-next/core-web-vitals` directly, which only works with the flat-config exports in 16.x — the 15.x release fails with `ERR_MODULE_NOT_FOUND` / `nextVitals is not iterable`.
- `next.config.ts` enables `reactCompiler` and `cacheComponents`. Don't add manual `useMemo`/`useCallback`/`memo` unless there is a measured need — the React Compiler handles memoization.
- Avoid adding dependencies when the existing Next.js, React, Tailwind CSS, and shadcn/Base UI setup is sufficient.

## Product State (see `REQUIREMENTS.md`)

- `src/components/site/` holds the finished themed sections (banner, gallery, newsletter, footer, navbar). Per requirements, keep them as-is; don't restyle or restructure them.
- Auth and database are expected (email/password + one social login, MongoDB) but **not yet wired** — no DB/auth dependencies are installed. `--brand` tokens in `globals.css` are the terracotta button style used site-wide.
- `src/lib/highlighter.tsx`, `src/hooks/use-highlighted-code.ts`, and deps like `shiki`/`cmdk`/`input-otp`/`embla` are unused shadcn scaffold leftovers; nothing imports them.

## Changes

- Follow the existing formatting and Tailwind CSS conventions.
