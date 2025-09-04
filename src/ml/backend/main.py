#!/usr/bin/env python3
"""
FastAPI Backend for Mining Profit Predictor
Serves the pickle model for real predictions
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
import os
import sys

# Add the src directory to Python path
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'src'))

# Import your prediction function
try:
    from predict import predict_profit
    MODEL_LOADED = True
except ImportError:
    MODEL_LOADED = False
    print("Warning: Could not import predict.py. Using mock predictions.")

app = FastAPI(
    title="Mining Profit Predictor API",
    description="AI-powered mining profitability and sustainability prediction",
    version="1.0.0"
)

# Enable CORS for frontend integration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # Add your frontend URLs
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic models for API
class MiningInput(BaseModel):
    oreMineral: str
    oreGrade: float
    amountMined: float
    composition: float
    fossilFuelUsage: float
    electricityUsage: float
    waterUsage: float
    carbonEmissions: float
    refiningMethod: str
    processingMethod: str
    byProduct: str
    endOfLife: str
    recycledContent: float
    expenses: float

class MiningPredictionResponse(BaseModel):
    predictedProfit: float
    sustainabilityScore: float
    environmentalImpact: dict
    recommendations: dict
    processingTime: float
    timestamp: str

def calculate_sustainability_score(data: MiningInput) -> float:
    """Calculate sustainability score based on inputs"""
    score = 100.0
    
    # Reduce score for high environmental impact
    if data.carbonEmissions > 100:
        score -= 20
    if data.fossilFuelUsage > 1000:
        score -= 15
    if data.waterUsage > 10000:
        score -= 15
    
    # Increase score for sustainable practices
    if data.recycledContent > 50:
        score += 20
    if data.endOfLife == 'recycling':
        score += 15
    if data.refiningMethod == 'biometallurgy':
        score += 10
    
    return max(0.0, min(100.0, score))

def generate_recommendations(data: MiningInput) -> dict:
    """Generate sustainability recommendations"""
    recommendations = {
        "highImpact": [],
        "mediumImpact": [],
        "lowImpact": []
    }
    
    if data.carbonEmissions > 100:
        recommendations["highImpact"].append(
            "Consider switching to renewable energy sources to reduce carbon emissions"
        )
    if data.fossilFuelUsage > 1000:
        recommendations["highImpact"].append(
            "Implement energy-efficient technologies to reduce fossil fuel consumption"
        )
    if data.waterUsage > 10000:
        recommendations["highImpact"].append(
            "Implement water recycling systems to reduce water consumption"
        )
    if data.recycledContent < 30:
        recommendations["mediumImpact"].append(
            "Increase recycled content to improve sustainability score"
        )
    if data.endOfLife != 'recycling':
        recommendations["mediumImpact"].append(
            "Consider implementing recycling programs for end-of-life materials"
        )
    if data.refiningMethod != 'biometallurgy':
        recommendations["lowImpact"].append(
            "Explore biometallurgy methods for more sustainable processing"
        )
    
    return recommendations

def mock_predict_profit(data: MiningInput) -> float:
    """Mock profit prediction when model is not available"""
    # Simple heuristic-based prediction
    base_profit = data.amountMined * data.oreGrade * 100  # Base profit from ore quality
    sustainability_bonus = data.recycledContent * 1000  # Bonus for recycling
    environmental_penalty = data.carbonEmissions * 500  # Penalty for emissions
    
    profit = base_profit + sustainability_bonus - environmental_penalty - data.expenses
    return max(0, profit)  # Ensure non-negative profit

@app.get("/")
async def root():
    return {
        "message": "Mining Profit Predictor API",
        "status": "running",
        "model_loaded": MODEL_LOADED,
        "version": "1.0.0"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "model_loaded": MODEL_LOADED}

@app.post("/predict", response_model=MiningPredictionResponse)
async def predict_profit(input_data: MiningInput):
    """Predict mining profitability and sustainability impact"""
    start_time = datetime.now()
    
    try:
        # Use real model if available, otherwise use mock
        if MODEL_LOADED:
            # Convert input to the format expected by your predict.py
            prediction_data = {
                "Ore/Mineral": input_data.oreMineral,
                "Ore/Mineral Grade": input_data.oreGrade,
                "Amount Mined (tons)": input_data.amountMined,
                "Composition (%)": input_data.composition,
                "Fossil Fuel Usage (MJ)": input_data.fossilFuelUsage,
                "Electricity Usage (kWh)": input_data.electricityUsage,
                "Water Usage (liters)": input_data.waterUsage,
                "Carbon Emissions (tons CO2)": input_data.carbonEmissions,
                "Refining Method": input_data.refiningMethod,
                "Processing Method": input_data.processingMethod,
                "By Product": input_data.byProduct,
                "End-of-Life": input_data.endOfLife,
                "Recycled Content (%)": input_data.recycledContent,
                "Expenses (USD)": input_data.expenses
            }
            
            # Call your actual prediction function
            predicted_profit = predict_profit(prediction_data)
        else:
            # Use mock prediction
            predicted_profit = mock_predict_profit(input_data)
        
        # Calculate additional metrics
        sustainability_score = calculate_sustainability_score(input_data)
        recommendations = generate_recommendations(input_data)
        
        # Calculate environmental impact metrics
        environmental_impact = {
            "carbonIntensity": input_data.carbonEmissions / input_data.amountMined if input_data.amountMined > 0 else 0,
            "energyEfficiency": (input_data.fossilFuelUsage + input_data.electricityUsage) / input_data.amountMined if input_data.amountMined > 0 else 0,
            "waterEfficiency": input_data.waterUsage / input_data.amountMined if input_data.amountMined > 0 else 0,
            "wasteEfficiency": (100 - input_data.recycledContent) / 100
        }
        
        processing_time = (datetime.now() - start_time).total_seconds()
        
        return MiningPredictionResponse(
            predictedProfit=predicted_profit,
            sustainabilityScore=sustainability_score,
            environmentalImpact=environmental_impact,
            recommendations=recommendations,
            processingTime=processing_time,
            timestamp=datetime.now().isoformat()
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500, 
            detail=f"Prediction failed: {str(e)}"
        )

@app.get("/ore-types")
async def get_ore_types():
    """Get available ore types"""
    return {
        "ore_types": [
            {"value": "iron", "label": "Iron Ore", "category": "Metals"},
            {"value": "copper", "label": "Copper Ore", "category": "Metals"},
            {"value": "aluminum", "label": "Aluminum Ore", "category": "Metals"},
            {"value": "gold", "label": "Gold Ore", "category": "Precious Metals"},
            {"value": "silver", "label": "Silver Ore", "category": "Precious Metals"},
            {"value": "coal", "label": "Coal", "category": "Energy"},
            {"value": "lithium", "label": "Lithium", "category": "Battery Metals"},
            {"value": "rare_earth", "label": "Rare Earth Elements", "category": "Strategic Metals"}
        ]
    }

@app.get("/methods")
async def get_methods():
    """Get available processing methods"""
    return {
        "refining_methods": [
            {"value": "pyrometallurgy", "label": "Pyrometallurgy", "description": "High-temperature processing"},
            {"value": "hydrometallurgy", "label": "Hydrometallurgy", "description": "Aqueous processing"},
            {"value": "electrometallurgy", "label": "Electrometallurgy", "description": "Electrochemical processing"},
            {"value": "biometallurgy", "label": "Biometallurgy", "description": "Biological processing"}
        ],
        "processing_methods": [
            {"value": "crushing", "label": "Crushing & Grinding", "description": "Size reduction"},
            {"value": "flotation", "label": "Froth Flotation", "description": "Separation by hydrophobicity"},
            {"value": "gravity", "label": "Gravity Separation", "description": "Density-based separation"},
            {"value": "magnetic", "label": "Magnetic Separation", "description": "Magnetic property separation"}
        ],
        "end_of_life_options": [
            {"value": "recycling", "label": "Recycling", "description": "Material recovery"},
            {"value": "landfill", "label": "Landfill", "description": "Waste disposal"},
            {"value": "incineration", "label": "Incineration", "description": "Thermal treatment"},
            {"value": "reuse", "label": "Reuse", "description": "Direct reuse"}
        ]
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
