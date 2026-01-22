#!/bin/bash

# Deployment script for Hostinger VPS
# Usage: ./deploy.sh

echo "🚀 Starting deployment process..."

# Check if .env.production exists
if [ ! -f .env.production ]; then
    echo "⚠️  .env.production not found. Creating from example..."
    cp .env.production.example .env.production
    echo "📝 Please edit .env.production with your actual values!"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install --production

# Build the application
echo "🔨 Building application..."
npm run build

# Restart PM2
echo "🔄 Restarting application..."
pm2 restart genius-apps-solutions || pm2 start ecosystem.config.cjs

# Show status
echo "✅ Deployment complete!"
pm2 status
echo ""
echo "📊 View logs with: pm2 logs genius-apps-solutions"
