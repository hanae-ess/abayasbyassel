#!/bin/bash

# AbayasByAssel - Quick Start Script
# This script sets up both backend and frontend for development

set -e

echo "=================================================="
echo "AbayasByAssel - MERN Stack Setup"
echo "=================================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Backend Setup
echo "=================================================="
echo "Setting up Backend..."
echo "=================================================="
cd backend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
else
    echo "✅ Backend dependencies already installed"
fi

if [ ! -f ".env" ]; then
    echo "📝 Creating .env file from example..."
    cp .env.example .env
    echo "⚠️  Please update .env file with your MongoDB URI and JWT secret"
    echo "   Open backend/.env and configure MONGODB_URI"
else
    echo "✅ .env file already exists"
fi

cd ..
echo "✅ Backend setup complete!"
echo ""

# Frontend Setup
echo "=================================================="
echo "Setting up Frontend..."
echo "=================================================="
cd frontend

if [ ! -d "node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    npm install
else
    echo "✅ Frontend dependencies already installed"
fi

cd ..
echo "✅ Frontend setup complete!"
echo ""

echo "=================================================="
echo "✅ Setup Complete!"
echo "=================================================="
echo ""
echo "To start development:"
echo ""
echo "Terminal 1 - Start Backend:"
echo "  cd backend"
echo "  npm run dev"
echo ""
echo "Terminal 2 - Start Frontend:"
echo "  cd frontend"
echo "  npm start"
echo ""
echo "Then open: http://localhost:3000"
echo ""
echo "📚 For more details, see README.md and SETUP.md"
echo ""
