# 🫀 Heart Disease Prediction App

A comprehensive full-stack web application that predicts heart disease risk using both classical machine learning and quantum computing approaches. This application demonstrates the integration of traditional ML algorithms with cutting-edge quantum machine learning techniques for healthcare applications.

## 🚀 Features

### Core Functionality
- **Dual Model Predictions**: Compare classical ML ensemble (Random Forest, SVM, Logistic Regression) with quantum kernel SVM
- **Real-time Risk Assessment**: Get instant predictions with confidence scores
- **Patient Data Management**: Comprehensive form for all clinical parameters
- **Prediction History**: Track and analyze past predictions
- **Analytics Dashboard**: Visualize trends and model performance

### Technical Highlights
- **FastAPI Backend**: High-performance REST API with automatic documentation
- **React Frontend**: Modern, responsive user interface
- **Quantum Computing**: Qiskit-based quantum machine learning
- **Database Integration**: SQLite for development, PostgreSQL for production
- **Docker Support**: Easy deployment with containerization
- **Responsive Design**: Mobile-friendly interface

## 📁 Project Structure

```
heart-disease-app/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py                 # FastAPI application
│   │   ├── classical_engine.py     # Classical ML models
│   │   └── quantum_engine.py       # Quantum ML implementation
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── PredictionForm.js   # Patient data input form
│   │   │   ├── ResultsDisplay.js   # Prediction results
│   │   │   ├── AnalyticsDashboard.js # Analytics and charts
│   │   │   └── PredictionHistory.js # Historical data
│   │   ├── App.js                  # Main React component
│   │   └── App.css                 # Main styles
│   ├── package.json
│   └── Dockerfile
├── ml-models/
│   └── models/                     # Trained model storage
├── database/
│   └── init.sql                    # Database schema
├── docker-compose.yml
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Python 3.9+
- Node.js 18+
- Docker & Docker Compose (optional)

### Option 1: Docker Setup (Recommended)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd heart-disease-app
   ```

2. **Start with Docker Compose**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000
   - API Documentation: http://localhost:8000/docs

### Option 2: Manual Setup

#### Backend Setup
1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. **Install dependencies**
   ```bash
   pip install -r requirements.txt
   ```

4. **Run the backend**
   ```bash
   python -m app.main
   ```

#### Frontend Setup
1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the frontend**
   ```bash
   npm start
   ```

## 📊 API Endpoints

### Core Endpoints
- `GET /` - Health check
- `POST /predict` - Make heart disease prediction
- `GET /predictions/history` - Get prediction history
- `GET /analytics/dashboard` - Get analytics data

### Request Format
```json
{
  "age": 63,
  "sex": 1,
  "cp": 3,
  "trestbps": 145,
  "chol": 233,
  "fbs": 1,
  "restecg": 0,
  "thalach": 150,
  "exang": 0,
  "oldpeak": 2.3,
  "slope": 0,
  "ca": 0,
  "thal": 1
}
```

### Response Format
```json
{
  "classical_prediction": 0.75,
  "quantum_prediction": 0.68,
  "classical_confidence": 0.85,
  "quantum_confidence": 0.78,
  "risk_level": "High",
  "explanation": {
    "key_factors": ["Low maximum heart rate during exercise"],
    "classical_model_used": "Ensemble Classical (RF, SVM, Logistic)",
    "quantum_model_used": "Quantum Kernel SVM",
    "recommendation": "Consult with cardiologist for further evaluation"
  },
  "prediction_id": 1
}
```

## 🧠 Machine Learning Models

### Classical ML Ensemble
- **Random Forest**: Ensemble of decision trees for robust predictions
- **Support Vector Machine**: Kernel-based classification with probability estimates
- **Logistic Regression**: Linear model for baseline predictions
- **Ensemble Method**: Weighted average of all model predictions

### Quantum ML
- **Quantum Kernel SVM**: Uses quantum feature maps for complex pattern recognition
- **ZZ Feature Map**: Quantum circuit for feature encoding
- **Quantum Simulator**: Statevector simulation for quantum computations
- **Hybrid Approach**: Combines quantum feature maps with classical SVM

## 🎨 User Interface

### Main Features
- **Prediction Form**: Comprehensive input form for all clinical parameters
- **Results Display**: Side-by-side comparison of classical vs quantum predictions
- **Analytics Dashboard**: Interactive charts and statistics
- **Prediction History**: Searchable history with filtering options
- **Responsive Design**: Mobile-friendly interface

### Design Highlights
- Modern gradient-based styling
- Smooth animations and transitions
- Intuitive navigation
- Real-time loading indicators
- Comprehensive error handling

## 🔧 Configuration

### Environment Variables
```bash
# Backend
DATABASE_URL=sqlite:///./heart_predictions.db
QUANTUM_SIMULATOR=statevector

# Frontend
REACT_APP_API_URL=http://localhost:8000
```

### Model Configuration
- **Classical Models**: Automatically trained on first run
- **Quantum Models**: Simulated quantum computations
- **Feature Scaling**: StandardScaler for input normalization
- **Model Persistence**: Models saved to disk for reuse

## 📈 Performance & Scalability

### Backend Performance
- **FastAPI**: High-performance async framework
- **Model Caching**: Pre-trained models loaded in memory
- **Database Optimization**: Indexed queries for fast retrieval
- **Health Checks**: Built-in monitoring endpoints

### Frontend Performance
- **React Optimization**: Efficient component rendering
- **Lazy Loading**: Components loaded on demand
- **Responsive Images**: Optimized for different screen sizes
- **Caching**: Browser caching for static assets

## 🧪 Testing

### Backend Testing
```bash
cd backend
python -m pytest tests/
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Integration Testing
```bash
# Test API endpoints
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"age": 63, "sex": 1, "cp": 3, "trestbps": 145, "chol": 233, "fbs": 1, "restecg": 0, "thalach": 150, "exang": 0, "oldpeak": 2.3, "slope": 0, "ca": 0, "thal": 1}'
```

## 🚀 Deployment

### Production Deployment
1. **Environment Setup**
   ```bash
   export DATABASE_URL=postgresql://user:password@localhost/heartdb
   export QUANTUM_SIMULATOR=statevector
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy Backend**
   ```bash
   cd backend
   pip install -r requirements.txt
   python -m app.main
   ```

### Docker Production
```bash
docker-compose -f docker-compose.prod.yml up -d
```

## 🔒 Security Considerations

- **Input Validation**: Comprehensive data validation
- **CORS Configuration**: Proper cross-origin resource sharing
- **SQL Injection Prevention**: Parameterized queries
- **Data Privacy**: No personal information stored
- **HTTPS**: SSL/TLS encryption for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Qiskit Community**: For quantum computing tools and libraries
- **Scikit-learn**: For classical machine learning algorithms
- **FastAPI**: For the high-performance web framework
- **React**: For the frontend framework
- **Medical Research**: For heart disease prediction datasets and research

## 📞 Support

For support and questions:
- Create an issue in the GitHub repository
- Contact the development team
- Check the documentation and FAQ

## 🔮 Future Enhancements

- **Real Quantum Hardware**: Integration with actual quantum computers
- **Advanced Analytics**: More sophisticated visualization tools
- **Model Retraining**: Automated model updates with new data
- **Multi-language Support**: Internationalization
- **Mobile App**: Native mobile application
- **API Rate Limiting**: Enhanced security and performance
- **Model Explainability**: Advanced interpretability features

---

**Built with ❤️ for advancing healthcare through quantum computing and machine learning**
