import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Calculator, 
  TrendingUp, 
  TrendingDown, 
  Leaf, 
  Zap, 
  Droplets, 
  Factory,
  AlertCircle,
  CheckCircle
} from "lucide-react";
import { MiningInputData, MiningPredictionResponse } from '../types/mining';

const ORE_TYPES = [
  { value: "iron", label: "Iron Ore", category: "Metals" },
  { value: "copper", label: "Copper Ore", category: "Metals" },
  { value: "aluminum", label: "Aluminum Ore", category: "Metals" },
  { value: "gold", label: "Gold Ore", category: "Precious Metals" },
  { value: "silver", label: "Silver Ore", category: "Precious Metals" },
  { value: "coal", label: "Coal", category: "Energy" },
  { value: "lithium", label: "Lithium", category: "Battery Metals" },
  { value: "rare_earth", label: "Rare Earth Elements", category: "Strategic Metals" }
];

const REFINING_METHODS = [
  { value: "pyrometallurgy", label: "Pyrometallurgy", description: "High-temperature processing" },
  { value: "hydrometallurgy", label: "Hydrometallurgy", description: "Aqueous processing" },
  { value: "electrometallurgy", label: "Electrometallurgy", description: "Electrochemical processing" },
  { value: "biometallurgy", label: "Biometallurgy", description: "Biological processing" }
];

const PROCESSING_METHODS = [
  { value: "crushing", label: "Crushing & Grinding", description: "Size reduction" },
  { value: "flotation", label: "Froth Flotation", description: "Separation by hydrophobicity" },
  { value: "gravity", label: "Gravity Separation", description: "Density-based separation" },
  { value: "magnetic", label: "Magnetic Separation", description: "Magnetic property separation" }
];

const END_OF_LIFE_OPTIONS = [
  { value: "recycling", label: "Recycling", description: "Material recovery" },
  { value: "landfill", label: "Landfill", description: "Waste disposal" },
  { value: "incineration", label: "Incineration", description: "Thermal treatment" },
  { value: "reuse", label: "Reuse", description: "Direct reuse" }
];

