import { create } from 'zustand';
import apiClient from '@/lib/apiClient';
import { Product, ProductsResponse, CategoryItem } from '@/types';

interface ProductsState {
  products:          Product[];
  total:             number;
  currentPage:       number;
  limit:             number;
  searchQuery:       string;
  selectedCategory:  string;
  categories:        CategoryItem[];
  categoriesLoading: boolean;
  selectedProduct:   Product | null;
  loading:           boolean;
  error:             string | null;
  cache:             Record<string, { products: Product[]; total: number }>;

  fetchProducts:        (page?: number, search?: string, category?: string) => Promise<void>;
  fetchProductById:     (id: number) => Promise<void>;
  fetchCategories:      () => Promise<void>;
  setSearchQuery:       (q: string) => void;
  setSelectedCategory:  (cat: string) => void;
  setCurrentPage:       (page: number) => void;
  clearSelectedProduct: () => void;
}

const LIMIT = 12;

const useProductsStore = create<ProductsState>((set, get) => ({
  products:          [],
  total:             0,
  currentPage:       1,
  limit:             LIMIT,
  searchQuery:       '',
  selectedCategory:  '',
  categories:        [],
  categoriesLoading: false,
  selectedProduct:   null,
  loading:           false,
  error:             null,
  cache:             {},

  fetchProducts: async (page = 1, search = '', category = '') => {
    const cacheKey = `${page}-${search}-${category}`;
    const cached   = get().cache[cacheKey];

    if (cached) {
      set({
        products:         cached.products,
        total:            cached.total,
        currentPage:      page,
        searchQuery:      search,
        selectedCategory: category,
      });
      return;
    }

    set({ loading: true, error: null });

    try {
      const skip = (page - 1) * LIMIT;
      let response;

      if (search.trim()) {
        response = await apiClient.get<ProductsResponse>(
          `/products/search?q=${encodeURIComponent(search)}&limit=${LIMIT}&skip=${skip}`
        );
      } else if (category) {
        response = await apiClient.get<ProductsResponse>(
          `/products/category/${encodeURIComponent(category)}?limit=${LIMIT}&skip=${skip}`
        );
      } else {
        response = await apiClient.get<ProductsResponse>(
          `/products?limit=${LIMIT}&skip=${skip}`
        );
      }

      const { products, total } = response.data;

      set((state) => ({
        products,
        total,
        currentPage:      page,
        searchQuery:      search,
        selectedCategory: category,
        loading:          false,
        cache:            { ...state.cache, [cacheKey]: { products, total } },
      }));
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch products',
      });
    }
  },

  fetchProductById: async (id: number) => {
    set({ loading: true, error: null, selectedProduct: null });
    try {
      const response = await apiClient.get<Product>(`/products/${id}`);
      set({ selectedProduct: response.data, loading: false });
    } catch (error: unknown) {
      set({
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch product',
      });
    }
  },

  fetchCategories: async () => {
    if (get().categories.length > 0) return;
    set({ categoriesLoading: true });
    try {
      const response = await apiClient.get<CategoryItem[]>('/products/categories');
      set({ categories: response.data, categoriesLoading: false });
    } catch {
      set({ categoriesLoading: false });
    }
  },

  setSearchQuery:       (q)   => set({ searchQuery: q }),
  setSelectedCategory:  (cat) => set({ selectedCategory: cat }),
  setCurrentPage:       (p)   => set({ currentPage: p }),
  clearSelectedProduct: ()    => set({ selectedProduct: null }),
}));

export default useProductsStore;
