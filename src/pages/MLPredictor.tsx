import { MiningProfitPredictor } from "@/ml/components/MiningProfitPredictor";
import { DashboardLayout } from "@/components/DashboardLayout";

const MLPredictor = () => {
  return (
    <DashboardLayout>
      {/* Header */}
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Life Cycle Assessment Tool</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Use our Life Cycle Assessment tool to analyze environmental impact and sustainability metrics
        </p>
      </div>
      
      {/* Main Content */}
      <div className="space-y-4 sm:space-y-6">
        <MiningProfitPredictor />
      </div>
    </DashboardLayout>
  );
};

export default MLPredictor;
