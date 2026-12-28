@echo off
cd /d "%~dp0"
where npm >nul 2>nul || (echo Node.js is not installed. Get the LTS version from nodejs.org & pause & exit /b 1)
echo Installing libraries...
call npm install || (echo Install failed. Copy the message above. & pause & exit /b 1)
echo Starting the website. Press Ctrl+C to stop.
call npm run dev -- --open
pause
