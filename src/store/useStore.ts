import { create } from 'zustand';
import { getProducts } from '../api/client';
import type { Product } from '../types/product';

interface StoreState {
  products: Product[];
  loading: boolean;
  error: string | null;
  fetchProducts: () => Promise<void>;
}

const parseError = (err: unknown): string => {
  if (!navigator.onLine) return 'Sin conexión a internet. Verifica tu red.';
  const e = err as { response?: { status?: number }; message?: string };
  const status = e.response?.status;
  if (status === 401) return 'Token expirado o inválido. Contacta al administrador.';
  if (status === 404) return 'Endpoint no encontrado. Verifica la URL de la API.';
  if (status !== undefined && status >= 500) return 'Error en el servidor. Intenta más tarde.';
  return e.message ?? 'Error desconocido.';
};

const useStore = create<StoreState>((set) => ({
  products: [],
  loading: false,
  error: null,

  fetchProducts: async () => {
    set({ loading: true, error: null });
    try {
      const response = await getProducts();
      const available = (response.data.data ?? []).filter((p) => p.isAvailable);
      const sorted = [...available].sort((a, b) =>
        (a.name ?? '').localeCompare(b.name ?? ''),
      );
      set({ products: sorted, loading: false });
    } catch (err) {
      set({ error: parseError(err), loading: false });
    }
  },
}));

export default useStore;
