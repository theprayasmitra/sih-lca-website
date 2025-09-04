import { InsightsSection } from "@/components/InsightsSection";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";

const Insights = () => {
  return (
    <div className="min-h-screen bg-background">
      <main className="pt-20">
        <section className="pt-4 pb-20 px-4 bg-background">
          <div className="container mx-auto max-w-6xl">
            {/* Breadcrumb */}
            <Breadcrumb currentPage="Insights" />
          </div>
          <InsightsSection />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Insights;
