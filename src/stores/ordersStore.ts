import {create} from 'zustand';
import {Order, Address} from '../types';
import {ordersAPI} from '../services/api';

interface OrdersState {
  orders: Order[];
  loading: boolean;
  error: string | null;
  fetchOrders: () => Promise<void>;
  placeOrder: (address: Address, paymentMethod: string) => Promise<string>;
}

export const useOrdersStore = create<OrdersState>((set, get) => ({
  orders: [],
  loading: false,
  error: null,

  fetchOrders: async () => {
    try {
      set({loading: true, error: null});
      const orders = await ordersAPI.getOrders();
      set({orders, loading: false});
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to fetch orders';
      set({error: errorMessage, loading: false});
    }
  },

  placeOrder: async (address: Address, paymentMethod: string) => {
    try {
      set({loading: true, error: null});
      const response = await ordersAPI.checkout(address, paymentMethod);
      set({loading: false});
      return response.orderId;
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to place order';
      set({error: errorMessage, loading: false});
      throw error;
    }
  },
}));
