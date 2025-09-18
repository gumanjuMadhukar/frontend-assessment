// src/app/store/productStore.ts
import { create } from "zustand";
import api from "@/app/api/axios";

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: number;
}

interface ProductStore {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
  createProduct: (product: Omit<Product, "id">) => Promise<void>;
}

export const useProductStore = create<ProductStore>((set) => ({
  products: [],
  loading: false,
  error: null,
  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const { data } = await api.get("/products");
      set({ products: data, loading: false });
    } catch (err: any) {
      set({ error: err.message || "Failed to fetch products", loading: false });
    }
  },

  createProduct: async (product) => {
    set({ loading: true });
    try {
      const { data } = await api.post("/products/", product);
      set((state) => ({ products: [data, ...state.products], loading: false }));
    } catch (err: any) {
      set({ error: err.message || "Failed to create product", loading: false });
    }
  },
}));
