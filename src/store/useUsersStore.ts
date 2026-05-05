import { create } from 'zustand';
import axios from 'axios';

interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  gender: string;
  phone: string;
  age: number;
  birthDate: string;
  role: string;
  company: { name: string };
  address: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
  [key: string]: unknown; // Allow other properties
}

interface UsersState {
  users: User[];
  total: number;
  loading: boolean;
  error: string | null;
  cache: Record<string, { users: User[]; total: number }>;
  singleUserCache: Record<string, User>;
  currentUser: User | null;
  fetchUsers: (skip: number, limit: number, search?: string) => Promise<void>;
  fetchUserById: (id: string) => Promise<void>;
}

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  total: 0,
  loading: false,
  error: null,
  cache: {},
  singleUserCache: {},
  currentUser: null,

  fetchUserById: async (id: string) => {
    const { singleUserCache } = get();

    // Client-side caching: avoid repeat API calls for single user
    if (singleUserCache[id]) {
      set({ currentUser: singleUserCache[id], loading: false, error: null });
      return;
    }

    set({ loading: true, error: null, currentUser: null });
    try {
      const response = await axios.get(`https://dummyjson.com/users/${id}`);
      set((state) => ({
        currentUser: response.data,
        loading: false,
        singleUserCache: {
          ...state.singleUserCache,
          [id]: response.data,
        },
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'An error occurred', loading: false });
    }
  },

  fetchUsers: async (skip, limit, search = '') => {
    const cacheKey = `skip${skip}-limit${limit}-search${search}`;
    const { cache } = get();

    // Client-side caching: avoid repeat API calls if we already have the data for this page/search
    if (cache[cacheKey]) {
      set({
        users: cache[cacheKey].users,
        total: cache[cacheKey].total,
        loading: false,
        error: null,
      });
      return;
    }

    set({ loading: true, error: null });
    try {
      let url = `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      if (search) {
        url = `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`;
      }
      
      const response = await axios.get(url);
      const data = response.data;

      set((state) => ({
        users: data.users,
        total: data.total,
        loading: false,
        cache: {
          ...state.cache,
          [cacheKey]: { users: data.users, total: data.total },
        },
      }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'An error occurred', loading: false });
    }
  },
}));
