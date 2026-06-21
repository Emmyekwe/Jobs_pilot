"use client";

import { useState } from "react";

import { captureProfileCompleted } from "@/lib/posthog-events";

type ProfileCompletedEventCardProps = {
  userId: string;
};

export function ProfileCompletedEventCard({
  userId,
}: ProfileCompletedEventCardProps) {
  const [statusMessage, setStatusMessage] = useState("");

  function handleTrackProfileCompleted() {
    captureProfileCompleted({ userId });
    setStatusMessage("Tracked profile_completed.");
  }

  return (
    <section className="w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card">
      <h1 className="text-2xl font-semibold leading-8 text-text-primary">Profile</h1>
      <p className="mt-2 text-sm font-medium leading-5 text-text-secondary">
        Profile save logic is coming next. Use this temporary action to send
        `profile_completed` events while profile persistence is being added.
      </p>

      <button
        type="button"
        onClick={handleTrackProfileCompleted}
        className="mt-5 rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
      >
        Track Profile Completed
      </button>

      {statusMessage ? (
        <p className="mt-3 text-xs font-normal leading-4 text-text-muted">{statusMessage}</p>
      ) : null}
    </section>
  );
}
