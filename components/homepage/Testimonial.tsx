import Image from "next/image";

export function Testimonial() {
  return (
    <section className="bg-grid-pattern py-24">
      <div className="page-container">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-accent">
            Success Stories
          </p>
          <blockquote className="mt-6 text-2xl font-medium leading-9 text-text-primary sm:text-3xl sm:leading-10">
            &ldquo;I used to spend my evenings copy-pasting resumes. Now I open
            my dashboard to see interviews waiting. It feels like cheating. Had 3
            offers on the table simultaneously.&rdquo;
          </blockquote>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Image
              src="/images/user-icon.png"
              alt="Tom Wilson"
              width={40}
              height={40}
              className="rounded-full"
            />
            <div className="text-left">
              <p className="text-sm font-medium leading-5 text-text-primary">
                Tom Wilson
              </p>
              <p className="text-xs font-normal leading-4 text-text-muted">
                Junior Developer
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
