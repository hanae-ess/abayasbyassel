@echo off
REM AbayasByAssel - Quick Start Script for Windows
REM This script sets up both backend and frontend for development

echo.
echo ==================================================
echo AbayasByAssel - MERN Stack Setup ^(Windows^)
echo ==================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i

echo ✅ Node.js version: %NODE_VERSION%
echo ✅ npm version: %NPM_VERSION%
echo.

REM Backend Setup
echo ==================================================
echo Setting up Backend...
echo ==================================================
cd backend

if not exist "node_modules" (
    echo 📦 Installing backend dependencies...
    call npm install
) else (
    echo ✅ Backend dependencies already installed
)

if not exist ".env" (
    echo 📝 Creating .env file from example...
    copy .env.example .env
    echo ⚠️  Please update .env file with your MongoDB URI and JWT secret
    echo    Open backend\.env and configure MONGODB_URI
) else (
    echo ✅ .env file already exists
)

cd ..
echo ✅ Backend setup complete!
echo.

REM Frontend Setup
echo ==================================================
echo Setting up Frontend...
echo ==================================================
cd frontend

if not exist "node_modules" (
    echo 📦 Installing frontend dependencies...
    call npm install
) else (
    echo ✅ Frontend dependencies already installed
)

cd ..
echo ✅ Frontend setup complete!
echo.

echo ==================================================
echo ✅ Setup Complete!
echo ==================================================
echo.
echo To start development:
echo.
echo Command Prompt 1 - Start Backend:
echo   cd backend
echo   npm run dev
echo.
echo Command Prompt 2 - Start Frontend:
echo   cd frontend
echo   npm start
echo.
echo Then open: http://localhost:3000
echo.
echo 📚 For more details, see README.md and SETUP.md
echo.
pause
