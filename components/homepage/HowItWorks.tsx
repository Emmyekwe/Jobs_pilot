import { ScreenshotFrame } from "@/components/homepage/ScreenshotFrame";

const features = [
  {
    title: "Understand your match score",
    description:
      "Every job gets a 0–100 score with a clear explanation of why it fits — and what skills you're missing.",
  },
  {
    title: "AI-Powered Job Matching",
    description:
      "GPT-4o reads your profile and each job description to score relevance — not just keyword matching.",
  },
  {
    title: "Focus on the right roles",
    description:
      "Filter by match score, sort by relevance, and spend your time on jobs worth applying to.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-surface-secondary py-24">
      <div className="page-container grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <div className="order-2 lg:order-1">
          <ScreenshotFrame
            src="/images/agnet-log.png"
            alt="JobPilot agent log showing job discovery and matching steps"
            width={640}
            height={480}
          />
        </div>

        <div className="order-1 lg:order-2">
          <h2 className="text-2xl font-semibold leading-8 text-text-primary sm:text-3xl">
            Apply With More Confidence, Every Time
          </h2>
          <ul className="mt-8 flex flex-col gap-6">
            {features.map((feature) => (
              <li key={feature.title}>
                <h3 className="text-base font-semibold leading-6 text-text-primary">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm font-medium leading-5 text-text-secondary">
                  {feature.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
