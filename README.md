# E-Commerce Mobile App - React Native Assessment

A fully functional e-commerce mobile application built with React Native, featuring authentication, product catalog, shopping cart, and order management.

## 📱 Overview

This is a complete e-commerce solution that works seamlessly on both iOS and Android devices in portrait mode. The app includes mock authentication, product browsing, cart management, checkout flow, and order tracking.

## ✨ Features

### Core Features ✅
- **Authentication**
  - User registration and login
  - Token-based authentication
  - Auto-login on app relaunch (AsyncStorage persistence)
  - Form validation with inline errors

- **Product Catalog**
  - Grid layout with product thumbnails, titles, and prices
  - Pull-to-refresh functionality
  - Infinite scroll/pagination
  - Search by product name (debounced - 400ms)
  - Filter by category
  - Product ratings and review counts

- **Product Details**
  - Image carousel with pagination dots
  - Product description (expandable)
  - Color and size selection
  - Stock availability
  - Add to cart functionality

- **Shopping Cart**
  - View cart items with thumbnails
  - Increment/decrement quantity
  - Remove items (with confirmation)
  - Auto-computed subtotal, tax (9%), and total
  - Empty state handling

- **Checkout**
  - Shipping address form with validation
  - Payment method selection (COD/Mock Card)
  - Order summary
  - Client-side form validation

- **Orders**
  - Order history list with status chips
  - Pull-to-refresh
  - Order details with items and shipping address
  - Status indicators (Delivered, Processing, Cancelled)

### Nice-to-Have Features ✅
- Price range filter and sort capabilities
- Accessible touchable items
- Responsive design with 8-pt grid

## 🛠 Tech Stack

- **Framework**: React Native 0.83.1 (CLI)
- **Language**: TypeScript
- **Navigation**: React Navigation 7.x (Stack + Bottom Tabs)
- **State Management**: Zustand
- **Data Fetching**: Axios
- **Persistence**: AsyncStorage
- **Mock API**: JSON Server
- **Testing**: Jest + React Native Testing Library
- **Linting**: ESLint
- **Formatting**: Prettier

## 📋 Architecture Decisions

### State Management - Zustand
**Why Zustand?**
- Lightweight (< 1KB) compared to Redux
- Minimal boilerplate - no actions, reducers, or providers needed
- Built-in TypeScript support
- Easy to integrate with AsyncStorage for persistence
- Perfect for small-to-medium apps like this e-commerce solution

**Store Structure:**
- `authStore`: Manages user authentication and token
- `cartStore`: Handles cart operations with server sync
- `productsStore`: Manages product listing and filters
- `ordersStore`: Handles order placement and history

### API Service Layer
Centralized API calls in `src/services/api.ts` with:
- Axios instance configuration
- Token injection for authenticated requests
- Consistent error handling
- Base URL configuration for different environments

### Component Structure
- **Screens**: Full-page components in `src/screens/`
- **Components**: Reusable UI components in `src/components/`
- **Navigation**: Stack and Tab navigators in `src/navigation/`
- **Types**: TypeScript interfaces in `src/types/`

## 🚀 Getting Started

### Prerequisites
- Node.js >= 20
- npm or yarn
- iOS: Xcode and CocoaPods (for iOS development)
- Android: Android Studio and SDK (for Android development)

### Installation

