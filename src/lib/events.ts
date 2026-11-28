// Shared event model — single source of truth for the form, the cards and the API.

export const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Drive",
  "Blood Drive",
  "Teaching",
  "Animal Care",
  "Other",
] as const;

export type EventType = (typeof EVENT_TYPES)[number];

// Shape of a document in the charity_events.events collection (MongoDB _id as string).
export type EventDoc = {
  _id: string;
  title: string;
  description: string | null;
  eventType: EventType | null;
  thumbnail: string | null;
  location: string;
  eventDate: string; // "yyyy-mm-dd" — sorts lexicographically
  startTime: string | null;
  organizerName: string | null;
  organization: string | null;
  organizerEmail: string | null;
  nidImage: string | null;
  status: "draft" | "published";
  creatorEmail: string;
  joinedBy: string[];
  createdAt: string;
};

// Express backend (Backend_server/index.js) — API base URL.
// NEXT_PUBLIC_BACKEND_URL is inlined at build time, so set it in the Vercel
// project before deploying (it falls back to the local server for development).
export const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL?.replace(/\/$/, "") || "http://localhost:8000";

// Route of the upcoming-events page; requirements say to redirect there on success.
export const UPCOMING_EVENTS_HREF = "/upcoming-events";

// Parse "yyyy-mm-dd" as a LOCAL date (new Date("yyyy-mm-dd") is UTC — shifts the day).
export function parseEventDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// Shared validation for the Create and Update event forms (mirrored in index.js).
// `today` is passed in as "yyyy-mm-dd" so renders never read the clock directly.
export type EventFormValues = {
  title: string;
  description: string;
  eventType: string | null;
  thumbnail: string;
  location: string;
  eventDate: string;
  startTime: string;
  status: "draft" | "published";
};

export function validateEvent(values: EventFormValues, today: string): string | null {
  if (!values.title.trim()) return "Give your event a title first.";
  if (values.status === "draft") return null;
  if (values.thumbnail && !/^https?:\/\/\S+$/.test(values.thumbnail)) {
    return "Thumbnail image URL must start with http:// or https://.";
  }
  if (!values.eventType) return "Choose an event type.";
  if (!values.location.trim()) return "Location is required.";
  if (!values.eventDate || !values.startTime) return "Pick an event date and start time.";
  // "Future only": today is allowed, yesterday is not.
  if (values.eventDate < today) return "Pick a future date — past dates aren't allowed.";
  return null;
}