export function MiningProfitPredictor() {
  const [formData, setFormData] = useState<MiningInputData>({
    oreMineral: '',
    oreGrade: 0,
    amountMined: 0,
    composition: 0,
    fossilFuelUsage: 0,
    electricityUsage: 0,
    waterUsage: 0,
    carbonEmissions: 0,
    refiningMethod: '',
    processingMethod: '',
    byProduct: '',
    endOfLife: '',
    recycledContent: 0,
    expenses: 0
  });

  const [prediction, setPrediction] = useState<MiningPredictionResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (field: keyof MiningInputData, value: string | number) => {
    // For numeric fields, ensure only integers are accepted
    if (typeof value === 'string' && ['oreGrade', 'amountMined', 'composition', 'fossilFuelUsage', 'electricityUsage', 'waterUsage', 'carbonEmissions', 'recycledContent', 'expenses'].includes(field)) {
      // Allow empty string to clear the field
      if (value === '') {
        setFormData(prev => ({
          ...prev,
          [field]: ''
        }));
      } else {
        const intValue = parseInt(value);
        if (!isNaN(intValue)) {
          setFormData(prev => ({
            ...prev,
            [field]: intValue
          }));
        }
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const calculateSustainabilityScore = (data: MiningInputData): number => {
    // Calculate sustainability score based on inputs
    let score = 100;
    
    // Reduce score for high environmental impact
    if (data.carbonEmissions > 100) score -= 20;
    if (data.fossilFuelUsage > 1000) score -= 15;
    if (data.waterUsage > 10000) score -= 15;
    
    // Increase score for sustainable practices
    if (data.recycledContent > 50) score += 20;
    if (data.endOfLife === 'recycling') score += 15;
    if (data.refiningMethod === 'biometallurgy') score += 10;
    
    return Math.max(0, Math.min(100, score));
  };

  const generateRecommendations = (data: MiningInputData) => {
    const recommendations = {
      highImpact: [] as string[],
      mediumImpact: [] as string[],
      lowImpact: [] as string[]
    };

    if (data.carbonEmissions > 100) {
      recommendations.highImpact.push("Consider switching to renewable energy sources to reduce carbon emissions");
    }
    if (data.fossilFuelUsage > 1000) {
      recommendations.highImpact.push("Implement energy-efficient technologies to reduce fossil fuel consumption");
    }
    if (data.waterUsage > 10000) {
      recommendations.highImpact.push("Implement water recycling systems to reduce water consumption");
    }
    if (data.recycledContent < 30) {
      recommendations.mediumImpact.push("Increase recycled content to improve sustainability score");
    }
    if (data.endOfLife !== 'recycling') {
      recommendations.mediumImpact.push("Consider implementing recycling programs for end-of-life materials");
    }
    if (data.refiningMethod !== 'biometallurgy') {
      recommendations.lowImpact.push("Explore biometallurgy methods for more sustainable processing");
    }

    return recommendations;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      // Simulate API call to your ML model
      // In production, this would call your actual ML backend
      await new Promise(resolve => setTimeout(resolve, 2000));

      const sustainabilityScore = calculateSustainabilityScore(formData);
      const recommendations = generateRecommendations(formData);
      
      // Mock prediction - replace with actual ML model call
      const mockProfit = Math.random() * 1000000 + 100000; // $100k - $1.1M
      
      const result: MiningPredictionResponse = {
        predictedProfit: mockProfit,
        sustainabilityScore,
        environmentalImpact: {
          carbonIntensity: formData.carbonEmissions / formData.amountMined,
          energyEfficiency: (formData.fossilFuelUsage + formData.electricityUsage) / formData.amountMined,
          waterEfficiency: formData.waterUsage / formData.amountMined,
          wasteEfficiency: (100 - formData.recycledContent) / 100
        },
        recommendations,
        processingTime: 2.1,
        timestamp: new Date().toISOString()
      };

      setPrediction(result);
    } catch (err) {
      setError('Failed to generate prediction. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const isFormValid = () => {
    return Object.values(formData).every(value => 
      value !== '' && value !== 0 && value !== null && value !== undefined
    );
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5" />
            Mining Profit Predictor
          </CardTitle>
          <CardDescription>
            Input your mining operation parameters to predict profitability and sustainability impact
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Ore Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="oreMineral">Ore/Mineral Type</Label>
                <Select value={formData.oreMineral} onValueChange={(value) => handleInputChange('oreMineral', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select ore type" />
                  </SelectTrigger>
                  <SelectContent className="min-w-[200px]">
                    {ORE_TYPES.map((ore) => (
                      <SelectItem key={ore.value} value={ore.value}>
                        <div className="w-full">
                          <div className="font-medium truncate">{ore.label}</div>
                          <div className="text-xs text-muted-foreground truncate">{ore.category}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="oreGrade">Ore Grade (%)</Label>
                <Input
                  id="oreGrade"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.oreGrade}
                  onChange={(e) => handleInputChange('oreGrade', e.target.value)}
                  placeholder="e.g., 85"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="amountMined">Amount Mined (tons)</Label>
                <Input
                  id="amountMined"
                  type="number"
                  min="0"
                  value={formData.amountMined}
                  onChange={(e) => handleInputChange('amountMined', e.target.value)}
                  placeholder="e.g., 1000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="composition">Composition (%)</Label>
                <Input
                  id="composition"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.composition}
                  onChange={(e) => handleInputChange('composition', e.target.value)}
                  placeholder="e.g., 92"
                />
              </div>
            </div>

            {/* Energy & Environmental */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fossilFuelUsage">Fossil Fuel Usage (MJ)</Label>
                <Input
                  id="fossilFuelUsage"
                  type="number"
                  min="0"
                  value={formData.fossilFuelUsage}
                  onChange={(e) => handleInputChange('fossilFuelUsage', e.target.value)}
                  placeholder="e.g., 500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="electricityUsage">Electricity Usage (kWh)</Label>
                <Input
                  id="electricityUsage"
                  type="number"
                  min="0"
                  value={formData.electricityUsage}
                  placeholder="e.g., 2000"
                  onChange={(e) => handleInputChange('electricityUsage', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="waterUsage">Water Usage (liters)</Label>
                <Input
                  id="waterUsage"
                  type="number"
                  min="0"
                  value={formData.waterUsage}
                  onChange={(e) => handleInputChange('waterUsage', e.target.value)}
                  placeholder="e.g., 5000"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="carbonEmissions">Carbon Emissions (tons CO2)</Label>
                <Input
                  id="carbonEmissions"
                  type="number"
                  min="0"
                  value={formData.carbonEmissions}
                  onChange={(e) => handleInputChange('carbonEmissions', e.target.value)}
                  placeholder="e.g., 50"
                />
              </div>
            </div>

            {/* Processing Methods */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="refiningMethod">Refining Method</Label>
                <Select value={formData.refiningMethod} onValueChange={(value) => handleInputChange('refiningMethod', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select refining method" />
                  </SelectTrigger>
                  <SelectContent className="min-w-[220px]">
                    {REFINING_METHODS.map((method) => (
                      <SelectItem key={method.value} value={method.value}>
                        <div className="w-full">
                          <div className="font-medium truncate">{method.label}</div>
                          <div className="text-xs text-muted-foreground truncate">{method.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="processingMethod">Processing Method</Label>
                <Select value={formData.processingMethod} onValueChange={(value) => handleInputChange('processingMethod', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select processing method" />
                  </SelectTrigger>
                  <SelectContent className="min-w-[220px]">
                    {PROCESSING_METHODS.map((method) => (
                      <SelectItem key={method.value} value={method.value}>
                        <div className="w-full">
                          <div className="font-medium truncate">{method.label}</div>
                          <div className="text-xs text-muted-foreground truncate">{method.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Additional Parameters */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="byProduct">By Product</Label>
                <Input
                  id="byProduct"
                  type="text"
                  value={formData.byProduct}
                  onChange={(e) => handleInputChange('byProduct', e.target.value)}
                  placeholder="e.g., Sulfur, Silica"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="endOfLife">End-of-Life Method</Label>
                <Select value={formData.endOfLife} onValueChange={(value) => handleInputChange('endOfLife', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select end-of-life method" />
                  </SelectTrigger>
                  <SelectContent className="min-w-[200px]">
                    {END_OF_LIFE_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="w-full">
                          <div className="font-medium truncate">{option.label}</div>
                          <div className="text-xs text-muted-foreground truncate">{option.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recycledContent">Recycled Content (%)</Label>
                <Input
                  id="recycledContent"
                  type="number"
                  min="0"
                  max="100"
                  value={formData.recycledContent}
                  onChange={(e) => handleInputChange('recycledContent', e.target.value)}
                  placeholder="e.g., 25"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expenses">Expenses (USD)</Label>
                <Input
                  id="expenses"
                  type="number"
                  min="0"
                  value={formData.expenses}
                  onChange={(e) => handleInputChange('expenses', e.target.value)}
                  placeholder="e.g., 500000"
                />
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              disabled={!isFormValid() || isLoading}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Calculator className="h-4 w-4 mr-2" />
                  Predict Profit
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Results */}
      {prediction && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-600" />
              Prediction Results
            </CardTitle>
            <CardDescription>
              Generated on {new Date(prediction.timestamp).toLocaleString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Profit Prediction */}
            <div className="text-center p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border">
              <div className="text-2xl font-bold text-green-600 mb-2">
                ${prediction.predictedProfit.toLocaleString()}
              </div>
              <div className="text-sm text-muted-foreground">Predicted Profit</div>
            </div>

            {/* Sustainability Score */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label className="flex items-center gap-2">
                  <Leaf className="h-4 w-4 text-green-600" />
                  Sustainability Score
                </Label>
                <span className="text-lg font-semibold">{prediction.sustainabilityScore}/100</span>
              </div>
              <Progress value={prediction.sustainabilityScore} className="h-3" />
              <div className="text-xs text-muted-foreground">
                {prediction.sustainabilityScore >= 80 ? 'Excellent' : 
                 prediction.sustainabilityScore >= 60 ? 'Good' : 
                 prediction.sustainabilityScore >= 40 ? 'Fair' : 'Poor'} sustainability performance
              </div>
            </div>

            {/* Environmental Impact */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  Carbon Intensity
                </Label>
                <div className="text-lg font-semibold">
                  {prediction.environmentalImpact.carbonIntensity.toFixed(2)} tons CO2/ton
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Zap className="h-4 w-4 text-yellow-600" />
                  Energy Efficiency
                </Label>
                <div className="text-lg font-semibold">
                  {prediction.environmentalImpact.energyEfficiency.toFixed(2)} MJ/ton
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Droplets className="h-4 w-4 text-blue-600" />
                  Water Efficiency
                </Label>
                <div className="text-lg font-semibold">
                  {prediction.environmentalImpact.waterEfficiency.toFixed(2)} L/ton
                </div>
              </div>

              <div className="space-y-2">
                <Label className="flex items-center gap-2">
                  <Factory className="h-4 w-4 text-gray-600" />
                  Waste Efficiency
                </Label>
                <div className="text-lg font-semibold">
                  {(prediction.environmentalImpact.wasteEfficiency * 100).toFixed(1)}%
                </div>
              </div>
            </div>

            {/* Recommendations */}
            <div className="space-y-4">
              <h4 className="font-semibold">Recommendations</h4>
              
              {prediction.recommendations.highImpact.length > 0 && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="font-medium text-red-600 mb-2">High Impact Actions:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {prediction.recommendations.highImpact.map((rec, index) => (
                        <li key={index} className="text-sm">{rec}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {prediction.recommendations.mediumImpact.length > 0 && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="font-medium text-yellow-600 mb-2">Medium Impact Actions:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {prediction.recommendations.mediumImpact.map((rec, index) => (
                        <li key={index} className="text-sm">{rec}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}

              {prediction.recommendations.lowImpact.length > 0 && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    <div className="font-medium text-green-600 mb-2">Low Impact Actions:</div>
                    <ul className="list-disc list-inside space-y-1">
                      {prediction.recommendations.lowImpact.map((rec, index) => (
                        <li key={index} className="text-sm">{rec}</li>
                      ))}
                    </ul>
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {error && (
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
