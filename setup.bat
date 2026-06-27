@echo off
REM Load Docker images
docker load -i backend.tar
docker load -i frontend.tar

REM Start containers
docker-compose up -d

REM Wait for services to initialize
timeout /t 30 /nobreak >nul

REM Open application in browser
start http://localhost:3000

echo Teamify is now running!
echo Access at: http://localhost:3000
echo Backend: http://localhost:8000
