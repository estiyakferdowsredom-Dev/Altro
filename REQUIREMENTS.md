# Project Requirements — Altro (community-service / charity platform)

Current theme: social development & community service. These are the binding requirements for the project (`AGENTS.md` covers repo conventions; this file covers what must be built).

## Layout & Page Structure

- **Navbar**: app logo/name, "Upcoming Events" link, plus:
  - **Conditional login/logout**: logged-out → Login button; logged-in → profile picture + Logout button.
  - Hovering the profile picture shows the user's display name.
  - **Profile picture dropdown**: Create Event, Manage Events, Joined Events — all three are private/protected routes.
- **Main section**: different pages render per route.
- **Footer**: eye-catching design with all relevant info (implemented: see `src/components/site/site-footer.tsx`).

## Authentication (email/password, no email verification / forgot password)

- **Login page**: email + password; social login via **Google OR GitHub (implement one)**; link to Register page. Navbar login button redirects here.
- **Register page**: name, email, photoURL, password; link to Login page.
- **Password validation**: must contain an uppercase letter, a lowercase letter, and be at least 6 characters; show an error/toast otherwise.
- Show a toast/SweetAlert on successful login and registration.

## Pages

### Home (public)
1. **Banner — done** (`src/components/site/banner.tsx`).
2. **Feature section**: showcase several app features (static).
3. **Recent upcoming events**: 6 events max, latest by date, **from the DB using MongoDB `.limit()`**; 2–3 column card grid; card content is up to us; dynamic data from Create Event page.
4. **Gallery — done** (`src/components/site/community-gallery.tsx`; static community-service photos).
5. **Newsletter — done** (`src/components/site/newsletter.tsx`; no functionality required).

### Create Event (private)
- Form fields: title, description, event type (dropdown: Cleanup, Plantation, Donation, …), thumbnail image URL, location, event date — future dates only (no past dates allowed).
- Store the **creator's email** with every event for later ownership validation.
- On success: success message, then redirect to Upcoming Events page.

### Upcoming Events (public)
- Grid of event cards: thumbnail, title, location, event type, event date, "View Event" button.
- **Only future events show here** (filtered by event date).

### Event Details (public — no login needed to view)
- Full event details + **Join Event** button.
- Joining stores join data (event + user) in the DB.
- Joining **requires login**; viewing does not.

### Joined Events (private)
- All events joined by the logged-in user, **sorted by event date**.

### Manage Events (private)
- List of events the logged-in user created; edit/update any field; delete works too.
- Only the creator can update/delete their own events (validate via stored creator email).

## UI Standards

- Unique design (community-service theme, not similar to prior projects/module examples).
- Consistent heading style (font/size/color) across all sections; balanced paragraph spacing; readable text.
- Uniform image sizes and spacing; grid layouts with equal-size images; equal card height/width; shared button style everywhere (defined by `--brand` terracotta buttons in `src/app/globals.css`).
- Navbar logo style must match the home page navbar (shared `Logo` component).
- Use the new **X logo** (not the old Twitter bird) — already inline in `site-footer.tsx`.
- Fully responsive: mobile, tablet, desktop.

## Current Notes

- Stack: Next.js App Router + React 19 + Tailwind v4 + shadcn (Base UI). Express + MongoDB API lives in `Backend_server/` on port 8000.
- Auth foundation is in place with BetterAuth (email/password + Google, JWT plugin, toasts, protected routes, conditional navbar). Google needs OAuth credentials in `Backend_server/.env` plus the port-8000 callback URI to activate the button. The frontend installs `better-auth` with `--legacy-peer-deps` because of an existing Babel peer conflict from shadcn.
- All required features are implemented: Join Event, Joined Events, Manage Events (edit/delete with ownership checks), create/update/auth validation, theme toggle, profile update, and the Joined badge/count extra feature. Remaining external step: set `BETTER_AUTH_SECRET` (and Google credentials if the button is wanted).
- Existing public section components already match the theme and stay as-is.
