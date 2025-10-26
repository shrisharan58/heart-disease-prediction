import React, { useState } from 'react';
import './App.css';
import PredictionForm from './components/PredictionForm';
import ResultsDisplay from './components/ResultsDisplay';
import AnalyticsDashboard from './components/AnalyticsDashboard';
import PredictionHistory from './components/PredictionHistory';

function App() {
  const [currentView, setCurrentView] = useState('predict');
  const [predictionResult, setPredictionResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handlePrediction = async (patientData) => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:8000/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientData),
      });
      
      if (!response.ok) {
        throw new Error('Prediction failed');
      }
      
      const result = await response.json();
      setPredictionResult(result);
      setCurrentView('results');
    } catch (error) {
      console.error('Prediction error:', error);
      alert('Prediction failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>🫀 Heart Disease Predictor</h1>
        <p>Advanced ML & Quantum Computing for Healthcare</p>
        
        <nav className="nav-tabs">
          <button 
            className={currentView === 'predict' ? 'active' : ''}
            onClick={() => setCurrentView('predict')}
          >
            New Prediction
          </button>
          <button 
            className={currentView === 'history' ? 'active' : ''}
            onClick={() => setCurrentView('history')}
          >
            Prediction History
          </button>
          <button 
            className={currentView === 'analytics' ? 'active' : ''}
            onClick={() => setCurrentView('analytics')}
          >
            Analytics
          </button>
        </nav>
      </header>

      <main className="app-main">
        {loading && (
          <div className="loading-overlay">
            <div className="loading-spinner">
              <div className="quantum-loader"></div>
              <p>Running Classical & Quantum Analysis...</p>
            </div>
          </div>
        )}

        {currentView === 'predict' && (
          <div className="predict-view">
            <div className="form-container">
              <PredictionForm onSubmit={handlePrediction} />
            </div>
          </div>
        )}

        {currentView === 'results' && predictionResult && (
          <ResultsDisplay 
            result={predictionResult} 
            onNewPrediction={() => setCurrentView('predict')}
          />
        )}

        {currentView === 'history' && (
          <PredictionHistory />
        )}

        {currentView === 'analytics' && (
          <AnalyticsDashboard />
        )}
      </main>

      <footer className="app-footer">
        <p>Powered by Classical Machine Learning & Quantum Computing</p>
      </footer>
    </div>
  );
}

export default App;
