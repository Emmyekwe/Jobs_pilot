"use client";

import { FormEvent, useState } from "react";

import { captureJobSearchStarted } from "@/lib/posthog-events";

type JobSearchEventCardProps = {
  userId: string;
};

export function JobSearchEventCard({ userId }: JobSearchEventCardProps) {
  const [jobTitle, setJobTitle] = useState("");
  const [location, setLocation] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedJobTitle = jobTitle.trim();
    const normalizedLocation = location.trim();

    if (!normalizedJobTitle || !normalizedLocation) {
      setStatusMessage("Add both a job title and location before tracking.");
      return;
    }

    captureJobSearchStarted({
      userId,
      jobTitle: normalizedJobTitle,
      location: normalizedLocation,
    });

    setStatusMessage("Tracked job_search_started.");
  }

  return (
    <section className="w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card">
      <h1 className="text-2xl font-semibold leading-8 text-text-primary">Find Jobs</h1>
      <p className="mt-2 text-sm font-medium leading-5 text-text-secondary">
        Job search UI is still in progress. Use this temporary form to send
        `job_search_started` events while the full flow is being built.
      </p>

      <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
        <input
          type="text"
          value={jobTitle}
          onChange={(event) => setJobTitle(event.target.value)}
          placeholder="Job title"
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        />

        <input
          type="text"
          value={location}
          onChange={(event) => setLocation(event.target.value)}
          placeholder="Location"
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        />

        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Track Search Started
        </button>
      </form>

      {statusMessage ? (
        <p className="mt-3 text-xs font-normal leading-4 text-text-muted">{statusMessage}</p>
      ) : null}
    </section>
  );
}
