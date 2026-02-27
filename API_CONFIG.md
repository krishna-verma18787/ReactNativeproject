# API Configuration Guide

## Base URL Configuration

The app's API base URL is configured in `src/services/api.ts`.

### Current Configuration
```typescript
const BASE_URL = 'http://localhost:3000';
```

### Platform-Specific Configuration

#### iOS Simulator
✅ Use: `http://localhost:3000`
```typescript
const BASE_URL = 'http://localhost:3000';
```

#### Android Emulator
⚠️ Update to: `http://10.0.2.2:3000`
```typescript
const BASE_URL = 'http://10.0.2.2:3000';
```

#### Physical Device (iOS or Android)
⚠️ Update to your computer's IP address
```typescript
const BASE_URL = 'http://192.168.1.XXX:3000';
```

### Finding Your Computer's IP Address

**macOS:**
```bash
ifconfig | grep "inet " | grep -v 127.0.0.1
```

**Windows:**
```bash
ipconfig
```

**Linux:**
```bash
hostname -I
```

### Making the Change

1. Open `src/services/api.ts`
2. Locate the `BASE_URL` constant (around line 13)
3. Update it according to your platform
4. Save and restart the app

### Environment-Based Configuration (Advanced)

For production apps, consider using environment variables:

```typescript
import Config from 'react-native-config';

const BASE_URL = __DEV__ 
  ? Platform.OS === 'android' 
    ? 'http://10.0.2.2:3000' 
    : 'http://localhost:3000'
  : Config.API_URL;
```

## Troubleshooting

### "Network request failed" Error

1. ✅ Ensure JSON Server is running (`npm run server`)
2. ✅ Check BASE_URL matches your platform
3. ✅ Verify firewall isn't blocking port 3000
4. ✅ For physical devices, ensure device and computer are on same network

### JSON Server Not Accessible

```bash
# Test if server is reachable
curl http://localhost:3000/products

# Or on Android emulator
adb reverse tcp:3000 tcp:3000
```

### Quick Test

After updating BASE_URL, test the connection:
1. Open the app
2. Try to login with test credentials
3. If login works, API is configured correctly!

## Test Credentials

```
Email: sam@example.com
Password: Passw0rd!
```
