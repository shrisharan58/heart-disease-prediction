import React, { useState, useEffect } from 'react';
import './PredictionHistory.css';

const PredictionHistory = () => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    fetchPredictions();
  }, []);

  const fetchPredictions = async () => {
    try {
      const response = await fetch('http://localhost:8000/predictions/history?limit=100');
      if (response.ok) {
        const data = await response.json();
        setPredictions(data.predictions);
      }
    } catch (error) {
      console.error('Error fetching predictions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRiskLevel = (classicalPred, quantumPred) => {
    const avgRisk = (classicalPred + quantumPred) / 2;
    if (avgRisk < 0.3) return 'Low';
    if (avgRisk < 0.7) return 'Medium';
    return 'High';
  };

  const getRiskColor = (risk) => {
    switch (risk) {
      case 'Low': return '#4CAF50';
      case 'Medium': return '#FF9800';
      case 'High': return '#F44336';
      default: return '#9E9E9E';
    }
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const formatPercentage = (value) => {
    return `${(value * 100).toFixed(1)}%`;
  };

  const filteredPredictions = predictions.filter(pred => {
    if (filter === 'all') return true;
    const riskLevel = getRiskLevel(pred.classical_prediction, pred.quantum_prediction);
    return riskLevel.toLowerCase() === filter;
  });

  if (loading) {
    return (
      <div className="prediction-history">
        <div className="loading">Loading prediction history...</div>
      </div>
    );
  }

  return (
    <div className="prediction-history">
      <div className="history-header">
        <h2>Prediction History</h2>
        <div className="filter-controls">
          <select value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="all">All Predictions</option>
            <option value="low">Low Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="high">High Risk</option>
          </select>
          <button onClick={fetchPredictions} className="refresh-btn">
            Refresh
          </button>
        </div>
      </div>

      <div className="history-stats">
        <div className="stat-item">
          <span className="label">Total Predictions:</span>
          <span className="value">{predictions.length}</span>
        </div>
        <div className="stat-item">
          <span className="label">Filtered Results:</span>
          <span className="value">{filteredPredictions.length}</span>
        </div>
      </div>

      <div className="predictions-list">
        {filteredPredictions.length === 0 ? (
          <div className="no-predictions">
            <p>No predictions found matching the current filter.</p>
          </div>
        ) : (
          filteredPredictions.map((prediction) => {
            const riskLevel = getRiskLevel(prediction.classical_prediction, prediction.quantum_prediction);
            return (
              <div key={prediction.id} className="prediction-item">
                <div className="prediction-header">
                  <div className="prediction-id">#{prediction.id}</div>
                  <div 
                    className="risk-badge"
                    style={{ backgroundColor: getRiskColor(riskLevel) }}
                  >
                    {riskLevel} Risk
                  </div>
                  <div className="timestamp">{formatDate(prediction.timestamp)}</div>
                </div>

                <div className="prediction-details">
                  <div className="patient-info">
                    <div className="info-item">
                      <span className="label">Age:</span>
                      <span className="value">{prediction.age}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Sex:</span>
                      <span className="value">{prediction.sex === 1 ? 'Male' : 'Female'}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">Chest Pain:</span>
                      <span className="value">{prediction.cp}</span>
                    </div>
                    <div className="info-item">
                      <span className="label">BP:</span>
                      <span className="value">{prediction.trestbps} mmHg</span>
                    </div>
                  </div>

                  <div className="prediction-results">
                    <div className="result-item classical">
                      <div className="result-label">Classical ML</div>
                      <div className="result-value">{formatPercentage(prediction.classical_prediction)}</div>
                      <div className="result-confidence">
                        Confidence: {formatPercentage(prediction.classical_confidence)}
                      </div>
                    </div>

                    <div className="result-item quantum">
                      <div className="result-label">Quantum ML</div>
                      <div className="result-value">{formatPercentage(prediction.quantum_prediction)}</div>
                      <div className="result-confidence">
                        Confidence: {formatPercentage(prediction.quantum_confidence)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="prediction-actions">
                  <button className="btn-small">View Details</button>
                  <button className="btn-small">Export</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {filteredPredictions.length > 0 && (
        <div className="history-footer">
          <p>Showing {filteredPredictions.length} of {predictions.length} predictions</p>
        </div>
      )}
    </div>
  );
};

export default PredictionHistory;
