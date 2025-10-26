#!/usr/bin/env python3
"""
Test script to verify all endpoints are working
"""
import requests
import json

BASE_URL = "http://localhost:8000"

def test_endpoints():
    print("Testing Heart Disease Prediction API endpoints...")
    
    # Test root endpoint
    try:
        response = requests.get(f"{BASE_URL}/")
        print(f"[OK] Root endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"[FAIL] Root endpoint failed: {e}")
    
    # Test health endpoint
    try:
        response = requests.get(f"{BASE_URL}/health")
        print(f"[OK] Health endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"[FAIL] Health endpoint failed: {e}")
    
    # Test prediction endpoint
    try:
        test_data = {
            "age": 55,
            "sex": 1,
            "cp": 2,
            "trestbps": 140,
            "chol": 250,
            "fbs": 0,
            "restecg": 1,
            "thalach": 160,
            "exang": 0,
            "oldpeak": 1.2,
            "slope": 1,
            "ca": 0,
            "thal": 2
        }
        response = requests.post(f"{BASE_URL}/predict", json=test_data)
        print(f"[OK] Prediction endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"[FAIL] Prediction endpoint failed: {e}")
    
    # Test history endpoint
    try:
        response = requests.get(f"{BASE_URL}/predictions/history")
        print(f"[OK] History endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"[FAIL] History endpoint failed: {e}")
    
    # Test analytics endpoint
    try:
        response = requests.get(f"{BASE_URL}/analytics/dashboard")
        print(f"[OK] Analytics endpoint: {response.status_code}")
        print(f"   Response: {response.json()}")
    except Exception as e:
        print(f"[FAIL] Analytics endpoint failed: {e}")

if __name__ == "__main__":
    test_endpoints()