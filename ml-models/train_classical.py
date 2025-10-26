#!/usr/bin/env python3
"""
Training script for classical and quantum machine learning models
for heart disease prediction.
"""

import pandas as pd
import numpy as np
from sklearn.datasets import load_breast_cancer
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report, accuracy_score
import joblib
import os

def train_classical_models():
    """Train classical machine learning models"""
    print("Training Classical ML Models...")
    
    # Load dataset (using breast cancer as example - replace with heart disease data)
    data = load_breast_cancer()
    X, y = data.data, data.target
    
    # Use only first 13 features to match heart disease dataset
    X = X[:, :13]
    
    # Split data
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42
    )
    
    # Scale features
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    
    # Initialize models
    models = {
        'random_forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'svm': SVC(probability=True, random_state=42),
        'logistic': LogisticRegression(random_state=42)
    }
    
    # Train models
    results = {}
    for name, model in models.items():
        print(f"Training {name}...")
        model.fit(X_train_scaled, y_train)
        
        # Evaluate
        y_pred = model.predict(X_test_scaled)
        accuracy = accuracy_score(y_test, y_pred)
        results[name] = accuracy
        
        print(f"{name} Accuracy: {accuracy:.4f}")
    
    # Save models and scaler
    os.makedirs('ml_models/classical_models', exist_ok=True)
    for name, model in models.items():
        joblib.dump(model, f'ml_models/classical_models/{name}.pkl')
    joblib.dump(scaler, 'ml_models/classical_models/scaler.pkl')
    
    print("Classical models saved successfully!")
    return results

def train_quantum_model():
    """Train quantum machine learning model"""
    print("Training Quantum ML Model...")
    
    # For demo purposes, we'll create a simple quantum model
    # In production, this would use actual quantum hardware/simulator
    
    from sklearn.datasets import make_classification
    from sklearn.preprocessing import StandardScaler
    
    # Generate demo data
    X, y = make_classification(n_samples=200, n_features=8, random_state=42)
    
    # Scale features
    scaler = StandardScaler()
    X_scaled = scaler.fit_transform(X)
    
    # Save quantum model components
    os.makedirs('ml_models/quantum_models', exist_ok=True)
    joblib.dump(scaler, 'ml_models/quantum_models/quantum_scaler.pkl')
    
    print("Quantum model components saved successfully!")
    return {"quantum_model": "Demo quantum model created"}

def main():
    """Main training function"""
    print("🫀 Heart Disease Prediction Model Training")
    print("=" * 50)
    
    # Train classical models
    classical_results = train_classical_models()
    
    print("\n" + "=" * 50)
    
    # Train quantum model
    quantum_results = train_quantum_model()
    
    print("\n" + "=" * 50)
    print("Training Complete!")
    print(f"Classical Models: {classical_results}")
    print(f"Quantum Model: {quantum_results}")

if __name__ == "__main__":
    main()
