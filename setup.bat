@echo off
REM ShopSmart AI - Quick Setup Script for Windows
REM This script automates the setup process for local development

setlocal enabledelayedexpansion

echo.
echo 🚀 ShopSmart AI - Setup Script
echo ==============================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js v16+ from https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js version: %NODE_VERSION%
echo.

REM Setup Backend
echo 📦 Setting up Backend...
cd backend

if not exist "node_modules" (
    echo 📥 Installing backend dependencies...
    call npm install
) else (
    echo ✅ Backend dependencies already installed
)

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo.
    echo ⚠️  Please edit backend\.env with your configuration:
    echo    - JWT_SECRET: Change to a strong random string
    echo    - GEMINI_API_KEY: Add your Google Gemini API key
    echo.
) else (
    echo ✅ .env file already exists
)

cd ..

REM Setup Frontend
echo.
echo 📦 Setting up Frontend...
cd frontend

if not exist "node_modules" (
    echo 📥 Installing frontend dependencies...
    call npm install
) else (
    echo ✅ Frontend dependencies already installed
)

REM Create .env file if it doesn't exist
if not exist ".env" (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo.
    echo ℹ️  Frontend .env configured for local development (http://localhost:5000)
) else (
    echo ✅ .env file already exists
)

cd ..

echo.
echo ==============================
echo ✅ Setup Complete!
echo ==============================
echo.
echo 📝 Next Steps:
echo.
echo 1. Configure Backend Environment Variables:
echo    - Edit backend\.env
echo    - Set JWT_SECRET to a strong random value
echo    - Add your Google Gemini API key
echo.
echo 2. Start Backend (Command Prompt 1):
echo    cd backend
echo    npm run dev
echo.
echo 3. Start Frontend (Command Prompt 2):
echo    cd frontend
echo    npm run dev
echo.
echo 4. Open http://localhost:5173 in your browser
echo.
echo 📚 For more information, see:
echo    - README.md (Overview)
echo    - SETUP_GUIDE.md (Detailed setup and checklist)
echo    - DEPLOYMENT_GUIDE.md (Deployment instructions)
echo.
echo 🎉 Happy coding!
echo.
pause
