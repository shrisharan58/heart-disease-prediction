import React, { useState } from 'react';
import './PredictionForm.css';

const PredictionForm = ({ onSubmit }) => {
  const [formData, setFormData] = useState({
    age: '',
    sex: '',
    cp: '',
    trestbps: '',
    chol: '',
    fbs: '',
    restecg: '',
    thalach: '',
    exang: '',
    oldpeak: '',
    slope: '',
    ca: '',
    thal: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert to numbers
    const processedData = Object.fromEntries(
      Object.entries(formData).map(([key, value]) => [key, Number(value)])
    );
    
    onSubmit(processedData);
  };

  return (
    <div className="prediction-form">
      <h2>Patient Health Assessment</h2>
      <p className="form-description">
        Enter patient clinical data for heart disease risk prediction using both classical and quantum machine learning models.
      </p>

      <form onSubmit={handleSubmit} className="health-form">
        <div className="form-grid">
          <div className="form-group">
            <label>Age (years)</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              min="20"
              max="100"
              required
            />
          </div>

          <div className="form-group">
            <label>Sex</label>
            <select name="sex" value={formData.sex} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">Female</option>
              <option value="1">Male</option>
            </select>
          </div>

          <div className="form-group">
            <label>Chest Pain Type</label>
            <select name="cp" value={formData.cp} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">Typical angina</option>
              <option value="1">Atypical angina</option>
              <option value="2">Non-anginal pain</option>
              <option value="3">Asymptomatic</option>
            </select>
          </div>

          <div className="form-group">
            <label>Resting BP (mm Hg)</label>
            <input
              type="number"
              name="trestbps"
              value={formData.trestbps}
              onChange={handleChange}
              min="80"
              max="200"
              required
            />
          </div>

          <div className="form-group">
            <label>Cholesterol (mg/dl)</label>
            <input
              type="number"
              name="chol"
              value={formData.chol}
              onChange={handleChange}
              min="100"
              max="600"
              required
            />
          </div>

          <div className="form-group">
            <label>Fasting Blood Sugar</label>
            <select name="fbs" value={formData.fbs} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">≤ 120 mg/dl</option>
              <option value="1">> 120 mg/dl</option>
            </select>
          </div>

          <div className="form-group">
            <label>Resting ECG</label>
            <select name="restecg" value={formData.restecg} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">Normal</option>
              <option value="1">ST-T wave abnormality</option>
              <option value="2">Left ventricular hypertrophy</option>
            </select>
          </div>

          <div className="form-group">
            <label>Max Heart Rate</label>
            <input
              type="number"
              name="thalach"
              value={formData.thalach}
              onChange={handleChange}
              min="60"
              max="220"
              required
            />
          </div>

          <div className="form-group">
            <label>Exercise Angina</label>
            <select name="exang" value={formData.exang} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">No</option>
              <option value="1">Yes</option>
            </select>
          </div>

          <div className="form-group">
            <label>ST Depression</label>
            <input
              type="number"
              step="0.1"
              name="oldpeak"
              value={formData.oldpeak}
              onChange={handleChange}
              min="0"
              max="6"
              required
            />
          </div>

          <div className="form-group">
            <label>Slope</label>
            <select name="slope" value={formData.slope} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">Upsloping</option>
              <option value="1">Flat</option>
              <option value="2">Downsloping</option>
            </select>
          </div>

          <div className="form-group">
            <label>Major Vessels</label>
            <select name="ca" value={formData.ca} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="0">0</option>
              <option value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
            </select>
          </div>

          <div className="form-group">
            <label>Thalassemia</label>
            <select name="thal" value={formData.thal} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="1">Normal</option>
              <option value="2">Fixed defect</option>
              <option value="3">Reversible defect</option>
            </select>
          </div>
        </div>

        <button type="submit" className="submit-button">
          🫀 Run Classical & Quantum Analysis
        </button>
      </form>

      <div className="model-info">
        <h3>About the Models</h3>
        <div className="model-cards">
          <div className="model-card classical">
            <h4>Classical ML</h4>
            <p>Ensemble of Random Forest, SVM, and Logistic Regression trained on clinical data</p>
          </div>
          <div className="model-card quantum">
            <h4>Quantum ML</h4>
            <p>Quantum kernel methods using quantum feature maps for complex pattern recognition</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionForm;
