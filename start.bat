@echo off
echo 🫀 Starting Heart Disease Prediction App...
echo ==============================================

REM Check if Docker is available
docker --version >nul 2>&1
if %errorlevel% == 0 (
    docker-compose --version >nul 2>&1
    if %errorlevel% == 0 (
        echo 🐳 Docker detected. Starting with Docker Compose...
        docker-compose up --build
        goto :end
    )
)

echo 📦 Docker not found. Starting manually...

REM Start backend
echo 🚀 Starting backend...
cd backend
python -m venv venv
call venv\Scripts\activate
pip install -r requirements.txt
start /B python -m app.main
cd ..

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🎨 Starting frontend...
cd frontend
npm install
start /B npm start
cd ..

echo ✅ Application started!
echo Frontend: http://localhost:3000
echo Backend: http://localhost:8000
echo API Docs: http://localhost:8000/docs
echo.
echo Press any key to stop all services
pause >nul

:end
