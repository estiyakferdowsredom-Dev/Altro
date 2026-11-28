"use client";

import { useState, type FormEvent } from "react";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/lib/auth-context";
import type { AuthUser } from "@/lib/auth";
import { FieldLabel, fieldClass } from "@/components/site/auth-shell";

export function ProfileForm() {
  const { user } = useAuth();
  if (!user) {
    return <div className="bg-ink/10 mt-7 h-64 animate-pulse rounded-xl" />;
  }
  // Keyed on email so fields re-initialize when a different user signs in.
  return <ProfileFields key={user.email} user={user} />;
}

function ProfileFields({ user }: { user: AuthUser }) {
  const [name, setName] = useState(user.name);
  const [image, setImage] = useState(user.photoURL ?? "");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim()) {
      toast.add({ type: "error", title: "Name is required", description: "Please enter your display name." });
      return;
    }
    setBusy(true);
    const { error } = await authClient.updateUser({
      name: name.trim(),
      image: image.trim() || null,
    });
    setBusy(false);
    toast.add({
      type: error ? "error" : "success",
      title: error ? "Update failed" : "Profile updated",
      description: error?.message ?? "Your name and photo are up to date.",
    });
  }

  return (
    <form onSubmit={submit} className="mt-7 space-y-4">
      <div className="flex items-center gap-4">
        {user.photoURL ? (
          // Arbitrary user photo URLs aren't in next/image's allowlist.
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.photoURL} alt={user.name} className="size-16 rounded-full object-cover" />
        ) : (
          <span className="bg-brand text-white flex size-16 items-center justify-center rounded-full font-serif text-2xl font-semibold">
            {user.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div>
          <p className="text-ink font-semibold">{user.name}</p>
          <p className="text-muted-foreground text-sm">{user.email}</p>
        </div>
      </div>
      <div>
        <FieldLabel htmlFor="profile-name">Display name</FieldLabel>
        <input id="profile-name" value={name} onChange={(e) => setName(e.target.value)} className={fieldClass} />
      </div>
      <div>
        <FieldLabel htmlFor="profile-image">Profile photo URL</FieldLabel>
        <input
          id="profile-image"
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="https://example.com/photo.jpg"
          className={fieldClass}
        />
        <p className="text-muted-foreground mt-1 text-xs">Leave empty to use your initials.</p>
      </div>
      <button
        type="submit"
        disabled={busy}
        className="bg-brand hover:bg-brand/90 text-white h-11 w-full rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
      >
        {busy ? "Saving…" : "Save profile"}
      </button>
    </form>
  );
}
