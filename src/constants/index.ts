/**
 * Application Constants
 * Centralized configuration for the eCommerce app
 */

// API Configuration
export const API_CONFIG = {
  BASE_URL: 'http://10.0.2.2:3000', // Android emulator localhost
  TIMEOUT: 10000,
  RETRY_ATTEMPTS: 3,
};

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  MAX_PAGE_SIZE: 50,
};

// Search
export const SEARCH_CONFIG = {
  DEBOUNCE_DELAY: 400, // ms
  MIN_SEARCH_LENGTH: 2,
};

// Cart
export const CART_CONFIG = {
  TAX_RATE: 0.09, // 9%
  MIN_QUANTITY: 1,
  MAX_QUANTITY: 99,
};

// Order Status
export const ORDER_STATUS = {
  PENDING: 'pending',
  PROCESSING: 'processing',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
} as const;

// Payment Methods
export const PAYMENT_METHODS = {
  COD: 'COD',
  CARD: 'Card',
  UPI: 'UPI',
} as const;

// Validation
export const VALIDATION = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PHONE_REGEX: /^[+]?[\d\s\-()]+$/,
  POSTAL_CODE_REGEX: /^\d{6}$/,
  MIN_PASSWORD_LENGTH: 6,
  MIN_NAME_LENGTH: 2,
};

// Animation Durations (ms)
export const ANIMATION = {
  SHORT: 200,
  MEDIUM: 300,
  LONG: 500,
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'auth_token',
  USER_DATA: 'user_data',
  CART: 'cart',
  THEME: 'theme_preference',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network error. Please check your connection.',
  GENERIC_ERROR: 'Something went wrong. Please try again.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  INVALID_CREDENTIALS: 'Invalid email or password.',
  ITEM_OUT_OF_STOCK: 'This item is currently out of stock.',
  CART_EMPTY: 'Your cart is empty.',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  ITEM_ADDED: 'Item added to cart!',
  ORDER_PLACED: 'Order placed successfully!',
  PROFILE_UPDATED: 'Profile updated successfully!',
  LOGIN_SUCCESS: 'Welcome back!',
  REGISTER_SUCCESS: 'Account created successfully!',
} as const;
