import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './AnalyticsDashboard.css';

const AnalyticsDashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch('http://localhost:8000/analytics/dashboard');
      if (response.ok) {
        const data = await response.json();
        setAnalytics(data);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="analytics-dashboard">
        <div className="loading">Loading analytics...</div>
      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="analytics-dashboard">
        <div className="error">Failed to load analytics data</div>
      </div>
    );
  }

  const riskDistributionData = [
    { name: 'Low Risk', value: analytics.risk_distribution.low_risk, color: '#4CAF50' },
    { name: 'Medium Risk', value: analytics.risk_distribution.medium_risk, color: '#FF9800' },
    { name: 'High Risk', value: analytics.risk_distribution.high_risk, color: '#F44336' }
  ];

  const modelComparisonData = [
    { name: 'Classical ML', value: analytics.average_classical_risk },
    { name: 'Quantum ML', value: analytics.average_quantum_risk }
  ];

  return (
    <div className="analytics-dashboard">
      <h2>Analytics Dashboard</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Predictions</h3>
          <div className="stat-value">{analytics.total_predictions}</div>
        </div>
        
        <div className="stat-card">
          <h3>Avg Classical Risk</h3>
          <div className="stat-value">{(analytics.average_classical_risk * 100).toFixed(1)}%</div>
        </div>
        
        <div className="stat-card">
          <h3>Avg Quantum Risk</h3>
          <div className="stat-value">{(analytics.average_quantum_risk * 100).toFixed(1)}%</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-container">
          <h3>Risk Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={riskDistributionData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {riskDistributionData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-container">
          <h3>Model Comparison</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={modelComparisonData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value) => [`${(value * 100).toFixed(1)}%`, 'Risk Level']} />
              <Bar dataKey="value" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="insights-section">
        <h3>Key Insights</h3>
        <div className="insights-grid">
          <div className="insight-card">
            <h4>Model Performance</h4>
            <p>
              {analytics.average_classical_risk > analytics.average_quantum_risk 
                ? 'Classical models show higher average risk predictions'
                : 'Quantum models show higher average risk predictions'
              }
            </p>
          </div>
          
          <div className="insight-card">
            <h4>Risk Distribution</h4>
            <p>
              {analytics.risk_distribution.high_risk > analytics.risk_distribution.low_risk
                ? 'More high-risk predictions than low-risk'
                : 'More low-risk predictions than high-risk'
              }
            </p>
          </div>
          
          <div className="insight-card">
            <h4>Data Volume</h4>
            <p>
              {analytics.total_predictions > 100 
                ? 'Sufficient data for reliable analytics'
                : 'Limited data - more predictions needed for better insights'
              }
            </p>
          </div>
        </div>
      </div>

      <div className="refresh-section">
        <button onClick={fetchAnalytics} className="refresh-btn">
          Refresh Analytics
        </button>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
