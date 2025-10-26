#!/usr/bin/env python3
"""
Simple server runner for Heart Disease Prediction API
"""
import uvicorn
from app.main import app

if __name__ == "__main__":
    print("Starting Heart Disease Prediction API...")
    print("Server will be available at: http://localhost:8000")
    print("API documentation at: http://localhost:8000/docs")
    uvicorn.run(app, host="0.0.0.0", port=8000)
