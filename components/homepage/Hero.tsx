import { HomepageCtas } from "@/components/homepage/HomepageCtas";
import { ScreenshotFrame } from "@/components/homepage/ScreenshotFrame";

export function Hero() {
  return (
    <section className="bg-mesh-gradient">
      <div className="page-container pb-16 pt-16">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-text-primary sm:text-5xl sm:leading-[1.15]">
            Job hunting is hard.
            <br />
            Your tools shouldn&apos;t be.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-sm font-medium leading-5 text-text-secondary">
            Stop applying blind. JobPilot finds the jobs, researches the
            companies, and gives you everything you need to stand out.
          </p>
          <div className="mt-8">
            <HomepageCtas />
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-5xl">
          <ScreenshotFrame
            src="/images/dashboard-demo.png"
            alt="JobPilot dashboard showing job stats, recent activity, and analytics charts"
            width={1200}
            height={720}
            priority
          />
        </div>
      </div>
    </section>
  );
}
