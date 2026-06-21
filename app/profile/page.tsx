import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ProfileCompletedEventCard } from "@/components/profile/ProfileCompletedEventCard";
import { createInsforgeServer } from "@/lib/insforge-server";

export default async function ProfilePage() {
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
        <ProfileCompletedEventCard userId={user.id} />
      </main>
      <Footer />
    </>
  );
}
