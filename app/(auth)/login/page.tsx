import { OAuthSignInForm } from "@/components/auth/OAuthSignInForm";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

type LoginPageProps = {
  searchParams: Promise<{
    error?: string;
  }>;
};

function getErrorMessage(errorCode: string | undefined) {
  if (!errorCode) {
    return null;
  }

  if (errorCode === "oauth_callback_failed") {
    return "Login could not be completed. Please try again.";
  }

  if (errorCode === "oauth_exchange_failed") {
    return "Login verification failed. Please try again.";
  }

  return "Login failed. Please try again.";
}

const loginHighlights = [
  "Get personalized job matches based on your profile.",
  "Track high-fit opportunities in one dashboard.",
  "Research companies faster before every application.",
];

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const callbackErrorMessage = getErrorMessage(resolvedSearchParams.error);

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-mesh-gradient">
        <div className="page-container py-16">
          <section className="mx-auto grid w-full max-w-5xl gap-8 rounded-xl border border-border bg-surface p-6 shadow-card lg:grid-cols-[1.2fr_1fr] lg:p-8">
            <div className="space-y-5">
              <p className="inline-flex rounded-full bg-accent-muted px-3 py-1 text-xs font-medium leading-4 text-accent">
                Welcome back
              </p>

              <div className="space-y-3">
                <h1 className="text-3xl font-semibold leading-10 text-text-primary sm:text-4xl">
                  Sign in to continue your job search with JobPilot
                </h1>
                <p className="text-sm font-medium leading-5 text-text-secondary">
                  Connect your account to access your dashboard, job matches, and profile
                  progress.
                </p>
              </div>

              <ul className="space-y-2">
                {loginHighlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="rounded-md border border-border bg-surface-secondary px-3 py-2 text-sm font-medium leading-5 text-text-dark"
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>

            <section className="rounded-xl border border-border bg-surface p-6 shadow-card">
              <header className="mb-6 space-y-2 text-center">
                <h2 className="text-2xl font-semibold leading-8 text-text-primary">
                  Continue with OAuth
                </h2>
                <p className="text-sm font-medium leading-5 text-text-secondary">
                  Use Google or GitHub to sign in securely.
                </p>
              </header>

              <OAuthSignInForm callbackErrorMessage={callbackErrorMessage} />
            </section>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
