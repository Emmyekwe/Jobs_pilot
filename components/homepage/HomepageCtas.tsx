import Link from "next/link";

import { ArrowIcon } from "@/components/homepage/ArrowIcon";

export function HomepageCtas() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
      <Link
        href="/login"
        className="inline-flex items-center rounded-md bg-overlay-dark px-4 py-2 text-sm font-medium text-accent-foreground transition-opacity hover:opacity-90"
      >
        Get Started
        <ArrowIcon />
      </Link>
      <Link
        href="/find-jobs"
        className="inline-flex items-center rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-surface-secondary"
      >
        Find Your First Match
      </Link>
    </div>
  );
}
