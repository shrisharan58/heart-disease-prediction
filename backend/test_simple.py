from fastapi import FastAPI
from pydantic import BaseModel
import uvicorn

app = FastAPI()

class PatientData(BaseModel):
    age: int
    sex: int
    cp: int
    trestbps: int
    chol: int
    fbs: int
    restecg: int
    thalach: int
    exang: int
    oldpeak: float
    slope: int
    ca: int
    thal: int

@app.post("/predict")
async def predict(patient_data: PatientData):
    return {
        "classical_prediction": 0.5,
        "quantum_prediction": 0.6,
        "classical_confidence": 0.85,
        "quantum_confidence": 0.78,
        "risk_level": "Medium",
        "explanation": {
            "key_factors": ["Test factor"],
            "classical_model_used": "Test",
            "quantum_model_used": "Test",
            "recommendation": "Test"
        },
        "prediction_id": 1
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
