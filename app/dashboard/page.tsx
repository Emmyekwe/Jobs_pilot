import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PagePlaceholder } from "@/components/shared/PagePlaceholder";

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <PagePlaceholder
        title="Dashboard"
        description="You are signed in successfully. Dashboard UI will be implemented in a later feature."
      />
      <Footer />
    </>
  );
}
