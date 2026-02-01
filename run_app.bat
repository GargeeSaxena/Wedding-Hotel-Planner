@echo off
echo ===================================================
echo   WEDDING HOTEL MANAGER - ONE CLICK START
echo ===================================================
echo.
echo Setting up permissions...
set "PATH=%PATH%;C:\Program Files\nodejs"

echo.
echo 1. Installing necessary files (This may take a minute)...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Could not install. Is Node.js installed?
    pause
    exit /b
)

echo.
echo 2. Starting the App...
echo.
echo    When you see "Local: http://localhost:5173/" below:
echo    -> OPEN your browser (Chrome/Edge)
echo    -> TYPE: http://localhost:5173
echo.
echo ===================================================
call npm run dev
pause
