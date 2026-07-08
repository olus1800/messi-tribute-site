#!/bin/bash
# QUICK START GUIDE for Messi Tribute Website

echo "🐐 MESSI TRIBUTE WEBSITE - QUICK START"
echo "======================================"
echo ""

# Check if in correct directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this from the messi-tribute directory."
    exit 1
fi

echo "✅ Project directory verified"
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo "✅ Dependencies installed"
else
    echo "✅ Dependencies already installed"
fi

echo ""
echo "📸 IMAGE SETUP REQUIRED"
echo "======================"
echo ""
echo "You need to add these 4 images before running the site:"
echo ""
echo "1. public/favicon.png"
echo "   ├─ Image: Argentina flag circle"
echo "   └─ Size: 512x512px"
echo ""
echo "2. src/assets/hero-bg.jpg"
echo "   ├─ Image: Messi on field (aerial view)"
echo "   └─ Size: 1920x1440px"
echo ""
echo "3. src/assets/messi-trophy.jpg"
echo "   ├─ Image: Messi holding World Cup trophy"
echo "   └─ Size: 1000x1000px"
echo ""
echo "4. src/assets/afa-crest.png"
echo "   ├─ Image: Argentina Football Association crest"
echo "   └─ Size: 500x500px"
echo ""
echo "See IMAGE_SETUP.md for detailed instructions"
echo ""

# Ask user if they've added images
read -p "Have you added all 4 images? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🚀 Starting development server..."
    echo ""
    npm run dev
else
    echo "📝 Please add the images first, then run:"
    echo "   npm run dev"
    echo ""
    echo "For help, see: IMAGE_SETUP.md"
fi
