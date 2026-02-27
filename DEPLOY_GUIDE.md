# 🚀 Quick Deploy Guide

## Deploy to Vercel (5 Minutes)

### Step 1: Deploy
```bash
./deploy-vercel.sh
```

Or manually:
```bash
vercel --prod
```

### Step 2: Copy Your URL
After deployment, you'll see:
```
✅ Production: https://ecommerce-app-abc123.vercel.app
```

### Step 3: Update API Configuration
Open [src/services/api.ts](src/services/api.ts) and replace:
```typescript
const VERCEL_API_URL = 'YOUR_VERCEL_URL_HERE';
```

With your actual URL:
```typescript
const VERCEL_API_URL = 'https://ecommerce-app-abc123.vercel.app';
```

### Step 4: Test Your API
```bash
# Test products endpoint
curl https://your-url.vercel.app/products

# Test login
curl -X POST https://your-url.vercel.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password123"}'
```

### Step 5: Rebuild App
```bash
npm run android
```

## ✨ Features

✅ **Automatic Environment Detection**
- Development: Uses local server (http://10.0.2.2:3000)
- Production: Uses Vercel URL

✅ **Zero Configuration**
- Works with existing db.json
- All custom routes preserved (auth, cart, orders)

✅ **Free Hosting**
- Vercel free tier includes:
  - 100GB bandwidth/month
  - Unlimited deployments
  - Automatic HTTPS

## 📝 Important Notes

### Data Persistence
⚠️ **Vercel serverless functions don't persist file changes**

Your db.json data will:
- ✅ Work for GET requests (reading data)
- ⚠️ Reset on POST/PUT/DELETE between requests
- 🔄 Reset completely on each new deployment

**For Production with Real Data Persistence:**
Consider migrating to a database:
- MongoDB Atlas (free tier)
- Supabase (free tier)
- Firebase Realtime Database
- Vercel KV Storage

### Current Behavior
- Users can register/login (data resets after function timeout)
- Products are read-only (perfect for demo)
- Cart/Orders work temporarily (reset between deployments)

## 🔧 Troubleshooting

### "Command vercel not found"
```bash
npm install -g vercel
```

### CORS Errors
The server.js already includes CORS headers. If you still get errors, ensure your Vercel URL is correctly set.

### API Returns 404
- Verify vercel.json is in the root directory
- Check that server.js is not in a subdirectory
- Redeploy: `vercel --prod`

## 🎯 Next Steps (Optional)

### Add Environment Variables
1. Go to Vercel Dashboard → Your Project → Settings → Environment Variables
2. Add variables like `DATABASE_URL`, `JWT_SECRET`, etc.

### Custom Domain
1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Update API_URL in api.ts

### Monitoring
- View logs: `vercel logs`
- Analytics available in Vercel Dashboard
