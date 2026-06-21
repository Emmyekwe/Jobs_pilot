import { HomepageCtas } from "@/components/homepage/HomepageCtas";

export function BottomCta() {
  return (
    <section className="bg-mesh-gradient py-24">
      <div className="page-container">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-semibold leading-8 text-text-primary sm:text-3xl">
            Your next job search can feel a lot less overwhelming
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-sm font-medium leading-5 text-text-secondary">
            Set up your profile, upload your resume, and start finding matches in
            minutes.
          </p>
          <div className="mt-8">
            <HomepageCtas />
          </div>
        </div>
      </div>
    </section>
  );
}
