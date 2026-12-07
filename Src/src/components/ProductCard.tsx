import React from 'react';
import { Heart, Star, ArrowRight, MapPin, Globe } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  isSaved: boolean;
  onToggleWishlist: (id: number) => void;
  onOpenDetails: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isSaved,
  onToggleWishlist,
  onOpenDetails,
}) => {
  return (
    <article className="product-luxury-card">
      {/* Top Image Container */}
      <div className="product-image-box">
        <img
          src={product.image}
          alt={product.name}
          className="product-img"
          loading="lazy"
        />

        {/* Top Badges */}
        <div className="product-badges-layer">
          {product.badge && (
            <span className="product-pill-badge signature-badge">
              {product.badge}
            </span>
          )}
          <span className="product-pill-badge market-badge">
            {product.market === 'Local' ? (
              <>
                <MapPin size={11} /> 🇱🇰 Sri Lanka
              </>
            ) : (
              <>
                <Globe size={11} /> 🌍 International
              </>
            )}
          </span>
        </div>

        {/* Wishlist Heart Button */}
        <button
          type="button"
          className={`wishlist-heart-btn ${isSaved ? 'is-active' : ''}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product.id);
          }}
          aria-label={isSaved ? 'Remove from wishlist' : 'Save to wishlist'}
        >
          <Heart
            size={18}
            fill={isSaved ? '#c54988' : 'none'}
            stroke={isSaved ? '#c54988' : '#683e60'}
          />
        </button>
      </div>

      {/* Product Content Details */}
      <div className="product-card-body">
        <div className="product-category-row">
          <span className="product-category-text">{product.category}</span>
          <div className="product-rating">
            <Star size={12} fill="#e59819" stroke="#e59819" />
            <span>{product.rating.toFixed(1)}</span>
            <small>({product.reviewsCount})</small>
          </div>
        </div>

        <h3 className="product-title" onClick={() => onOpenDetails(product)}>
          {product.name}
        </h3>

        <p className="product-shop-name">
          {product.shopName} · {product.shopLocation}
        </p>

        <div className="product-card-footer">
          <div className="product-price-box">
            <span className="current-price">
              {product.currency === 'LKR'
                ? `Rs. ${product.price.toLocaleString()}`
                : `$${product.price}`}
            </span>
            {product.originalPrice && (
              <span className="original-price">
                {product.currency === 'LKR'
                  ? `Rs. ${product.originalPrice.toLocaleString()}`
                  : `$${product.originalPrice}`}
              </span>
            )}
          </div>

          <button
            type="button"
            className="view-gift-btn"
            onClick={() => onOpenDetails(product)}
          >
            <span>View gift</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </article>
  );
};
