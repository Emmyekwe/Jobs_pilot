"use client";

import { FormEvent, useState } from "react";

import { captureCompanyResearched } from "@/lib/posthog-events";

type CompanyResearchedEventCardProps = {
  userId: string;
  jobId: string;
};

export function CompanyResearchedEventCard({
  userId,
  jobId,
}: CompanyResearchedEventCardProps) {
  const [company, setCompany] = useState("");
  const [statusMessage, setStatusMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const normalizedCompany = company.trim();

    if (!normalizedCompany) {
      setStatusMessage("Add a company name before tracking.");
      return;
    }

    captureCompanyResearched({
      userId,
      jobId,
      company: normalizedCompany,
    });

    setStatusMessage("Tracked company_researched.");
  }

  return (
    <section className="w-full max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-card">
      <h1 className="text-2xl font-semibold leading-8 text-text-primary">
        Job Details ({jobId})
      </h1>
      <p className="mt-2 text-sm font-medium leading-5 text-text-secondary">
        Company research UI is still in progress. Use this temporary action to
        send `company_researched` events.
      </p>

      <form className="mt-5 space-y-3" onSubmit={handleSubmit}>
        <input
          type="text"
          value={company}
          onChange={(event) => setCompany(event.target.value)}
          placeholder="Company name"
          className="w-full rounded-md border border-border bg-surface px-3 py-2 text-sm font-medium text-text-primary placeholder:text-text-muted focus:outline-none focus:ring-1 focus:ring-accent"
        />

        <button
          type="submit"
          className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
        >
          Track Company Researched
        </button>
      </form>

      {statusMessage ? (
        <p className="mt-3 text-xs font-normal leading-4 text-text-muted">{statusMessage}</p>
      ) : null}
    </section>
  );
}
