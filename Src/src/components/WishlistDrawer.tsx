import React from 'react';
import { X, Trash2, ArrowRight, ShoppingBag, Heart } from 'lucide-react';
import { Product } from '../types';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedProducts: Product[];
  onRemove: (id: number) => void;
  onOpenDetails: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  savedProducts,
  onRemove,
  onOpenDetails,
}) => {
  if (!isOpen) return null;

  const totalLKR = savedProducts
    .filter((p) => p.currency === 'LKR')
    .reduce((acc, p) => acc + p.price, 0);

  return (
    <div className="drawer-overlay" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div className="drawer-title-wrap">
            <Heart size={20} className="drawer-heart-icon" />
            <h3>Your Wishlist</h3>
            <span className="drawer-count-pill">{savedProducts.length} items</span>
          </div>
          <button type="button" className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {savedProducts.length === 0 ? (
            <div className="drawer-empty-state">
              <div className="empty-heart-circle">
                <Heart size={32} />
              </div>
              <h4>Your wishlist is empty</h4>
              <p>Explore our curated gift collection and tap the heart icon to save gifts you adore.</p>
              <button
                type="button"
                className="primary-berry-btn mt-3"
                onClick={onClose}
              >
                Browse Gifts
              </button>
            </div>
          ) : (
            <div className="wishlist-items-list">
              {savedProducts.map((p) => (
                <div key={p.id} className="wishlist-item-row">
                  <img src={p.image} alt={p.name} className="wishlist-item-img" />
                  <div className="wishlist-item-info">
                    <h4>{p.name}</h4>
                    <span className="wishlist-price">
                      {p.currency === 'LKR' ? `Rs. ${p.price.toLocaleString()}` : `$${p.price}`}
                    </span>
                    <button
                      type="button"
                      className="wishlist-view-btn"
                      onClick={() => {
                        onOpenDetails(p);
                        onClose();
                      }}
                    >
                      View Details <ArrowRight size={12} />
                    </button>
                  </div>
                  <button
                    type="button"
                    className="wishlist-delete-btn"
                    onClick={() => onRemove(p.id)}
                    title="Remove item"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {savedProducts.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total-row">
              <span>Estimated LKR Total:</span>
              <strong>Rs. {totalLKR.toLocaleString()}</strong>
            </div>
            <button
              type="button"
              className="primary-berry-btn full-width"
              onClick={() => {
                alert('Your wishlist link has been copied to clipboard! Share it with loved ones.');
              }}
            >
              <ShoppingBag size={16} /> Share Wishlist or Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
