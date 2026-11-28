"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import {
  BACKEND_URL,
  EVENT_TYPES,
  parseEventDate,
  validateEvent,
  type EventDoc,
  type EventType,
} from "@/lib/events";

const fieldClass =
  "border-ink/20 bg-background text-foreground placeholder:text-muted-foreground focus:border-brand w-full rounded-lg border px-3 py-2 text-sm outline-none";
const labelClass = "text-foreground mb-1 block text-xs font-semibold";

function useClientToday() {
  // Lazy initializer avoids setState inside an effect (react-hooks/set-state-in-effect).
  const [today] = useState(() =>
    typeof window === "undefined" ? "" : new Date().toLocaleDateString("en-CA")
  );
  return today;
}

export function ManageEvents() {
  const [events, setEvents] = useState<EventDoc[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [editing, setEditing] = useState<EventDoc | null>(null);
  const [deleting, setDeleting] = useState<EventDoc | null>(null);
  const [values, setValues] = useState({
    title: "",
    description: "",
    eventType: "" as EventType | "",
    thumbnail: "",
    location: "",
    eventDate: "",
    startTime: "",
    organizerName: "",
    organization: "",
    organizerEmail: "",
    status: "published" as "draft" | "published",
  });
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const today = useClientToday();

  const load = useCallback(() => {
    fetch(`${BACKEND_URL}/events/mine`, { credentials: "include" })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((data) => setEvents(data.events))
      .catch(() => setFailed(true));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function openEdit(event: EventDoc) {
    setError(null);
    setValues({
      title: event.title,
      description: event.description ?? "",
      eventType: event.eventType ?? "",
      thumbnail: event.thumbnail ?? "",
      location: event.location ?? "",
      eventDate: event.eventDate ?? "",
      startTime: event.startTime ?? "",
      organizerName: event.organizerName ?? "",
      organization: event.organization ?? "",
      organizerEmail: event.organizerEmail ?? "",
      status: event.status,
    });
    setEditing(event);
  }

  function set<K extends keyof typeof values>(key: K, value: (typeof values)[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function save() {
    const problem = validateEvent(
      {
        title: values.title,
        description: values.description,
        eventType: values.eventType || null,
        thumbnail: values.thumbnail.trim(),
        location: values.location,
        eventDate: values.eventDate,
        startTime: values.startTime,
        status: values.status,
      },
      today
    );
    if (problem) {
      setError(problem);
      toast.add({ type: "error", title: "Check the form", description: problem });
      return;
    }
    setBusy(true);
    try {
      const res = await fetch(`${BACKEND_URL}/events/${editing?._id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, eventType: values.eventType || null }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message ?? `Request failed (${res.status}).`);
      toast.add({ type: "success", title: "Event updated", description: data?.message });
      setEditing(null);
      load();
    } catch (err) {
      const message = err instanceof Error ? err.message : "Please try again.";
      setError(message);
      toast.add({ type: "error", title: "Update failed", description: message });
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    setBusy(true);
    try {
      const res = await fetch(`${BACKEND_URL}/events/${deleting?._id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) throw new Error(data?.message ?? `Request failed (${res.status}).`);
      toast.add({ type: "success", title: "Event deleted", description: data?.message });
      setDeleting(null);
      load();
    } catch (err) {
      toast.add({
        type: "error",
        title: "Delete failed",
        description: err instanceof Error ? err.message : "Please try again.",
      });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-brand text-xs font-bold tracking-[0.2em] uppercase">Your events</p>
      <h1 className="text-ink font-serif mt-3 text-4xl leading-tight font-semibold sm:text-5xl">
        Manage <span className="text-brand italic">events.</span>
      </h1>
      <p className="text-muted-foreground mt-3 max-w-xl text-[15px] leading-relaxed">
        Only events you created appear here. Edit the details or remove an event at any time.
      </p>

      <div className="mt-10">
        {failed ? (
          <p role="alert" className="text-destructive text-sm font-medium">
            Could not load your events — is the backend running on port 8000?
          </p>
        ) : events === null ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }, (_, i) => (
              <div key={i} className="bg-background border-ink/15 h-52 animate-pulse rounded-xl border" />
            ))}
          </div>
        ) : events.length === 0 ? (
          <div className="bg-background border-ink/15 rounded-xl border border-dashed p-10 text-center">
            <CalendarDays className="text-brand mx-auto size-9" />
            <p className="text-ink mt-4 font-semibold">You haven&apos;t created an event yet.</p>
            <Link
              href="/create-event"
              className="bg-brand text-white hover:bg-brand/90 mt-5 inline-flex h-9 items-center rounded-lg px-5 text-sm font-semibold transition"
            >
              Create your first event
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="bg-background border-ink/15 flex h-full flex-col rounded-xl border p-5 shadow-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-ink/10 text-ink rounded-full px-2.5 py-1 text-[11px] font-semibold">
                    {event.eventType ?? "Community"}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                      event.status === "published"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {event.status === "published" ? "Published" : "Draft"}
                  </span>
                </div>
                <h2 className="text-ink font-serif mt-3 line-clamp-2 text-xl font-semibold">
                  {event.title}
                </h2>
                <p className="text-muted-foreground mt-2 text-sm">
                  {event.eventDate ? format(parseEventDate(event.eventDate), "MMMM d, yyyy") : "Date not set"}
                  {" · "}
                  {event.location || "Location not set"}
                </p>
                <div className="mt-auto flex gap-2 pt-5">
                  <Button
                    variant="outline"
                    onClick={() => openEdit(event)}
                    className="h-9 flex-1 text-sm"
                  >
                    <Pencil className="size-3.5" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => setDeleting(event)}
                    className="text-destructive hover:text-destructive h-9 flex-1 text-sm"
                  >
                    <Trash2 className="size-3.5" />
                    Delete
                  </Button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Edit dialog — validation is shared with the Create Event form. */}
      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle className="text-ink font-serif text-xl">Edit event</DialogTitle>
            <DialogDescription>Update the details of your event.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="edit-title">Title</label>
              <input id="edit-title" className={fieldClass} value={values.title} onChange={(e) => set("title", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="edit-description">Description</label>
              <textarea id="edit-description" rows={3} className={fieldClass} value={values.description} onChange={(e) => set("description", e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="edit-type">Event type</label>
              <select id="edit-type" className={fieldClass} value={values.eventType} onChange={(e) => set("eventType", e.target.value as EventType | "")}>
                <option value="">Choose a type</option>
                {EVENT_TYPES.map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClass} htmlFor="edit-status">Status</label>
              <select id="edit-status" className={fieldClass} value={values.status} onChange={(e) => set("status", e.target.value as "draft" | "published")}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="edit-location">Location</label>
              <input id="edit-location" className={fieldClass} value={values.location} onChange={(e) => set("location", e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="edit-date">Event date</label>
              <input id="edit-date" type="date" className={fieldClass} value={values.eventDate} onChange={(e) => set("eventDate", e.target.value)} />
            </div>
            <div>
              <label className={labelClass} htmlFor="edit-time">Start time</label>
              <input id="edit-time" type="time" className={fieldClass} value={values.startTime} onChange={(e) => set("startTime", e.target.value)} />
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="edit-thumbnail">Thumbnail URL</label>
              <input id="edit-thumbnail" className={fieldClass} value={values.thumbnail} onChange={(e) => set("thumbnail", e.target.value)} />
            </div>
          </div>
          {error && <p role="alert" className="text-destructive mt-3 text-sm">{error}</p>}
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={save} disabled={busy} className="bg-brand text-white hover:bg-brand/90">
              {busy ? "Saving…" : "Save changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation */}
      <Dialog open={Boolean(deleting)} onOpenChange={(open) => !open && setDeleting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-ink font-serif text-xl">Delete this event?</DialogTitle>
            <DialogDescription>
              &ldquo;{deleting?.title}&rdquo; will be removed permanently. This can&apos;t be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <DialogClose render={<Button variant="outline">Cancel</Button>} />
            <Button onClick={remove} disabled={busy} className="bg-destructive text-white hover:bg-destructive/90">
              {busy ? "Deleting…" : "Delete event"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
