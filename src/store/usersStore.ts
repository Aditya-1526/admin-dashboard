import { create } from 'zustand';
import apiClient from '@/lib/apiClient';
import { User, UsersResponse } from '@/types';

interface UsersState {
  users:        User[];
  total:        number;
  currentPage:  number;
  limit:        number;
  searchQuery:  string;
  selectedUser: User | null;
  loading:      boolean;
  error:        string | null;
  cache:        Record<string, { users: User[]; total: number }>;

  fetchUsers:        (page?: number, search?: string) => Promise<void>;
  fetchUserById:     (id: number) => Promise<void>;
  setSearchQuery:    (q: string) => void;
  setCurrentPage:    (page: number) => void;
  clearSelectedUser: () => void;
}

const LIMIT = 10;

const useUsersStore = create<UsersState>((set, get) => ({
  users:        [],
  total:        0,
  currentPage:  1,
  limit:        LIMIT,
  searchQuery:  '',
  selectedUser: null,
  loading:      false,
  error:        null,
  cache:        {},

  fetchUsers: async (page = 1, search = '') => {
    const cacheKey = `${page}-${search}`;
    const cached   = get().cache[cacheKey];

    if (cached) {
      set({ users: cached.users, total: cached.total, currentPage: page, searchQuery: search });
      return;
    }

    set({ loading: true, error: null });

    try {
      const skip = (page - 1) * LIMIT;
      let response;

      if (search.trim()) {
        response = await apiClient.get<UsersResponse>(
          `/users/search?q=${encodeURIComponent(search)}&limit=${LIMIT}&skip=${skip}`
        );
      } else {
        response = await apiClient.get<UsersResponse>(
          `/users?limit=${LIMIT}&skip=${skip}`
        );
      }

      const { users, total } = response.data;

      set((state) => ({
        users,
        total,
        currentPage: page,
        searchQuery: search,
        loading:     false,
        cache:       { ...state.cache, [cacheKey]: { users, total } },
      }));
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch users',
      });
    }
  },

  fetchUserById: async (id: number) => {
    set({ loading: true, error: null, selectedUser: null });
    try {
      const response = await apiClient.get<User>(`/users/${id}`);
      set({ selectedUser: response.data, loading: false });
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch user',
      });
    }
  },

  setSearchQuery:    (q)    => set({ searchQuery: q }),
  setCurrentPage:    (page) => set({ currentPage: page }),
  clearSelectedUser: ()     => set({ selectedUser: null }),
}));

export default useUsersStore;
