import { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import useStore from '../store/useStore';
import ThemeToggle from '../components/ThemeToggle';
import { formatPrice } from '../utils/format';
import type { Product } from '../types/product';

interface LocationState {
  product?: Product;
}

export default function ProductDetail() {
  const { state } = useLocation() as { state: LocationState | null };
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const products = useStore((s) => s.products);
  const [imgError, setImgError] = useState(false);

  const product: Product | undefined =
    state?.product ?? products.find((p) => String(p.id) === id);

  if (!product) {
    return (
      <div className="detail">
        <div className="status-center" role="status">
          <p>Producto no encontrado.</p>
          <button className="btn-back" onClick={() => navigate('/')}>
            Volver al menú
          </button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      className="detail"
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
    >
      <header className="detail__header">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button
            className="btn-back"
            onClick={() => navigate(-1)}
            aria-label="Regresar al dashboard"
          >
            ← Volver
          </button>
          <ThemeToggle />
        </div>
      </header>

      <div className="detail__content">
        {/* Imagen con animación */}
        <motion.div
          className="detail__image-wrap"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          {product.image && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="detail__image"
              onError={() => setImgError(true)}
            />
          ) : (
            <div className="detail__placeholder" aria-hidden="true">
              <span>🍽</span>
            </div>
          )}
        </motion.div>

        {/* Info con stagger */}
        <motion.div
          className="detail__info"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {[
            <h1 key="name" className="detail__name">{product.name}</h1>,

            <div key="price" className="detail__price-row">
              <span className="detail__price">{formatPrice(product.price)}</span>
              {product.sku && (
                <span className="detail__sku" aria-label={`SKU: ${product.sku}`}>
                  SKU: {product.sku}
                </span>
              )}
            </div>,

            product.description && (
              <p key="desc" className="detail__description">{product.description}</p>
            ),
          ].filter(Boolean).map((el, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.35 } },
              }}
            >
              {el}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
