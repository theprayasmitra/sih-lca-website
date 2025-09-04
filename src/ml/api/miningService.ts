import { MiningInputData, MiningPredictionResponse } from '../types/mining';

const API_BASE_URL = 'http://localhost:8000';

export class MiningService {
  private static async makeRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    
    try {
      const response = await fetch(url, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw new Error(`API request failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  static async predictProfit(inputData: MiningInputData): Promise<MiningPredictionResponse> {
    return this.makeRequest<MiningPredictionResponse>('/predict', {
      method: 'POST',
      body: JSON.stringify({ data: inputData }),
    });
  }

  static async getOreTypes() {
    return this.makeRequest('/ore-types');
  }

  static async getMethods() {
    return this.makeRequest('/methods');
  }

  static async healthCheck() {
    return this.makeRequest('/health');
  }

  static async isBackendAvailable(): Promise<boolean> {
    try {
      await this.healthCheck();
      return true;
    } catch {
      return false;
    }
  }
}

// Mock service for when backend is not available
export class MockMiningService {
  static async predictProfit(inputData: MiningInputData): Promise<MiningPredictionResponse> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Calculate sustainability score
    let sustainabilityScore = 100;
    if (inputData.carbonEmissions > 100) sustainabilityScore -= 20;
    if (inputData.fossilFuelUsage > 1000) sustainabilityScore -= 15;
    if (inputData.waterUsage > 10000) sustainabilityScore -= 15;
    if (inputData.recycledContent > 50) sustainabilityScore += 20;
    if (inputData.endOfLife === 'recycling') sustainabilityScore += 15;
    if (inputData.refiningMethod === 'biometallurgy') sustainabilityScore += 10;
    sustainabilityScore = Math.max(0, Math.min(100, sustainabilityScore));

    // Generate recommendations
    const recommendations = {
      highImpact: [] as string[],
      mediumImpact: [] as string[],
      lowImpact: [] as string[]
    };

    if (inputData.carbonEmissions > 100) {
      recommendations.highImpact.push("Consider switching to renewable energy sources to reduce carbon emissions");
    }
    if (inputData.fossilFuelUsage > 1000) {
      recommendations.highImpact.push("Implement energy-efficient technologies to reduce fossil fuel consumption");
    }
    if (inputData.waterUsage > 10000) {
      recommendations.highImpact.push("Implement water recycling systems to reduce water consumption");
    }
    if (inputData.recycledContent < 30) {
      recommendations.mediumImpact.push("Increase recycled content to improve sustainability score");
    }
    if (inputData.endOfLife !== 'recycling') {
      recommendations.mediumImpact.push("Consider implementing recycling programs for end-of-life materials");
    }
    if (inputData.refiningMethod !== 'biometallurgy') {
      recommendations.lowImpact.push("Explore biometallurgy methods for more sustainable processing");
    }

    // Mock profit prediction
    const baseProfit = inputData.amountMined * inputData.oreGrade * 100;
    const sustainabilityBonus = inputData.recycledContent * 1000;
    const environmentalPenalty = inputData.carbonEmissions * 500;
    const predictedProfit = Math.max(0, baseProfit + sustainabilityBonus - environmentalPenalty - inputData.expenses);

    return {
      predictedProfit,
      sustainabilityScore,
      environmentalImpact: {
        carbonIntensity: inputData.carbonEmissions / inputData.amountMined,
        energyEfficiency: (inputData.fossilFuelUsage + inputData.electricityUsage) / inputData.amountMined,
        waterEfficiency: inputData.waterUsage / inputData.amountMined,
        wasteEfficiency: (100 - inputData.recycledContent) / 100
      },
      recommendations,
      processingTime: 2.1,
      timestamp: new Date().toISOString()
    };
  }

  static async getOreTypes() {
    return {
      ore_types: [
        { value: "iron", label: "Iron Ore", category: "Metals" },
        { value: "copper", label: "Copper Ore", category: "Metals" },
        { value: "aluminum", label: "Aluminum Ore", category: "Metals" },
        { value: "gold", label: "Gold Ore", category: "Precious Metals" },
        { value: "silver", label: "Silver Ore", category: "Precious Metals" },
        { value: "coal", label: "Coal", category: "Energy" },
        { value: "lithium", label: "Lithium", category: "Battery Metals" },
        { value: "rare_earth", label: "Rare Earth Elements", category: "Strategic Metals" }
      ]
    };
  }

  static async getMethods() {
    return {
      refining_methods: [
        { value: "pyrometallurgy", label: "Pyrometallurgy", description: "High-temperature processing" },
        { value: "hydrometallurgy", label: "Hydrometallurgy", description: "Aqueous processing" },
        { value: "electrometallurgy", label: "Electrometallurgy", description: "Electrochemical processing" },
        { value: "biometallurgy", label: "Biometallurgy", description: "Biological processing" }
      ],
      processing_methods: [
        { value: "crushing", label: "Crushing & Grinding", description: "Size reduction" },
        { value: "flotation", label: "Froth Flotation", description: "Separation by hydrophobicity" },
        { value: "gravity", label: "Gravity Separation", description: "Density-based separation" },
        { value: "magnetic", label: "Magnetic Separation", description: "Magnetic property separation" }
      ],
      end_of_life_options: [
        { value: "recycling", label: "Recycling", description: "Material recovery" },
        { value: "landfill", label: "Landfill", description: "Waste disposal" },
        { value: "incineration", label: "Incineration", description: "Thermal treatment" },
        { value: "reuse", label: "Reuse", description: "Direct reuse" }
      ]
    };
  }
}

// Export the appropriate service based on backend availability
export const miningService = MiningService;
export const mockMiningService = MockMiningService;
