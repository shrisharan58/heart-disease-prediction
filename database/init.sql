-- Heart Disease Prediction Database Schema
-- This file initializes the PostgreSQL database for the heart disease prediction application

-- Create the main predictions table
CREATE TABLE IF NOT EXISTS predictions (
    id SERIAL PRIMARY KEY,
    age INTEGER NOT NULL,
    sex INTEGER NOT NULL,
    cp INTEGER NOT NULL,
    trestbps INTEGER NOT NULL,
    chol INTEGER NOT NULL,
    fbs INTEGER NOT NULL,
    restecg INTEGER NOT NULL,
    thalach INTEGER NOT NULL,
    exang INTEGER NOT NULL,
    oldpeak DECIMAL(5,2) NOT NULL,
    slope INTEGER NOT NULL,
    ca INTEGER NOT NULL,
    thal INTEGER NOT NULL,
    classical_prediction DECIMAL(5,4) NOT NULL,
    quantum_prediction DECIMAL(5,4) NOT NULL,
    classical_confidence DECIMAL(5,4) NOT NULL,
    quantum_confidence DECIMAL(5,4) NOT NULL,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_predictions_timestamp ON predictions(timestamp);
CREATE INDEX IF NOT EXISTS idx_predictions_classical_risk ON predictions(classical_prediction);
CREATE INDEX IF NOT EXISTS idx_predictions_quantum_risk ON predictions(quantum_prediction);

-- Create a view for analytics
CREATE OR REPLACE VIEW prediction_analytics AS
SELECT 
    COUNT(*) as total_predictions,
    AVG(classical_prediction) as avg_classical_risk,
    AVG(quantum_prediction) as avg_quantum_risk,
    COUNT(CASE WHEN classical_prediction < 0.3 THEN 1 END) as low_risk_count,
    COUNT(CASE WHEN classical_prediction BETWEEN 0.3 AND 0.7 THEN 1 END) as medium_risk_count,
    COUNT(CASE WHEN classical_prediction > 0.7 THEN 1 END) as high_risk_count,
    DATE_TRUNC('day', timestamp) as prediction_date
FROM predictions
GROUP BY DATE_TRUNC('day', timestamp)
ORDER BY prediction_date DESC;

-- Insert some sample data for testing (optional)
INSERT INTO predictions (
    age, sex, cp, trestbps, chol, fbs, restecg, thalach, exang, 
    oldpeak, slope, ca, thal, classical_prediction, quantum_prediction,
    classical_confidence, quantum_confidence
) VALUES 
(63, 1, 3, 145, 233, 1, 0, 150, 0, 2.3, 0, 0, 1, 0.75, 0.68, 0.85, 0.78),
(37, 1, 2, 130, 250, 0, 1, 187, 0, 3.5, 0, 0, 2, 0.45, 0.52, 0.72, 0.65),
(41, 0, 1, 130, 204, 0, 0, 172, 0, 1.4, 2, 0, 2, 0.32, 0.28, 0.68, 0.71),
(56, 1, 1, 120, 236, 0, 1, 178, 0, 0.8, 2, 0, 2, 0.28, 0.31, 0.75, 0.69),
(57, 0, 0, 120, 354, 0, 1, 163, 1, 0.6, 2, 0, 2, 0.42, 0.38, 0.73, 0.76)
ON CONFLICT DO NOTHING;
