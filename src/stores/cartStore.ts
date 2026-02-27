import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Cart} from '../types';
import {cartAPI} from '../services/api';

interface CartState {
  cart: Cart;
  loading: boolean;
  error: string | null;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, qty: number) => Promise<void>;
  updateQuantity: (productId: string, qty: number) => Promise<void>;
  removeFromCart: (productId: string) => Promise<void>;
  clearCart: () => void;
  loadStoredCart: () => Promise<void>;
}

const EMPTY_CART: Cart = {
  items: [],
  subtotal: 0,
  tax: 0,
  total: 0,
};

export const useCartStore = create<CartState>((set, get) => ({
  cart: EMPTY_CART,
  loading: false,
  error: null,

  fetchCart: async () => {
    try {
      set({loading: true, error: null});
      const cart = await cartAPI.getCart();
      await AsyncStorage.setItem('cart', JSON.stringify(cart));
      set({cart, loading: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to fetch cart';
      set({error: errorMessage, loading: false});
    }
  },

  addToCart: async (productId: string, qty: number) => {
    try {
      set({loading: true, error: null});
      const cart = await cartAPI.addItem(productId, qty);
      await AsyncStorage.setItem('cart', JSON.stringify(cart));
      set({cart, loading: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to add item';
      set({error: errorMessage, loading: false});
      throw error;
    }
  },

  updateQuantity: async (productId: string, qty: number) => {
    try {
      set({loading: true, error: null});
      const cart = await cartAPI.updateItem(productId, qty);
      await AsyncStorage.setItem('cart', JSON.stringify(cart));
      set({cart, loading: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to update quantity';
      set({error: errorMessage, loading: false});
    }
  },

  removeFromCart: async (productId: string) => {
    try {
      set({loading: true, error: null});
      await cartAPI.removeItem(productId);
      const updatedCart = {
        ...get().cart,
        items: get().cart.items.filter(item => item.productId !== productId),
      };
      // Recalculate totals
      updatedCart.subtotal = updatedCart.items.reduce(
        (sum, item) => sum + item.price * item.qty,
        0,
      );
      updatedCart.tax = updatedCart.subtotal * 0.09;
      updatedCart.total = updatedCart.subtotal + updatedCart.tax;
      
      await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
      set({cart: updatedCart, loading: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to remove item';
      set({error: errorMessage, loading: false});
    }
  },

  clearCart: () => {
    AsyncStorage.removeItem('cart');
    set({cart: EMPTY_CART});
  },

  loadStoredCart: async () => {
    try {
      const cartStr = await AsyncStorage.getItem('cart');
      if (cartStr) {
        const cart = JSON.parse(cartStr);
        set({cart});
      }
    } catch (error) {
      console.error('Failed to load stored cart:', error);
    }
  },
}));
