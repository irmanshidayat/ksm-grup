@echo off
echo ========================================
echo    KSM Grup - Starting Applications
echo ========================================
echo.

echo Installing dependencies...
call npm run install:all

echo.
echo Setting up environment files...
if not exist "apps\admin-portal\.env" (
    copy "apps\admin-portal\env.example" "apps\admin-portal\.env"
    echo Created admin-portal .env file
)

if not exist "apps\employee-portal\.env" (
    copy "apps\employee-portal\env.example" "apps\employee-portal\.env"
    echo Created employee-portal .env file
)

echo.
echo Starting both applications...
echo Admin Portal will be available at: http://localhost:3000
echo Employee Portal will be available at: http://localhost:3001
echo.
echo Press Ctrl+C to stop both applications
echo.

call npm run dev:all

pause
