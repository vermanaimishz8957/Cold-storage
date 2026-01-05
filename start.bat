@echo off
echo ========================================
echo UP Cold Storage Farmer App - Quick Start
echo ========================================
echo.

echo [1/3] Installing dependencies...
call npm install

echo.
echo [2/3] Starting development server...
echo.
echo App will open at: http://localhost:5173
echo.
echo Features:
echo - Login: Use any 10-digit mobile or 12-digit Aadhaar
echo - OTP: Any 6 digits will work (mock auth)
echo - Language: Toggle Hindi/English in header
echo.

call npm run dev
