@echo off
echo Starting MyJob Application...
echo.

echo Starting Backend...
start "Backend" cmd /k "cd back_end && node server.js"

timeout /t 3 /nobreak >nul

echo Starting Frontend...
start "Frontend" cmd /k "cd FE\my-job-web-app-main\my-job-web-app-main && npm start"

echo.
echo Application URLs:
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Test API: http://localhost:5000/api/test-db
echo.
pause 