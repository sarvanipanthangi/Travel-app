@echo off
echo ====================================
echo  Travel Booking App - Startup Script
echo ====================================
echo.
echo [1/2] Starting JSON Server (mock backend) on port 3000...
start cmd /k "cd /d %~dp0 && npx json-server --watch db.json --port 3000 --title TravelAPI"

echo Waiting 3 seconds for JSON Server to start...
timeout /t 3 /nobreak > nul

echo [2/2] Starting Angular App on port 4200...
start cmd /k "cd /d %~dp0 && npx ng serve --open"

echo.
echo ====================================
echo  Both servers starting!
echo  JSON Server : http://localhost:3000
echo  Angular App : http://localhost:4200
echo ====================================
echo.
echo You can close this window now.
pause
