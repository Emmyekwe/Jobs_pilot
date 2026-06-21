export type JobSearchStartedEvent = {
  userId: string;
  jobTitle: string;
  location: string;
};

export type JobFoundEvent = {
  userId: string;
  source: "search" | "url";
  matchScore: number;
};

export type ProfileCompletedEvent = {
  userId: string;
};

export type CompanyResearchedEvent = {
  userId: string;
  jobId: string;
  company: string;
};
