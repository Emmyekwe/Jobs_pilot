import { createPostHogServer } from "@/lib/posthog-server";
import type {
  CompanyResearchedEvent,
  JobFoundEvent,
  JobSearchStartedEvent,
  ProfileCompletedEvent,
} from "@/lib/posthog-events.types";

type PostHogEventName =
  | "job_search_started"
  | "job_found"
  | "profile_completed"
  | "company_researched";

type PostHogEventProperties =
  | JobSearchStartedEvent
  | JobFoundEvent
  | ProfileCompletedEvent
  | CompanyResearchedEvent;

async function captureServerEvent(
  distinctId: string,
  event: PostHogEventName,
  properties: PostHogEventProperties,
): Promise<void> {
  const posthogServer = createPostHogServer();

  try {
    posthogServer.capture({
      distinctId,
      event,
      properties,
    });
  } finally {
    await posthogServer.shutdown();
  }
}

export async function captureJobSearchStartedServer(
  event: JobSearchStartedEvent,
): Promise<void> {
  await captureServerEvent(event.userId, "job_search_started", event);
}

export async function captureJobFoundServer(
  event: JobFoundEvent,
): Promise<void> {
  await captureServerEvent(event.userId, "job_found", event);
}

export async function captureProfileCompletedServer(
  event: ProfileCompletedEvent,
): Promise<void> {
  await captureServerEvent(event.userId, "profile_completed", event);
}

export async function captureCompanyResearchedServer(
  event: CompanyResearchedEvent,
): Promise<void> {
  await captureServerEvent(event.userId, "company_researched", event);
}
