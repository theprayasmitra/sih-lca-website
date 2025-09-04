import { MiningProfitPredictor } from "@/ml/components/MiningProfitPredictor";
import { DashboardLayout } from "@/components/DashboardLayout";

const MLPredictor = () => {
  return (
    <DashboardLayout>
      <div className="mb-6 sm:mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">AI Mining Profit Predictor</h1>
        <p className="text-sm sm:text-base text-muted-foreground">
          Use our AI-powered tool to predict mining profitability and sustainability impact
        </p>
      </div>
      
      <MiningProfitPredictor />
    </DashboardLayout>
  );
};

export default MLPredictor;
