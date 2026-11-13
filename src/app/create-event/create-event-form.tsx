"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowRight,
  Building2,
  CircleCheck,
  IdCard,
  ImagePlus,
  Mail,
  MapPin,
  UserRound,
} from "lucide-react";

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
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const EVENT_TYPES = [
  "Cleanup",
  "Plantation",
  "Donation",
  "Food Drive",
  "Blood Drive",
  "Teaching",
  "Animal Care",
  "Other",
] as const;

type EventType = (typeof EVENT_TYPES)[number];
type Status = "draft" | "published";

const DESCRIPTION_LIMIT = 500;
// Route of the upcoming-events page; requirements say to redirect there on success.
const UPCOMING_EVENTS_HREF = "/upcoming-events";

// Express backend (Backend_server/index.js) that persists events to MongoDB.
const BACKEND_URL = "http://localhost:8000";

// Empty subscription — used only as a client-mounted signal below.
const subscribeNoop = () => () => {};

// Today's local date (yyyy-mm-dd) for the date input's min attribute.
// `cacheComponents` blocks Date reads during prerender, so only read the clock
// once the client has mounted; the server snapshot is "".
function useClientToday(): string {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false,
  );
  if (!mounted) {
    return "";
  }
  return new Date().toLocaleDateString("en-CA");
}

