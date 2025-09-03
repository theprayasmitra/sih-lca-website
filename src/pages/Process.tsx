import { Header } from "@/components/Header";
import { ProcessSection } from "@/components/ProcessSection";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";

const Process = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4">
          <Breadcrumb currentPage="Process" />
        </div>
        <ProcessSection />
      </main>
      <Footer />
    </div>
  );
};

export default Process;
