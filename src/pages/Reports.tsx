import { Header } from "@/components/Header";
import { ReportsSection } from "@/components/ReportsSection";
import { Footer } from "@/components/Footer";
import { Breadcrumb } from "@/components/Breadcrumb";

const Reports = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4">
          <Breadcrumb currentPage="Reports" />
        </div>
        <ReportsSection />
      </main>
      <Footer />
    </div>
  );
};

export default Reports;
