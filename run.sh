#!/bin/bash
# Setup and run PriceLens EDA Project

echo "🚀 Starting PriceLens EDA Dashboard with Dynamic Visualizations..."
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python 3 is not installed. Please install Python 3."
    exit 1
fi

echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

echo ""
echo "✅ Setup complete!"
echo ""
echo "📊 Starting Flask backend server..."
echo "   Backend will be available at: http://localhost:5001"
echo ""

# Start the backend server
python3 backend.py
