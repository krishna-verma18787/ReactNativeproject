# React Native E-Commerce App
# Quick Start Guide

## Prerequisites Check
Before starting, ensure you have:
- ✅ Node.js >= 20 installed
- ✅ npm or yarn
- ✅ For iOS: Xcode and CocoaPods
- ✅ For Android: Android Studio with SDK

## Quick Start (3 Terminals Required)

### Terminal 1: Start Mock API Server
```bash
cd ECommerceApp
npm run server
```
**Expected**: JSON Server running on http://localhost:3000

### Terminal 2: Start Metro Bundler
```bash
cd ECommerceApp
npm start
```
**Expected**: Metro bundler started successfully

### Terminal 3: Run the App

**For iOS Simulator:**
```bash
cd ECommerceApp
npm run ios
```

**For Android Emulator:**
```bash
cd ECommerceApp
npm run android
```

## Test Account
```
Email: sam@example.com
Password: Passw0rd!
```

Or create a new account via the Register screen.

## Common Issues & Solutions

### Issue: "Network request failed"
**Solution**: 
- Ensure JSON Server is running (Terminal 1)
- For Android: Make sure BASE_URL uses `10.0.2.2:3000`
- For iOS: Make sure BASE_URL uses `localhost:3000`

### Issue: Android build fails
**Solution**: 
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Issue: iOS pods error
**Solution**:
```bash
cd ios
pod install
cd ..
npm run ios
```

## Features to Test

1. **Authentication Flow**
   - Register new user
   - Login with credentials
   - Close and reopen app (auto-login)

2. **Product Catalog**
   - Search products
   - Filter by category
   - Scroll for more products
   - Pull to refresh

3. **Product Details**
   - View image carousel
   - Select color/size
   - Add to cart

4. **Shopping Cart**
   - Adjust quantities
   - Remove items
   - View totals

5. **Checkout**
   - Enter shipping address
   - Select payment method
   - Place order

6. **Orders**
   - View order history
   - Check order details

## Running Tests
```bash
npm test
```

## Need Help?
Check the full README.md for detailed documentation.
