import { Header } from "@/components/Header";
import { InsightsSection } from "@/components/InsightsSection";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";

const Insights = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4">
          <Breadcrumb currentPage="Insights" />
        </div>
        <InsightsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Insights;
