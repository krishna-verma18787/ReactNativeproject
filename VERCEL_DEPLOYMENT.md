# Deploy JSON Server to Vercel

## Steps to Deploy

### 1. Install Vercel CLI (if not already installed)
```bash
npm install -g vercel
```

### 2. Login to Vercel
```bash
vercel login
```

### 3. Deploy to Vercel
```bash
vercel
```

Follow the prompts:
- Set up and deploy: Yes
- Which scope: Select your account
- Link to existing project: No
- Project name: ecommerce-api (or your preferred name)
- Directory: ./ (press Enter)
- Override settings: No

### 4. Deploy to Production
```bash
vercel --prod
```

### 5. Note Your Deployment URL
After deployment, you'll get a URL like:
- `https://ecommerce-api-xxx.vercel.app`

### 6. Update the App Configuration
Once deployed, update the API base URL in `src/services/api.ts`:

```typescript
const BASE_URL = 'https://your-deployment-url.vercel.app';
```

Or use environment variables for better flexibility:

```typescript
const BASE_URL = __DEV__ 
  ? 'http://10.0.2.2:3000' 
  : 'https://your-deployment-url.vercel.app';
```

## Testing Your Deployed API

Test endpoints after deployment:

```bash
# Test products endpoint
curl https://your-deployment-url.vercel.app/products

# Test auth endpoint
curl -X POST https://your-deployment-url.vercel.app/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

## Important Notes

1. **Data Persistence**: Vercel serverless functions don't persist file changes between requests. Consider:
   - Using a database (MongoDB, PostgreSQL, etc.)
   - Using Vercel KV or other storage solutions
   - For mock data only: data resets on each deployment

2. **Environment Variables**: Set sensitive data in Vercel dashboard:
   - Go to your project settings
   - Navigate to Environment Variables
   - Add your variables

3. **CORS**: The server.js already includes CORS headers, but verify they work with your app.

4. **Rate Limits**: Be aware of Vercel's free tier limits:
   - 100GB bandwidth/month
   - 100 hours serverless function execution/month
   - 6,000 requests/minute

## Alternative: Using a Cloud Database

For production use, consider migrating to a real database:

### Option 1: MongoDB Atlas (Free Tier Available)
```bash
npm install mongodb
```

### Option 2: Supabase (Free Tier Available)
```bash
npm install @supabase/supabase-js
```

### Option 3: Firebase Realtime Database
```bash
npm install firebase
```

## Troubleshooting

### Issue: Routes not working
- Check vercel.json configuration
- Ensure all routes are correctly mapped

### Issue: Data not persisting
- This is expected with file-based storage on Vercel
- Migrate to a proper database for persistence

### Issue: CORS errors
- Check CORS headers in server.js
- Verify allowed origins include your app

### Issue: Function timeout
- Optimize your endpoints
- Vercel has a 10s timeout for serverless functions on free tier
