import {create} from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {User} from '../types';
import {authAPI, setAuthToken} from '../services/api';

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
  isFirstTimeUser: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
  loadStoredAuth: () => Promise<void>;
  setFirstTimeUserComplete: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  isFirstTimeUser: false,

  login: async (email: string, password: string) => {
    try {
      set({loading: true, error: null});
      const response = await authAPI.login(email, password);
      
      await AsyncStorage.setItem('authToken', response.accessToken);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      
      // Check if user has seen the ready card before
      const hasSeenReadyCard = await AsyncStorage.getItem('hasSeenReadyCard');
      
      setAuthToken(response.accessToken);
      
      set({
        user: response.user,
        token: response.accessToken,
        isAuthenticated: true,
        isFirstTimeUser: !hasSeenReadyCard,
        loading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Login failed';
      set({error: errorMessage, loading: false});
      throw error;
    }
  },

  register: async (email: string, password: string, name: string) => {
    try {
      set({loading: true, error: null});
      const response = await authAPI.register(email, password, name);
      
      await AsyncStorage.setItem('authToken', response.accessToken);
      await AsyncStorage.setItem('user', JSON.stringify(response.user));
      
      setAuthToken(response.accessToken);
      
      set({
        user: response.user,
        token: response.accessToken,
        isAuthenticated: true,
        isFirstTimeUser: true, // Always show ready card for new signups
        loading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Registration failed';
      set({error: errorMessage, loading: false});
      throw error;
    }
  },

  logout: async () => {
    await AsyncStorage.removeItem('authToken');
    await AsyncStorage.removeItem('user');
    setAuthToken(null);
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      isFirstTimeUser: false,
      error: null,
    });
  },

  loadStoredAuth: async () => {
    try {
      const token = await AsyncStorage.getItem('authToken');
      const userStr = await AsyncStorage.getItem('user');
      
      if (token && userStr) {
        const user = JSON.parse(userStr);
        setAuthToken(token);
        set({
          user,
          token,
          isAuthenticated: true,
          isFirstTimeUser: false, // Already logged in before
        });
      }
    } catch (error) {
      console.error('Failed to load stored auth:', error);
    }
  },

  setFirstTimeUserComplete: async () => {
    await AsyncStorage.setItem('hasSeenReadyCard', 'true');
    set({isFirstTimeUser: false});
  },
}));
