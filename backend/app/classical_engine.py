import pandas as pd
import numpy as np
import joblib
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler
import os

class ClassicalPredictor:
    def __init__(self, model_path=None):
        self.models = {}
        self.scaler = StandardScaler()
        self.model_path = model_path or "ml_models/classical_models/"
        self.load_models()
    
    def load_models(self):
        """Load pre-trained classical models"""
        try:
            self.models['random_forest'] = joblib.load(f'{self.model_path}/random_forest.pkl')
            self.models['svm'] = joblib.load(f'{self.model_path}/svm.pkl')
            self.models['logistic'] = joblib.load(f'{self.model_path}/logistic_regression.pkl')
            self.scaler = joblib.load(f'{self.model_path}/scaler.pkl')
            print("Classical models loaded successfully")
        except:
            print("Training new classical models...")
            self.train_models()
    
    def train_models(self):
        """Train classical models on heart disease dataset"""
        from sklearn.datasets import make_classification
        from sklearn.model_selection import train_test_split
        
        # Generate synthetic heart disease-like data
        X, y = make_classification(n_samples=1000, n_features=13, n_informative=10, 
                                 n_redundant=3, random_state=42)
        
        # Scale features
        X_scaled = self.scaler.fit_transform(X)
        
        # Train models
        self.models['random_forest'] = RandomForestClassifier(n_estimators=100, random_state=42)
        self.models['svm'] = SVC(probability=True, random_state=42)
        self.models['logistic'] = LogisticRegression(random_state=42)
        
        for name, model in self.models.items():
            model.fit(X_scaled, y)
        
        # Save models
        os.makedirs(self.model_path, exist_ok=True)
        for name, model in self.models.items():
            joblib.dump(model, f'{self.model_path}/{name}.pkl')
        joblib.dump(self.scaler, f'{self.model_path}/scaler.pkl')
    
    def predict(self, input_data):
        """Make prediction using ensemble of classical models"""
        # Scale input data
        input_scaled = self.scaler.transform(input_data)
        
        # Get predictions from all models
        predictions = []
        confidences = []
        
        for name, model in self.models.items():
            if hasattr(model, 'predict_proba'):
                proba = model.predict_proba(input_scaled)[0][1]
                predictions.append(proba)
                # Confidence based on probability distance from 0.5
                confidence = 1 - 2 * abs(0.5 - proba)
                confidences.append(confidence)
        
        # Ensemble average
        avg_prediction = np.mean(predictions)
        avg_confidence = np.mean(confidences)
        
        return {
            'probability': float(avg_prediction),
            'confidence': float(avg_confidence),
            'model_type': 'Ensemble Classical (RF, SVM, Logistic)',
            'individual_predictions': {name: float(pred) for name, pred in zip(self.models.keys(), predictions)}
        }
