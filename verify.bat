@echo off
echo ==========================================
echo UP Cold Storage App - Verification Check
echo ==========================================
echo.

echo Checking project files...
echo.

set ERROR=0

if exist "package.json" (
    echo [OK] package.json found
) else (
    echo [ERROR] package.json missing
    set ERROR=1
)

if exist "vite.config.js" (
    echo [OK] vite.config.js found
) else (
    echo [ERROR] vite.config.js missing
    set ERROR=1
)

if exist "tailwind.config.js" (
    echo [OK] tailwind.config.js found
) else (
    echo [ERROR] tailwind.config.js missing
    set ERROR=1
)

if exist "src\App.jsx" (
    echo [OK] src\App.jsx found
) else (
    echo [ERROR] src\App.jsx missing
    set ERROR=1
)

if exist "src\main.jsx" (
    echo [OK] src\main.jsx found
) else (
    echo [ERROR] src\main.jsx missing
    set ERROR=1
)

if exist "src\i18n.js" (
    echo [OK] src\i18n.js found
) else (
    echo [ERROR] src\i18n.js missing
    set ERROR=1
)

echo.
echo Checking pages...
echo.

set PAGES=FarmerLogin Dashboard ColdStorageMap BookingFlow MyStock SellStock OwnerDashboard

for %%P in (%PAGES%) do (
    if exist "src\pages\%%P.jsx" (
        echo [OK] %%P.jsx
    ) else (
        echo [ERROR] %%P.jsx missing
        set ERROR=1
    )
)

echo.
echo Checking documentation...
echo.

if exist "README.md" (
    echo [OK] README.md
) else (
    echo [ERROR] README.md missing
)

if exist "DEVELOPMENT.md" (
    echo [OK] DEVELOPMENT.md
) else (
    echo [ERROR] DEVELOPMENT.md missing
)

if exist "TESTING.md" (
    echo [OK] TESTING.md
) else (
    echo [ERROR] TESTING.md missing
)

if exist "PROJECT_SUMMARY.md" (
    echo [OK] PROJECT_SUMMARY.md
) else (
    echo [ERROR] PROJECT_SUMMARY.md missing
)

echo.
echo ==========================================
if %ERROR%==0 (
    echo STATUS: All files present! ✓
    echo.
    echo Ready to run:
    echo   npm install
    echo   npm run dev
) else (
    echo STATUS: Some files missing! ✗
    echo Please check the errors above.
)
echo ==========================================
echo.
pause
