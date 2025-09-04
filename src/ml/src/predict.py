import joblib
import pandas as pd

def predict_profit(data):
    """Predict profit using the trained model"""
    try:
        model = joblib.load("../models/profit_predictor.pkl")
        df = pd.DataFrame([data])
        prediction = model.predict(df)[0]
        return prediction
    except Exception as e:
        print(f"Error making prediction: {e}")
        return 0.0

# Example usage (can be removed if not needed)
if __name__ == "__main__":
    data = {}
    data["Ore/Mineral"] = input("Enter Ore/Mineral: ")
    data["Ore/Mineral Grade"] = float(input("Enter Ore/Mineral Grade: "))
    data["Amount Mined (tons)"] = float(input("Enter Amount Mined (tons): "))
    data["Composition (%)"] = float(input("Enter Composition (%): "))
    data["Fossil Fuel Usage (MJ)"] = float(input("Enter Fossil Fuel Usage (MJ): "))
    data["Electricity Usage (kWh)"] = float(input("Enter Electricity Usage (kWh): "))
    data["Water Usage (liters)"] = float(input("Enter Water Usage (liters): "))
    data["Carbon Emissions (tons CO2)"] = float(input("Enter Carbon Emissions (tons CO2): "))
    data["Refining Method"] = input("Enter Refining Method: ")
    data["Processing Method"] = input("Enter Processing Method: ")
    data["By Product"] = input("Enter By Product: ")
    data["End-of-Life"] = input("Enter End-of-Life: ")
    data["Recycled Content (%)"] = float(input("Enter Recycled Content (%): "))
    data["Expenses (USD)"] = float(input("Enter Expenses (USD): "))

    prediction = predict_profit(data)
    print(f"\nPredicted Profit (USD): {prediction:.2f}")
