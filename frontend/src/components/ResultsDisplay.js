import React from 'react';
import './ResultsDisplay.css';

const ResultsDisplay = ({ result, onNewPrediction }) => {
  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return '#4CAF50';
      case 'Medium': return '#FF9800';
      case 'High': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  return (
    <div className="results-display">
      <div className="results-header">
        <h2>Prediction Results</h2>
        <button onClick={onNewPrediction} className="new-prediction-btn">
          New Prediction
        </button>
      </div>

      <div className="risk-summary">
        <div className="risk-level" style={{ backgroundColor: getRiskColor(result.risk_level) }}>
          <h3>{result.risk_level} Risk</h3>
          <p>Overall Risk Assessment</p>
        </div>
      </div>

      <div className="predictions-comparison">
        <div className="prediction-card classical">
          <div className="card-header">
            <h4>Classical ML</h4>
            <span className="model-type">{result.explanation.classical_model_used}</span>
          </div>
          <div className="prediction-value">
            <span className="percentage">{formatPercentage(result.classical_prediction)}</span>
            <span className="confidence">Confidence: {formatPercentage(result.classical_confidence)}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill classical"
              style={{ width: `${result.classical_prediction * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="prediction-card quantum">
          <div className="card-header">
            <h4>Quantum ML</h4>
            <span className="model-type">{result.explanation.quantum_model_used}</span>
          </div>
          <div className="prediction-value">
            <span className="percentage">{formatPercentage(result.quantum_prediction)}</span>
            <span className="confidence">Confidence: {formatPercentage(result.quantum_confidence)}</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill quantum"
              style={{ width: `${result.quantum_prediction * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="explanation-section">
        <h3>Analysis Explanation</h3>
        <div className="key-factors">
          <h4>Key Risk Factors Identified:</h4>
          <ul>
            {result.explanation.key_factors.map((factor, index) => (
              <li key={index}>{factor}</li>
            ))}
          </ul>
        </div>
        
        <div className="recommendation">
          <h4>Recommendation:</h4>
          <p>{result.explanation.recommendation}</p>
        </div>
      </div>

      <div className="model-details">
        <h3>Model Details</h3>
        <div className="details-grid">
          <div className="detail-item">
            <span className="label">Prediction ID:</span>
            <span className="value">#{result.prediction_id}</span>
          </div>
          <div className="detail-item">
            <span className="label">Classical Model:</span>
            <span className="value">Ensemble (RF, SVM, Logistic)</span>
          </div>
          <div className="detail-item">
            <span className="label">Quantum Model:</span>
            <span className="value">Quantum Kernel SVM</span>
          </div>
          <div className="detail-item">
            <span className="label">Timestamp:</span>
            <span className="value">{new Date().toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="action-buttons">
        <button onClick={onNewPrediction} className="btn-primary">
          Run Another Prediction
        </button>
        <button className="btn-secondary">
          Save Results
        </button>
      </div>
    </div>
  );
};

export default ResultsDisplay;
