import {create} from 'zustand';
import {Product, Category} from '../types';
import {productsAPI, categoriesAPI} from '../services/api';

interface ProductsState {
  products: Product[];
  categories: Category[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  currentPage: number;
  searchQuery: string;
  selectedCategory: string;
  sortBy: string;
  fetchProducts: (params?: {
    page?: number;
    append?: boolean;
    q?: string;
    category?: string;
    sort?: string;
  }) => Promise<void>;
  fetchCategories: () => Promise<void>;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (category: string) => void;
  setSortBy: (sort: string) => void;
  resetFilters: () => void;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  categories: [{ id: 'all', name: 'All' }],
  loading: false,
  error: null,
  hasMore: true,
  currentPage: 1,
  searchQuery: '',
  selectedCategory: 'all',
  sortBy: '',

  fetchProducts: async (params = {}) => {
    try {
      set({loading: true, error: null});
      
      const {
        page = 1,
        append = false,
        q = get().searchQuery,
        category = get().selectedCategory,
        sort = get().sortBy,
      } = params;

      const apiParams: any = {
        _page: page,
        _limit: 10,
      };

      if (q) {
        apiParams.title_like = q;
      }

      if (category && category !== 'all') {
        apiParams.category = category;
      }

      if (sort) {
        const [field, order] = sort.split('_');
        apiParams._sort = field;
        apiParams._order = order;
      }

      const newProducts = await productsAPI.getProducts(apiParams);
      
      // Remove duplicates by creating a map of unique products
      const existingProducts = append ? get().products : [];
      const existingIds = new Set(existingProducts.map(p => p.id));
      const uniqueNewProducts = newProducts.filter(p => !existingIds.has(p.id));
      
      set({
        products: append ? [...existingProducts, ...uniqueNewProducts] : newProducts,
        currentPage: page,
        hasMore: newProducts.length === 10,
        loading: false,
      });
    } catch (error: any) {
      const errorMessage = error.response?.data?.error?.message || 'Failed to fetch products';
      set({error: errorMessage, loading: false});
    }
  },

  fetchCategories: async () => {
    try {
      console.log('Fetching categories...');
      const categories = await categoriesAPI.getCategories();
      console.log('Categories fetched:', categories);
      set({categories: [{ id: 'all', name: 'All' }, ...categories]});
    } catch (error: any) {
      console.error('Failed to fetch categories:', error);
      set({categories: [{ id: 'all', name: 'All' }]});
    }
  },

  setSearchQuery: (query: string) => {
    set({searchQuery: query});
  },

  setSelectedCategory: (category: string) => {
    set({selectedCategory: category, currentPage: 1});
  },

  setSortBy: (sort: string) => {
    set({sortBy: sort, currentPage: 1});
  },

  resetFilters: () => {
    set({
      searchQuery: '',
      selectedCategory: 'all',
      sortBy: '',
      currentPage: 1,
    });
  },
}));
