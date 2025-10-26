#!/bin/bash

# Heart Disease Prediction App Startup Script
echo "🫀 Starting Heart Disease Prediction App..."
echo "=============================================="

# Check if Docker is available
if command -v docker &> /dev/null && command -v docker-compose &> /dev/null; then
    echo "🐳 Docker detected. Starting with Docker Compose..."
    docker-compose up --build
else
    echo "📦 Docker not found. Starting manually..."
    
    # Start backend
    echo "🚀 Starting backend..."
    cd backend
    python -m venv venv
    source venv/bin/activate 2>/dev/null || venv\Scripts\activate
    pip install -r requirements.txt
    python -m app.main &
    BACKEND_PID=$!
    cd ..
    
    # Start frontend
    echo "🎨 Starting frontend..."
    cd frontend
    npm install
    npm start &
    FRONTEND_PID=$!
    cd ..
    
    echo "✅ Application started!"
    echo "Frontend: http://localhost:3000"
    echo "Backend: http://localhost:8000"
    echo "API Docs: http://localhost:8000/docs"
    echo ""
    echo "Press Ctrl+C to stop all services"
    
    # Wait for interrupt
    trap "echo '🛑 Stopping services...'; kill $BACKEND_PID $FRONTEND_PID; exit" INT
    wait
fi
