import { posthog } from "@/lib/posthog-client";
import type {
  CompanyResearchedEvent,
  JobFoundEvent,
  JobSearchStartedEvent,
  ProfileCompletedEvent,
} from "@/lib/posthog-events.types";

export function captureJobSearchStarted(event: JobSearchStartedEvent): void {
  posthog.capture("job_search_started", event);
}

export function captureJobFound(event: JobFoundEvent): void {
  posthog.capture("job_found", event);
}

export function captureProfileCompleted(event: ProfileCompletedEvent): void {
  posthog.capture("profile_completed", event);
}

export function captureCompanyResearched(event: CompanyResearchedEvent): void {
  posthog.capture("company_researched", event);
}
