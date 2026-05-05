import { create } from 'zustand';
import axios from 'axios';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  category: string;
  thumbnail: string;
  images: string[];
  discountPercentage: number;
  brand: string;
  stock: number;
  weight: number;
  sku: string;
  [key: string]: unknown;
}

interface ProductsState {
  products: Product[];
  total: number;
  loading: boolean;
  error: string | null;
  categories: string[];
  cache: Record<string, { products: Product[]; total: number }>;
  singleProductCache: Record<string, Product>;
  currentProduct: Product | null;
  fetchProducts: (skip: number, limit: number, search?: string, category?: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchProductById: (id: string) => Promise<void>;
}

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  total: 0,
  loading: false,
  error: null,
  categories: [],
  cache: {},
  singleProductCache: {},
  currentProduct: null,

  fetchProductById: async (id: string) => {
    const { singleProductCache } = get();

    if (singleProductCache[id]) {
      set({ currentProduct: singleProductCache[id], loading: false, error: null });
      return;
    }

    set({ loading: true, error: null, currentProduct: null });
    try {
      const response = await axios.get(`https://dummyjson.com/products/${id}`);
      set((state) => ({
        currentProduct: response.data,
        loading: false,
        singleProductCache: {
          ...state.singleProductCache,
          [id]: response.data,
        },
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'An error occurred', loading: false });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await axios.get('https://dummyjson.com/products/categories');
      // Dummyjson returns array of objects for categories sometimes, but often strings. 
      // Checking dummyjson format: it returns an array of objects like { slug: '...', name: '...', url: '...' } in recent updates
      // Let's map it safely.
      const data = response.data;
      const categories = data.map((c: { slug: string } | string) => typeof c === 'string' ? c : c.slug);
      set({ categories });
    } catch (e) {
      console.error(e);
    }
  },

  fetchProducts: async (skip, limit, search = '', category = '') => {
    const cacheKey = `skip${skip}-limit${limit}-search${search}-cat${category}`;
    const { cache } = get();

    if (cache[cacheKey]) {
      set({
        products: cache[cacheKey].products,
        total: cache[cacheKey].total,
        loading: false,
        error: null,
      });
      return;
    }

    set({ loading: true, error: null });
    try {
      let url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else if (category && category !== 'all') {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      }
      
      const response = await axios.get(url);
      const data = response.data;

      set((state) => ({
        products: data.products,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { products: data.products, total: data.total },
        },
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'An error occurred', loading: false });
    }
  },
}));
