export interface MiningInputData {
  oreMineral: string;
  oreGrade: number;
  amountMined: number;
  composition: number;
  fossilFuelUsage: number;
  electricityUsage: number;
  waterUsage: number;
  carbonEmissions: number;
  refiningMethod: string;
  processingMethod: string;
  byProduct: string;
  endOfLife: string;
  recycledContent: number;
  expenses: number;
}

export interface MiningPredictionRequest {
  data: MiningInputData;
}

export interface MiningPredictionResponse {
  predictedProfit: number;
  sustainabilityScore: number;
  environmentalImpact: {
    carbonIntensity: number;
    energyEfficiency: number;
    waterEfficiency: number;
    wasteEfficiency: number;
  };
  recommendations: {
    highImpact: string[];
    mediumImpact: string[];
    lowImpact: string[];
  };
  processingTime: number;
  timestamp: string;
}

export interface MiningMethod {
  value: string;
  label: string;
  description: string;
}

export interface OreType {
  value: string;
  label: string;
  category: string;
}
