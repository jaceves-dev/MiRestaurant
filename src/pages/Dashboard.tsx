import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import useStore from '../store/useStore';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import ThemeToggle from '../components/ThemeToggle';

const SKELETON_COUNT = 8;

export default function Dashboard() {
  const { products, loading, error, fetchProducts } = useStore();
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filtered = products.filter((p) =>
    (p.name ?? '').toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="dashboard">
      <header className="header">
        <div className="header__content">
          <div className="header__left">
            <h1 className="header__title">🍽 MiRestaurant</h1>
            <p className="header__subtitle">Menú del día</p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="dashboard__main">
        <div className="search-wrap">
          <input
            type="search"
            className="search-input"
            placeholder="Buscar productos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Buscar productos por nombre"
          />
        </div>

        {/* Skeletons mientras carga */}
        {loading && (
          <div className="products-grid" aria-busy="true" aria-label="Cargando productos">
            {Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <motion.div
            className="status-center error"
            role="alert"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <p>{error}</p>
            <button className="btn-retry" onClick={() => void fetchProducts()}>
              Reintentar
            </button>
          </motion.div>
        )}

        {/* Sin resultados */}
        {!loading && !error && filtered.length === 0 && (
          <motion.div
            className="status-center"
            role="status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p>No se encontraron productos.</p>
          </motion.div>
        )}

        {/* Grid de productos */}
        {!loading && !error && filtered.length > 0 && (
          <AnimatePresence mode="wait">
            <div
              className="products-grid"
              role="list"
              aria-label="Lista de productos"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  role="listitem"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04, duration: 0.35 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </AnimatePresence>
        )}
      </main>
    </div>
  );
}