1. **Clone the repository**
```bash
cd ECommerceApp
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the Mock API Server**
```bash
# In a separate terminal
npm run server
```
This will start JSON Server on http://localhost:3000

4. **Start Metro Bundler**
```bash
# In another terminal
npm start
```

5. **Run the App**

For iOS:
```bash
npm run ios
```

For Android:
```bash
npm run android
```

**Note**: For Android emulator, the API URL is configured for `10.0.2.2:3000`. For physical devices, update the `BASE_URL` in `src/services/api.ts` to your computer's IP address.

## 🧪 Testing

Run the test suite:
```bash
npm test
```

Run tests in watch mode:
```bash
npm test -- --watch
```

Run tests with coverage:
```bash
npm test -- --coverage
```

### Test Coverage
- Login screen validation and authentication flow
- Register screen validation and registration flow
- Form validation edge cases
- Error handling scenarios

## 📱 Screens & Navigation

### Auth Stack (Unauthenticated)
- Login Screen
- Register Screen

### Main App Stack (Authenticated)
- **Home Tab**: Product catalog with search and filters
- **Cart Tab**: Shopping cart management
- **Orders Tab**: Order history
- Product Details (Stack)
- Checkout (Stack)
- Order Success (Stack)
- Order Details (Stack)

## 🔑 Test Credentials

Use these credentials to test the app:
```
Email: sam@example.com
Password: Passw0rd!
```

Or create a new account through the registration screen.

## 📦 Project Structure

```
ECommerceApp/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   └── TextInput.tsx
│   ├── navigation/          # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/            # Screen components
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── HomeScreen.tsx
│   │   ├── ProductDetailsScreen.tsx
│   │   ├── CartScreen.tsx
│   │   ├── CheckoutScreen.tsx
│   │   ├── OrderSuccessScreen.tsx
│   │   ├── OrdersScreen.tsx
│   │   └── OrderDetailsScreen.tsx
│   ├── services/           # API services
│   │   └── api.ts
│   ├── stores/            # Zustand stores
│   │   ├── authStore.ts
│   │   ├── cartStore.ts
│   │   ├── productsStore.ts
│   │   └── ordersStore.ts
│   └── types/             # TypeScript types
│       └── index.ts
├── __tests__/             # Test files
│   ├── LoginScreen.test.tsx
│   └── RegisterScreen.test.tsx
├── db.json                # Mock database
├── server.js              # JSON Server configuration
├── App.tsx                # App entry point
└── package.json
```

## 🎨 UI/UX Features

- **8-point grid system** for consistent spacing
- **Material Design** inspired components
- **Loading states** for async operations
- **Error handling** with user-friendly messages
- **Empty states** for better UX
- **Pull-to-refresh** on lists
- **Confirmation dialogs** for destructive actions
- **Accessibility** labels for screen readers

## 🔒 Data Persistence

- **Auth Token**: Stored in AsyncStorage for auto-login
- **User Data**: Persisted locally
- **Cart Data**: Cached locally and synced with server
- Automatic data restoration on app relaunch

## 🌐 API Endpoints

The app uses the following mock API endpoints:

### Authentication
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user

### Products
- `GET /products` - Get product list (with pagination, search, filters)
- `GET /products/:id` - Get product details

### Cart
- `GET /cart` - Get user cart
- `POST /cart/items` - Add item to cart
- `PATCH /cart/items/:productId` - Update item quantity
- `DELETE /cart/items/:productId` - Remove item from cart

### Orders
- `POST /checkout` - Place order
- `GET /orders` - Get order history
- `GET /orders/:id` - Get order details

### Categories
- `GET /categories` - Get all categories

## 📝 Acceptance Criteria Status

✅ **Auth**: Invalid credentials show inline error; successful login persists token and navigates to Home

✅ **Catalog**: Scrolling loads more; search + category filter debounce ≤ 400ms; empty state shown when no results

✅ **Product Details**: Selecting options updates 'Add to Cart' availability

✅ **Cart**: Quantity changes update totals instantly; removing item prompts confirmation

✅ **Checkout**: Client-side validation; success screen with order id

✅ **Orders**: List shows status chips and is pull-to-refreshable

## 🐛 Known Issues / Improvements

- iOS CocoaPods installation may fail on some systems (app still works on Android)
- For Android physical devices, need to update BASE_URL to computer's IP
- Image caching not implemented (nice-to-have feature)
- Dark theme not implemented (nice-to-have feature)
- Wishlist/favorites not implemented (nice-to-have feature)

## 📄 License

This is an assessment project created for evaluation purposes.

## 👨‍💻 Development

### Linting
```bash
npm run lint
```

### Format Code
Prettier is configured to format code automatically.

## 🙏 Acknowledgments

- React Native Team
- React Navigation
- Zustand
- All open-source contributors

---

**Developed with ❤️ for React Native Assessment**
