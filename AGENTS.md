# Project Guidelines

> **Product requirements live in `REQUIREMENTS.md`** — read it before starting feature work. This file covers only repo conventions and gotchas.

## Architecture

- Two apps in one repo: Next.js 16 App Router frontend at the root, and an Express + MongoDB API in `Backend_server/` (plain ESM `index.js`, its own `package.json`/`node_modules`). There are no Next API routes.
- Auth is BetterAuth on the Express side: `Backend_server/auth.js` defines the instance (MongoDB adapter + JWT plugin + password-rule hook); its API is mounted at `/api/auth/*` in `index.js`. The React client is `src/lib/auth-client.ts`; `AuthProvider` maps BetterAuth's `image` to our `photoURL`. Old custom `/register`, `/login`, `/me`, `/logout` endpoints are gone.
- Event pages fetch the Express API directly from client components using `BACKEND_URL` (`process.env.NEXT_PUBLIC_BACKEND_URL`, falling back to `http://localhost:8000`). Add new endpoints to `Backend_server/index.js`, not `src/app/api/`.
- `src/lib/events.ts` is the shared event model: `EVENT_TYPES`, `EventDoc`, `BACKEND_URL`, date helpers. The backend duplicates the field list and validation rules — keep both in sync.
- `src/app/upcoming-events/card.tsx` (`EventCard`) is imported by the home-page `RecentEvents` section; it is shared despite living in a route folder.
- Path alias `@/*` maps to `./src/*`.

## Running & verifying

- Frontend: `npm install` then `npm run dev` (port 3000).
- Backend: `cd Backend_server && npm install`; create `.env` with `MONGODB_URI`, `BETTER_AUTH_SECRET` (32+ chars), `BETTER_AUTH_URL=http://localhost:8000`, and optionally the Google credentials (see `.env.example`); run `node index.js` (port 8000 is hardcoded, there is no dev script).
  - Start it from inside `Backend_server/` — `dotenv/config` loads `.env` from the current working directory.
- Google login needs `GOOGLE_CLIENT_ID` + `GOOGLE_CLIENT_SECRET` in the backend `.env` and a Google Console redirect URI of `http://localhost:8000/api/auth/callback/google`; `/auth-config` tells the UI whether to show the button. The only frontend env var is `NEXT_PUBLIC_BACKEND_URL` (inlined at build time, unset in development).
- Keep CORS `credentials: true` for `http://localhost:3000`: the BetterAuth session cookie is cross-origin (SameSite=Lax works on localhost). The BetterAuth handler is mounted BEFORE `express.json()`; don't reorder.
- Both servers must run for event/auth pages; the UI errors say "is the backend running on port 8000?".
- Verify with `npm run lint` and `npm run build`. Build is the typecheck; there are no tests.

## Event data rules (don't break these)

- Event dates are stored as `"yyyy-mm-dd"` strings so MongoDB sorts/filters them lexicographically. Use `parseEventDate` for display: `new Date("yyyy-mm-dd")` parses as UTC and shifts the day in local time.
- `GET /events` returns only `status: "published"` events whose date is today or later, soonest first. Drafts are not exposed anywhere yet.
- `nidImage` (organizer ID) is stored but must never appear in public responses; the detail endpoint returns `organizerVerified: boolean` instead. Keep this invariant when adding endpoints.
- `creatorEmail` comes from the logged-in BetterAuth session — `POST /create-event` uses `requireAuth` and stores `req.user.email` (mapped from `session.user.email`). Manage/Joined ownership checks depend on this value.
- Published events require type, location, date, and time (future dates only); drafts require a title only. Validation is mirrored in `create-event-form.tsx` and `index.js`; change both.

## UI conventions

- shadcn components use style `base-nova` built on **Base UI**, not Radix. Compose with the `render` prop (`<DialogClose render={<Button />} />`), not `asChild`. Add primitives with `npx shadcn add <component>`.
- Base UI `DropdownMenuLabel` must live inside a `DropdownMenuGroup` — otherwise logged-in pages crash at runtime with `MenuGroupContext is missing`.
- Tailwind v4 is CSS-first: no `tailwind.config`. Theme tokens live in `src/app/globals.css` (`--brand` terracotta, `--accent-slate` dark surfaces, `--cream`, `--ink` for text/borders/chips; `font-serif` = Playfair). Use these tokens instead of ad-hoc colors. In dark mode `--ink` flips to near-white while `--accent-slate` stays a dark surface — don't use `text-accent-slate` for body text or put `text-primary-foreground` on brand/slate buttons (use `text-white`). Hero text over the photo is always `text-white` with a fixed black scrim, regardless of theme.
- `next.config.ts` enables `reactCompiler` and `cacheComponents`. Don't add manual `useMemo`/`useCallback`/`memo`.
- With `cacheComponents` (PPR), don't read the clock during render — follow the `useClientToday` pattern (`useSyncExternalStore`) in `create-event-form.tsx`. Dynamic route params are read inside a `<Suspense>` boundary in a client child (see `events/[id]/page.tsx`).
- Remote event thumbnails are arbitrary user URLs, so plain `<img>` plus an eslint-disable is intentional. Don't switch to `next/image` without adding `remotePatterns`.
- Keep `eslint-config-next` on the installed Next major (16.x); the flat config imports its subpath exports, which 15.x does not provide.

## Product state

- Auth is BetterAuth: `Backend_server/auth.js` (MongoDB adapter, JWT plugin, password-rule hook) + `/api/auth/*` endpoints; React client in `src/lib/auth-client.ts`, state in `AuthProvider`/`useAuth` (`src/lib/auth-context.tsx`). Toasts use `toast.add(...)` from `@/components/ui/toast`, mounted once by `<Toaster>` in layout.
- Protected APIs validate the BetterAuth session via `req.headers` in `requireAuth` (`auth.api.getSession` + `fromNodeHeaders`); `req.user` is `{ id, name, email, photoURL }` (image→photoURL mapping).
- Password rules are mirrored client-side (`src/lib/auth.ts`) and server-side (`auth.js` before-hook on `/sign-up/email`): uppercase + lowercase + at least 6 characters.
- The JWT plugin issues verifiable JWTs at `/api/auth/token` — useful if an examiner asks for literal JWT validation. The primary session is still the `better-auth.session_token` cookie.
- `/login`, `/register`, `/create-event`, `/joined-events`, `/manage-events`, `/profile` all exist with real data. Join writes to `joinedBy`; Joined/Manage are BetterAuth-protected; Manage enforces `creatorEmail` ownership on PATCH/DELETE. Shared `validateEvent` in `src/lib/events.ts` is used by Create and Manage forms.
- Theme toggle: `ThemeProvider` in `src/components/site/theme-provider.tsx` + pre-paint script in layout + `.dark` overrides in `globals.css`. Navbar has the sun/moon button. Extra feature: "Joined" badge + going count on `EventCard`.
- Banner, gallery, newsletter, and footer are finished per `REQUIREMENTS.md` — don't restyle them. `WhySection` is intentionally commented out in `src/app/page.tsx`.
- Unused scaffold to leave alone: `src/lib/highlighter.tsx` + `src/hooks/use-highlighted-code.ts` (`shiki`), and UI primitives like `command` (`cmdk`), `carousel` (`embla`), and `input-otp` that no route imports.
