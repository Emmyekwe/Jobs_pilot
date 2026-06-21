import { ScreenshotFrame } from "@/components/homepage/ScreenshotFrame";

const features = [
  {
    title: "Find jobs that actually fit",
    description:
      "Search by title and location and get a list of roles scored against your profile — not a wall of irrelevant listings.",
  },
  {
    title: "Know the Company Before You Apply",
    description:
      "Stop guessing what a company is about. JobPilot researches their website and builds a dossier so you walk in prepared.",
  },
  {
    title: "Keep track of every application",
    description:
      "Keep a clear view of every job you've found, researched, and applied to — all in one dashboard.",
  },
];

export function Features() {
  return (
    <section className="bg-surface py-24">
      <div className="page-container grid items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="text-2xl font-semibold leading-8 text-text-primary sm:text-3xl">
            Manage Your Job Search With Ease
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

        <ScreenshotFrame
          src="/images/jobs-lists.png"
          alt="Job listings table showing company match scores, salary estimates, and sources"
          width={640}
          height={480}
        />
      </div>
    </section>
  );
}
