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
export const BACKEND_URL = "http://localhost:8000";

// Route of the upcoming-events page; requirements say to redirect there on success.
export const UPCOMING_EVENTS_HREF = "/upcoming-events";

// Parse "yyyy-mm-dd" as a LOCAL date (new Date("yyyy-mm-dd") is UTC — shifts the day).
export function parseEventDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}
