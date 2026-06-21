import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { CompanyResearchedEventCard } from "@/components/job-details/CompanyResearchedEventCard";
import { createInsforgeServer } from "@/lib/insforge-server";

type JobDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function JobDetailsPage({ params }: JobDetailsPageProps) {
  const { id } = await params;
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
        <CompanyResearchedEventCard userId={user.id} jobId={id} />
      </main>
      <Footer />
    </>
  );
}