export function CreateEventForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventType, setEventType] = useState<EventType | null>(null);
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [imageBroken, setImageBroken] = useState(false);
  const [organizerName, setOrganizerName] = useState("");
  const [organization, setOrganization] = useState("");
  const [organizerEmail, setOrganizerEmail] = useState("");
  const [nidImage, setNidImage] = useState("");
  const [nidBroken, setNidBroken] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Set on a successful save → opens the result dialog (published vs draft).
  const [savedStatus, setSavedStatus] = useState<Status | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const minDate = useClientToday();

  // Simple URL shape check; tried only for previews/publish, not drafts.
  const thumbnailUrl = thumbnail.trim();
  const isUsableUrl = /^https?:\/\/\S+$/.test(thumbnailUrl);
  const preview = isUsableUrl && !imageBroken ? thumbnailUrl : null;

  const nidUrl = nidImage.trim();
  const isUsableNidUrl = /^https?:\/\/\S+$/.test(nidUrl);
  const nidPreview = isUsableNidUrl && !nidBroken ? nidUrl : null;

  function validate(target: Status): string | null {
    if (!title.trim()) {
      return "Give your event a title first.";
    }
    if (target === "draft") {
      return null;
    }
    if (thumbnailUrl && !isUsableUrl) {
      return "Thumbnail image URL must start with http:// or https://.";
    }
    if (!eventType) {
      return "Choose an event type.";
    }
    if (!location.trim()) {
      return "Location is required.";
    }
    if (!eventDate || !startTime) {
      return "Pick an event date and start time.";
    }
    // "Future only": today is allowed, yesterday is not.
    if (new Date(`${eventDate}T23:59:59`) < new Date()) {
      return "Pick a future date — past dates aren't allowed.";
    }
    return null;
  }

  async function submit(target: Status) {
    const problem = validate(target);
    if (problem) {
      setError(problem);
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch(`${BACKEND_URL}/create-event`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          eventType,
          location: location.trim(),
          eventDate,
          startTime,
          thumbnail: thumbnailUrl || null,
          organizerName: organizerName.trim(),
          organization: organization.trim(),
          organizerEmail: organizerEmail.trim(),
          nidImage: nidUrl || null,
          status: target,
        }),
      });
      if (!res.ok) {
        // The backend sends { message } for validation/DB problems — surface it.
        const data = await res.json().catch(() => null);
        throw new Error(
          data?.message ?? `Create event request failed: ${res.status}`,
        );
      }
      // Result dialog: publish → confirm leads to upcoming events; draft → stays here.
      setSavedStatus(target);
    } catch (err) {
      const reason = err instanceof Error ? err.message : "unexpected error";
      setError(
        reason.includes("fetch")
          ? "Could not reach the server — is the backend running on port 8000?"
          : `Could not create the event: ${reason}`,
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit("published");
      }}
      className="bg-cream border-accent-slate/15 overflow-hidden rounded-xl border"
    >
      {/* 01 — The essentials */}
      <div className="grid gap-6 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <header>
          <p className="text-brand font-serif text-3xl italic">01</p>
          <h2 className="text-accent-slate font-serif mt-1 text-2xl font-semibold">
            The essentials
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-snug">
            Let people know what you&rsquo;re planning.
          </p>
        </header>

        <div className="space-y-6">
          <div className="space-y-1.5">
            <label
              htmlFor="event-title"
              className="text-accent-slate text-sm font-semibold"
            >
              Event title
            </label>
            <Input
              id="event-title"
              placeholder="e.g. Riverside Revival"
              value={title}
              maxLength={120}
              onChange={(event) => setTitle(event.target.value)}
              className="bg-background h-9"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="event-description"
              className="text-accent-slate text-sm font-semibold"
            >
              Description
            </label>
            <Textarea
              id="event-description"
              placeholder="Tell your neighbors what you'll do and why it matters…"
              value={description}
              maxLength={DESCRIPTION_LIMIT}
              onChange={(event) => setDescription(event.target.value)}
              className="bg-background min-h-32"
            />
            <p className="text-muted-foreground text-right text-xs">
              {description.length} / {DESCRIPTION_LIMIT} characters
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="space-y-1.5">
              <span className="text-accent-slate text-sm font-semibold">
                Event type
              </span>
              <Select
                value={eventType}
                onValueChange={(value) => setEventType(value as EventType)}
              >
                <SelectTrigger className="bg-background h-9 w-full">
                  <SelectValue placeholder="Choose a category" />
                </SelectTrigger>
                <SelectContent>
                  {EVENT_TYPES.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="event-location"
                className="text-accent-slate text-sm font-semibold"
              >
                Location
              </label>
              <div className="relative">
                <MapPin className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  id="event-location"
                  placeholder="Venue or meeting point"
                  value={location}
                  maxLength={200}
                  onChange={(event) => setLocation(event.target.value)}
                  className="bg-background h-9 pl-8"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <hr className="border-accent-slate/10" />

      {/* 02 — Date & time */}
      <div className="grid gap-6 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <header>
          <p className="text-brand font-serif text-3xl italic">02</p>
          <h2 className="text-accent-slate font-serif mt-1 text-2xl font-semibold">
            Date &amp; time
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-snug">
            Pick a future date that works for your community.
          </p>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
          <div className="space-y-1.5">
            <label
              htmlFor="event-date"
              className="text-accent-slate text-sm font-semibold"
            >
              Event date
            </label>
            <Input
              id="event-date"
              type="date"
              min={minDate}
              suppressHydrationWarning
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
              className="bg-background h-9"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="event-start-time"
              className="text-accent-slate text-sm font-semibold"
            >
              Start time
            </label>
            <Input
              id="event-start-time"
              type="time"
              value={startTime}
              onChange={(event) => setStartTime(event.target.value)}
              className="bg-background h-9"
            />
          </div>
        </div>
      </div>

      <hr className="border-accent-slate/10" />

      {/* 03 — Cover image */}
      <div className="grid gap-6 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <header>
          <p className="text-brand font-serif text-3xl italic">03</p>
          <h2 className="text-accent-slate font-serif mt-1 text-2xl font-semibold">
            Cover image
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-snug">
            A warm, clear photo helps people connect.
          </p>
        </header>

        <div className="space-y-3">
          <div className="space-y-1.5">
            <label
              htmlFor="event-thumbnail"
              className="text-accent-slate text-sm font-semibold"
            >
              Thumbnail image URL
            </label>
            <Input
              id="event-thumbnail"
              type="url"
              placeholder="https://your-image.com/photo.jpg"
              value={thumbnail}
              onChange={(event) => {
                setThumbnail(event.target.value);
                setImageBroken(false);
              }}
              className="bg-background h-9"
            />
          </div>

          {/* Preview box — the mock's drop area. Actual upload needs the API; until then a valid URL renders a preview here. */}
          <div className="bg-background/60 border-accent-slate/30 flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed">
            {preview ? (
              // Arbitrary remote URLs aren't in next.config's image allowlist yet, hence the plain img tag.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={preview}
                alt="Preview of your event cover image"
                className="size-full object-cover"
                onError={() => setImageBroken(true)}
              />
            ) : (
              <div className="text-center">
                <ImagePlus className="text-muted-foreground mx-auto size-6" />
                <p className="text-sm font-medium">Or drop an image here</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  JPG or PNG &middot; Up to 5 MB
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <hr className="border-accent-slate/10" />

      {/* 04 — About the organizer */}
      <div className="grid gap-6 px-6 py-8 sm:px-10 sm:py-10 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10">
        <header>
          <p className="text-brand font-serif text-3xl italic">04</p>
          <h2 className="text-accent-slate font-serif mt-1 text-2xl font-semibold">
            About the organizer
          </h2>
          <p className="text-muted-foreground mt-2 text-sm leading-snug">
            Who&rsquo;s behind this event? Verified organizers earn trust.
          </p>
        </header>

        <div className="space-y-5">
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            <div className="space-y-1.5">
              <label
                htmlFor="organizer-name"
                className="text-accent-slate text-sm font-semibold"
              >
                Organizer name
              </label>
              <div className="relative">
                <UserRound className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  id="organizer-name"
                  placeholder="e.g. Nadia Rahman"
                  value={organizerName}
                  maxLength={100}
                  onChange={(event) => setOrganizerName(event.target.value)}
                  className="bg-background h-9 pl-8"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="organizer-email"
                className="text-accent-slate text-sm font-semibold"
              >
                Organizer email
              </label>
              <div className="relative">
                <Mail className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
                <Input
                  id="organizer-email"
                  type="email"
                  placeholder="you@example.com"
                  value={organizerEmail}
                  maxLength={150}
                  onChange={(event) => setOrganizerEmail(event.target.value)}
                  className="bg-background h-9 pl-8"
                />
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="organizer-organization"
              className="text-accent-slate text-sm font-semibold"
            >
              Person or organization
            </label>
            <div className="relative">
              <Building2 className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
              <Input
                id="organizer-organization"
                placeholder="e.g. Green Dhaka Initiative / Individual"
                value={organization}
                maxLength={150}
                onChange={(event) => setOrganization(event.target.value)}
                className="bg-background h-9 pl-8"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="organizer-nid"
              className="text-accent-slate text-sm font-semibold"
            >
              National ID photocopy (image URL)
            </label>
            <div className="relative">
              <IdCard className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2" />
              <Input
                id="organizer-nid"
                type="url"
                placeholder="https://your-image.com/nid-photo.jpg"
                value={nidImage}
                onChange={(event) => {
                  setNidImage(event.target.value);
                  setNidBroken(false);
                }}
                className="bg-background h-9 pl-8"
              />
            </div>
            <p className="text-muted-foreground text-xs">
              Upload your NID photo to an image host (e.g. imgbb) and paste the
              link here.
            </p>
          </div>

          {/* NID preview — same pattern as the cover-image preview above. */}
          <div className="bg-background/60 border-accent-slate/30 flex h-44 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed">
            {nidPreview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={nidPreview}
                alt="Preview of the organizer's national ID photocopy"
                className="size-full object-cover"
                onError={() => setNidBroken(true)}
              />
            ) : (
              <div className="text-center">
                <IdCard className="text-muted-foreground mx-auto size-6" />
                <p className="text-sm font-medium">NID photocopy preview</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  A clear photo of both sides works best
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <hr className="border-accent-slate/10" />

      {/* Actions + result dialog (errors stay inline) */}
      <div className="space-y-3 px-6 py-6 sm:px-10">
        {error && (
          <p
            role="alert"
            className="text-destructive flex items-center gap-2 text-sm font-medium"
          >
            <AlertCircle className="size-4 shrink-0" />
            {error}
          </p>
        )}
        <Dialog
          open={savedStatus !== null}
          onOpenChange={(open) => {
            if (!open) {
              setSavedStatus(null);
            }
          }}
        >
          <DialogContent showCloseButton={false}>
            <DialogHeader>
              <DialogTitle className="text-accent-slate flex items-center gap-2 text-lg font-semibold">
                <CircleCheck className="size-5 text-emerald-600" />
                {savedStatus === "published"
                  ? "Your event is live!"
                  : "Draft saved!"}
              </DialogTitle>
              <DialogDescription>
                {savedStatus === "published"
                  ? "Community members can now discover and join it."
                  : "Only you can see it — finish and publish it later from Manage Events."}
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              {savedStatus === "published" ? (
                <DialogClose
                  render={
                    <Button
                      onClick={() => router.push(UPCOMING_EVENTS_HREF)}
                      className="bg-brand text-primary-foreground hover:bg-brand/90 font-semibold"
                    >
                      View upcoming events
                      <ArrowRight className="size-4" />
                    </Button>
                  }
                />
              ) : (
                <DialogClose render={<Button variant="outline">Keep editing</Button>} />
              )}
            </DialogFooter>
          </DialogContent>
        </Dialog>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
          <Button
            type="button"
            variant="ghost"
            disabled={submitting}
            onClick={() => submit("draft")}
            className="text-accent-slate hover:bg-accent-slate/10 font-semibold"
          >
            Save as draft
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            className="bg-brand text-primary-foreground hover:bg-brand/90 h-9 px-5 font-semibold"
          >
            Publish event
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </form>
  );
}
