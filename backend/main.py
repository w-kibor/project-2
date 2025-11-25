from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import pandas as pd
import numpy as np
import joblib

MODEL_PATH = "xgb_outage_model.pkl"
ENCODER_PATH = "ordinal_encoder.pkl"

model = joblib.load(MODEL_PATH)
encoder = joblib.load(ENCODER_PATH)

cat_cols = ["section", "season", "weather_condition", "weather_warning", "infrastructure_id"]
# Full model input features (please update as per your pipeline)
all_features = [
    "section","season","weather_condition","weather_warning","infrastructure_id",
    "temperature","humidity","wind_speed","precip_mm","load_kW",
    "equipment_age", "maintenance_flag", "voltage",
    "hour_sin","hour_cos","dow_sin","dow_cos",
    "load_lag1","precip_lag1"
]

app = FastAPI()

# Add CORS middleware to allow frontend requests
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class InputData(BaseModel):
    section: str
    season: str
    weather_condition: str
    weather_warning: int
    infrastructure_id: int
    temperature: float
    humidity: float
    wind_speed: float
    precip_mm: float
    load_kW: float
    equipment_age: int
    maintenance_flag: int
    voltage: float
    hour_sin: float
    hour_cos: float
    dow_sin: float
    dow_cos: float
    load_lag1: float
    precip_lag1: float

@app.post('/predict')
def predict(input: InputData):
    row = pd.DataFrame([input.dict()])
    # Encode categoricals
    for col in cat_cols:
        row[col] = encoder.transform(row[[col]])
    X = row[all_features]
    risk = model.predict_proba(X)[:,1][0]
    threshold = 0.23
    outage = int(risk > threshold)
    return {
        "outage_risk": risk,
        "predicted_outage": outage
    }

@app.get('/')
def home():
    return {"msg": "Power Outages Prediction API is running."}
