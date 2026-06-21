import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JobSearchEventCard } from "@/components/find-jobs/JobSearchEventCard";
import { createInsforgeServer } from "@/lib/insforge-server";

export default async function FindJobsPage() {
  const insforge = await createInsforgeServer();
  const {
    data: { user },
  } = await insforge.auth.getCurrentUser();

  if (!user) {
    return null;
  }

  return (
    <>
      <Navbar />
      <main className="page-container flex flex-1 items-center justify-center py-16">
        <JobSearchEventCard userId={user.id} />
      </main>
      <Footer />
    </>
  );
}
