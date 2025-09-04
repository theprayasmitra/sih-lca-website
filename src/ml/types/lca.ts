export interface LCAMaterial {
  id: string;
  name: string;
  category: string;
  unit: string;
  quantity: number;
  impactFactors: {
    carbonFootprint: number;
    energyConsumption: number;
    waterUsage: number;
    wasteGeneration: number;
  };
}

export interface LCAProcess {
  id: string;
  name: string;
  type: 'manufacturing' | 'transportation' | 'use' | 'disposal';
  materials: LCAMaterial[];
  energyInput: number;
  energyUnit: string;
  duration: number;
  durationUnit: string;
}

export interface LCAPredictionRequest {
  materials: LCAMaterial[];
  processes: LCAProcess[];
  productName: string;
  batchSize: number;
  region?: string;
  certification?: string[];
}

export interface LCAPredictionResponse {
  carbonFootprint: number;
  energyConsumption: number;
  waterUsage: number;
  wasteGeneration: number;
  sustainabilityScore: number;
  recommendations: string[];
  processingTime: number;
  timestamp: string;
}
