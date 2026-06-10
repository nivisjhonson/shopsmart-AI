#!/bin/bash

# ShopSmart AI - Quick Setup Script
# This script automates the setup process for local development

set -e  # Exit on error

echo "🚀 ShopSmart AI - Setup Script"
echo "=============================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16+ from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo ""

# Setup Backend
echo "📦 Setting up Backend..."
cd backend

if [ ! -d "node_modules" ]; then
    echo "📥 Installing backend dependencies..."
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo ""
    echo "⚠️  Please edit backend/.env with your configuration:"
    echo "   - JWT_SECRET: Change to a strong random string"
    echo "   - GEMINI_API_KEY: Add your Google Gemini API key"
    echo ""
else
    echo "✅ .env file already exists"
fi

cd ..

# Setup Frontend
echo ""
echo "📦 Setting up Frontend..."
cd frontend

if [ ! -d "node_modules" ]; then
    echo "📥 Installing frontend dependencies..."
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo ""
    echo "ℹ️  Frontend .env configured for local development (http://localhost:5000)"
else
    echo "✅ .env file already exists"
fi

cd ..

echo ""
echo "=============================="
echo "✅ Setup Complete!"
echo "=============================="
echo ""
echo "📝 Next Steps:"
echo ""
echo "1. Configure Backend Environment Variables:"
echo "   - Edit backend/.env"
echo "   - Set JWT_SECRET to a strong random value"
echo "   - Add your Google Gemini API key"
echo ""
echo "2. Start Backend (Terminal 1):"
echo "   cd backend"
echo "   npm run dev"
echo ""
echo "3. Start Frontend (Terminal 2):"
echo "   cd frontend"
echo "   npm run dev"
echo ""
echo "4. Open http://localhost:5173 in your browser"
echo ""
echo "📚 For more information, see:"
echo "   - README.md (Overview)"
echo "   - SETUP_GUIDE.md (Detailed setup and checklist)"
echo "   - DEPLOYMENT_GUIDE.md (Deployment instructions)"
echo ""
echo "🎉 Happy coding!"
