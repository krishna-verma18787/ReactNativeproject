export interface User {
  id: string;
  name: string;
  email: string;
}

export interface AuthResponse {
  user: User;
  accessToken: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  thumbnail: string;
  images: string[];
  rating: number;
  reviewsCount: number;
  category: string;
  brand: string;
  stock: number;
  options?: {
    colors: string[];
    sizes: string[];
  };
}

export interface CartItem {
  productId: string;
  title: string;
  thumbnail: string;
  price: number;
  qty: number;
}

export interface Cart {
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
}

export interface Address {
  name: string;
  phone: string;
  line1: string;
  city: string;
  postalCode: string;
  country: string;
}

export interface Order {
  id: string;
  userId?: string;
  status: string;
  amount: number;
  createdAt: string;
  shippingAddress?: Address;
  paymentMethod?: string;
  items: CartItem[];
}

export interface Category {
  id: string;
  name: string;
}

export interface ApiError {
  error: {
    code: string;
    message: string;
  };
}
