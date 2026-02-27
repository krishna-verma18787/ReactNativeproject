import axios from 'axios';
import {
  AuthResponse,
  Product,
  Cart,
  Order,
  Category,
  Address,
} from '../types';

// API Configuration
// Production Vercel URL (deployed and working)
const VERCEL_API_URL = 'https://ec-shope.vercel.app';

// Automatic environment detection
// Development: Use local server (10.0.2.2 for Android emulator, localhost for iOS)
// Production: Use Vercel deployment URL
const BASE_URL = __DEV__ 
  ? VERCEL_API_URL  // Local development (Android emulator)
  : VERCEL_API_URL;  // Use Vercel URL in production

console.log('🌐 API Base URL:', BASE_URL);
console.log('🔧 Development Mode:', __DEV__);

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const setAuthToken = (token: string | null) => {
  if (token) {
    api.defaults.headers.common.Authorization = `Bearer ${token}`;
  } else {
    delete api.defaults.headers.common.Authorization;
  }
};

// Auth APIs
export const authAPI = {
  register: async (
    email: string,
    password: string,
    name: string,
  ): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', {
      email,
      password,
      name,
    });
    return response.data;
  },

  login: async (email: string, password: string): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', {
      email,
      password,
    });
    return response.data;
  },
};

// Products APIs
export const productsAPI = {
  getProducts: async (params?: {
    page?: number;
    limit?: number;
    q?: string;
    category?: string;
    sort?: string;
  }): Promise<Product[]> => {
    const response = await api.get<Product[]>('/products', { params });
    return response.data;
  },

  getProductById: async (id: string): Promise<Product> => {
    const response = await api.get<Product>(`/products/${id}`);
    return response.data;
  },
};

// Categories API
export const categoriesAPI = {
  getCategories: async (): Promise<Category[]> => {
    const response = await api.get<Category[]>('/categories');
    return response.data;
  },
};

// Cart APIs
export const cartAPI = {
  getCart: async (): Promise<Cart> => {
    const response = await api.get<Cart>('/cart');
    return response.data;
  },

  addItem: async (productId: string, qty: number): Promise<Cart> => {
    const response = await api.post<Cart>('/cart/items', { productId, qty });
    return response.data;
  },

  updateItem: async (productId: string, qty: number): Promise<Cart> => {
    const response = await api.patch<Cart>(`/cart/items/${productId}`, {
      qty,
    });
    return response.data;
  },

  removeItem: async (productId: string): Promise<void> => {
    await api.delete(`/cart/items/${productId}`);
  },
};

// Checkout & Orders APIs
export const ordersAPI = {
  checkout: async (
    address: Address,
    paymentMethod: string,
  ): Promise<{orderId: string; status: string; amount: number; createdAt: string}> => {
    const response = await api.post('/checkout', {
      address,
      payment: { method: paymentMethod },
    });
    return response.data;
  },

  getOrders: async (params?: {
    page?: number;
    limit?: number;
  }): Promise<Order[]> => {
    const response = await api.get<Order[]>('/orders', { params });
    return response.data;
  },

  getOrderById: async (id: string): Promise<Order> => {
    const response = await api.get<Order>(`/orders/${id}`);
    return response.data;
  },
};

// Password Recovery APIs
export const passwordRecoveryAPI = {
  generateCode: async (email: string, method: 'sms' | 'email'): Promise<{
    success: boolean;
    message: string;
    code?: string;
  }> => {
    const response = await api.post('/api/password-recovery/generate', {
      email,
      method,
    });
    return response.data;
  },

  validateCode: async (email: string, code: string): Promise<{
    success: boolean;
    message: string;
  }> => {
    const response = await api.post('/api/password-recovery/validate', {
      email,
      code,
    });
    return response.data;
  },

  resetPassword: async (email: string, newPassword: string): Promise<{
    success: boolean;
    message: string;
  }> => {
    const response = await api.post('/api/password-recovery/reset', {
      email,
      newPassword,
    });
    return response.data;
  },
};

export default api;
