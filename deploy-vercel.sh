#!/bin/bash

echo "🚀 Deploying ECommerce API to Vercel..."
echo ""

# Check if vercel is installed
if ! command -v vercel &> /dev/null; then
    echo "❌ Vercel CLI not found. Installing..."
    npm install -g vercel
fi

echo "📦 Starting deployment..."
echo ""

# Deploy to Vercel
vercel --prod

echo ""
echo "✅ Deployment complete!"
echo ""
echo "📝 Next steps:"
echo "1. Copy your deployment URL from above"
echo "2. Open src/services/api.ts"
echo "3. Replace 'YOUR_VERCEL_URL_HERE' with your deployment URL"
echo "4. Rebuild your app: npm run android"
echo ""
echo "💡 Tip: Your URL will look like: https://ecommerce-app-xxx.vercel.app"
