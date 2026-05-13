import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { formatPrice } from '../utils/format';
import type { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const navigate = useNavigate();
  const [imgError, setImgError] = useState(false);
  const cardRef = useRef<HTMLButtonElement>(null);

  // ── Efecto 3D tilt con mouse ──────────────────────────────
  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -10;
    const rotateY = ((x - cx) / cx) * 10;
    card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.04,1.04,1.04)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
  };

  const handleClick = () => {
    navigate(`/product/${product.id}`, { state: { product } });
  };

  return (
    <motion.div
      className="card-3d-wrapper"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      <button
        ref={cardRef}
        className="product-card"
        onClick={handleClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-label={`Ver detalle de ${product.name}`}
      >
        <div className="product-card__image-wrap">
          {product.image && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              className="product-card__image"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="product-card__placeholder" aria-hidden="true">
              <span>🍽</span>
            </div>
          )}
          <div className="product-card__overlay" />
        </div>

        <div className="product-card__info">
          <h3 className="product-card__name">{product.name}</h3>
          <span className="product-card__price">{formatPrice(product.price)}</span>
        </div>
      </button>
    </motion.div>
  );
}
