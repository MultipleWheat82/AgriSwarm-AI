import joblib
import pandas as pd
from pydantic import BaseModel, Field
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="AgriSwarm-AI",
    description="AI-powered precision agriculture platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
# Load trained crop recommendation model
model = joblib.load(
    "backend/models/crop_recommendation_model.joblib"
)


# Define input structure
class CropInput(BaseModel):
    N: float = Field(ge=0, le=140)
    P: float = Field(ge=5, le=145)
    K: float = Field(ge=5, le=205)
    temperature: float = Field(ge=8.8, le=43.7)
    humidity: float = Field(ge=14.2, le=100)
    ph: float = Field(ge=3.5, le=9.94)
    rainfall: float = Field(ge=20.2, le=298.6)


# Crop recommendation endpoint
@app.post("/predict-crop")
def predict_crop(data: CropInput):

    input_data = pd.DataFrame([{
        "N": data.N,
        "P": data.P,
        "K": data.K,
        "temperature": data.temperature,
        "humidity": data.humidity,
        "ph": data.ph,
        "rainfall": data.rainfall
    }])

    probabilities = model.predict_proba(input_data)[0]

    top_3_indices = probabilities.argsort()[-3:][::-1]
    # Get the highest prediction probability
    confidence = float(max(probabilities) * 100)

    # Classify model confidence
    if confidence >= 80:
        confidence_level = "High"
    elif confidence >= 50:
        confidence_level = "Moderate"
    else:
        confidence_level = "Low"     
    recommendations = []

    for index in top_3_indices:
        recommendations.append({
            "crop": model.classes_[index],
            "probability": round(
                float(probabilities[index] * 100), 2
            )
        })

    return {
    "recommendations": recommendations,
    "confidence": round(confidence, 2),
    "confidence_level": confidence_level
    }


@app.get("/")
def home():
    return {
        "message": "Welcome to AgriSwarm-AI!",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }