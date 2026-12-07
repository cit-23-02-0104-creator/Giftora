import React, { useState, useEffect } from 'react';
import { X, Heart, Star, MapPin, Globe, Check, Truck, Gift, ShieldCheck, User as UserIcon, Phone, CreditCard, Sparkles } from 'lucide-react';
import { Product, User } from '../types';
import { sanitizeInput, isValidEmail } from '../utils/security';

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  isSaved: boolean;
  onToggleWishlist: (id: number) => void;
  currentUser?: User | null;
  onRequireAuth?: () => void;
  onCreateOrder?: (orderData: {
    ribbonColor: string;
    giftNote: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => void;
  lang?: 'EN' | 'SI';
}

export const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({
  product,
  isOpen,
  onClose,
  isSaved,
  onToggleWishlist,
  currentUser,
  onCreateOrder,
  lang = 'EN',
}) => {
  const isSi = lang === 'SI';
  const [giftNote, setGiftNote] = useState('');
  const [ribbonColor, setRibbonColor] = useState('Blush Pink');
  
  // Checkout form fields (prefilled if user logged in)
  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [customerPhone, setCustomerPhone] = useState(currentUser?.phone || '');
  const [deliveryAddress, setDeliveryAddress] = useState(currentUser?.address || '');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'card' | 'bank'>('cod');
  
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderNumber, setOrderNumber] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (currentUser) {
      setCustomerName(currentUser.name || '');
      setCustomerEmail(currentUser.email || '');
      setCustomerPhone(currentUser.phone || '');
      setDeliveryAddress(currentUser.address || '');
    }
  }, [currentUser]);

  if (!isOpen || !product) return null;

  const ribbonColors = ['Blush Pink', 'Burgundy Wine', 'Champagne Gold', 'Emerald Ribbon'];

  const handleStartCheckout = () => {
    setIsCheckingOut(true);
    setFormError(null);
  };

  const handleConfirmOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = sanitizeInput(customerName.trim());
    const cleanEmail = sanitizeInput(customerEmail.trim());
    const cleanPhone = sanitizeInput(customerPhone.trim());
    const cleanAddress = sanitizeInput(deliveryAddress.trim());

    if (!cleanName) {
      setFormError(isSi ? 'කරුණාකර ඔබේ නම ඇතුළත් කරන්න.' : 'Please enter your full name.');
      return;
    }
    if (!isValidEmail(cleanEmail)) {
      setFormError(isSi ? 'වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න.' : 'Please provide a valid email address.');
      return;
    }
    if (!cleanPhone || cleanPhone.length < 9) {
      setFormError(isSi ? 'වලංගු දුරකථන අංකයක් ඇතුළත් කරන්න.' : 'Please provide a valid contact phone number.');
      return;
    }
    if (!cleanAddress) {
      setFormError(isSi ? 'තෑග්ග යැවිය යුතු ලිපිනය ඇතුළත් කරන්න.' : 'Please enter the delivery address.');
      return;
    }

    const generatedId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderNumber(generatedId);

    if (onCreateOrder) {
      onCreateOrder({
        ribbonColor,
        giftNote: sanitizeInput(giftNote.trim()),
        customerName: cleanName,
        customerEmail: cleanEmail,
        customerPhone: cleanPhone,
        deliveryAddress: cleanAddress,
      });
    }

    setOrderConfirmed(true);
  };

  const handleCloseAll = () => {
    setIsCheckingOut(false);
    setOrderConfirmed(false);
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={handleCloseAll}>
      <div className="product-details-modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={handleCloseAll} aria-label="Close">
          <X size={18} />
        </button>

        {orderConfirmed ? (
          /* Order Confirmation View */
          <div className="order-confirmed-box">
            <div className="confirmed-check-circle">
              <Check size={38} />
            </div>
            <h3>{isSi ? 'ඔබගේ ඇණවුම සාර්ථකව භාරගන්නා ලදී!' : 'Your Gift Order Has Been Placed!'}</h3>
            <span className="confirmed-order-id">Order Reference: #{orderNumber}</span>
            <p className="confirmed-subtext">
              {isSi
                ? `${product.shopName} වෙතින් ඔබගේ තෑග්ග පිළියෙල කර ඉතා ඉක්මනින් ${deliveryAddress} වෙත බෙදාහරිනු ඇත.`
                : `Thank you, ${customerName}! ${product.shopName} has received your order and is preparing it with your custom gift note.`}
            </p>

            <div className="confirmed-summary-card">
              <img src={product.image} alt={product.name} className="summary-thumb" />
              <div className="summary-info">
                <h4>{product.name}</h4>
                <span className="summary-price">
                  {product.currency === 'LKR' ? `Rs. ${product.price.toLocaleString()}` : `$${product.price}`}
                </span>
                <span className="summary-ribbon">Ribbon: {ribbonColor}</span>
                {giftNote && <span className="summary-note">Card: "{giftNote}"</span>}
              </div>
            </div>

            <div className="confirmed-actions">
              <button
                type="button"
                className="primary-berry-btn full-width"
                onClick={handleCloseAll}
              >
                {isSi ? 'දිගටම තෑගි තෝරන්න' : 'Continue Shopping'}
              </button>
            </div>
          </div>
        ) : isCheckingOut ? (
          /* Checkout & Customer Details View */
          <div className="checkout-stepper-view">
            <div className="checkout-header-bar">
              <button
                type="button"
                className="back-to-details-btn"
                onClick={() => setIsCheckingOut(false)}
              >
                ← Back to Details
              </button>
              <h3 className="checkout-title">{isSi ? 'තෑගි ඇණවුම් පියවර' : 'Complete Gift Order'}</h3>
            </div>

            {formError && (
              <div className="checkout-error-banner">
                <span>{formError}</span>
              </div>
            )}

            <form onSubmit={handleConfirmOrder} className="checkout-form-grid">
              <div className="checkout-summary-mini">
                <img src={product.image} alt={product.name} />
                <div>
                  <h4>{product.name}</h4>
                  <span className="mini-price">
                    {product.currency === 'LKR' ? `Rs. ${product.price.toLocaleString()}` : `$${product.price}`}
                  </span>
                  <span className="mini-shop">Fulfill by {product.shopName}</span>
                </div>
              </div>

              {/* Customer / Recipient Info */}
              <div className="checkout-section-card">
                <h4 className="section-card-title">
                  <UserIcon size={16} /> {isSi ? 'පාරිභෝගික තොරතුරු (Customer Details)' : 'Your Contact Details'}
                </h4>
                {currentUser && (
                  <div className="logged-in-autofill-notice">
                    <Check size={14} /> Logged in as <strong>{currentUser.name}</strong> ({currentUser.email})
                  </div>
                )}
                <div className="form-fields-row">
                  <div className="field-group">
                    <label>{isSi ? 'ඔබේ නම (Your Full Name)' : 'Your Full Name'} *</label>
                    <input
                      type="text"
                      placeholder="e.g. Kasun Silva"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label>{isSi ? 'ඊමේල් ලිපිනය (Email)' : 'Email Address'} *</label>
                    <input
                      type="email"
                      placeholder="e.g. kasun@gmail.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-fields-row">
                  <div className="field-group">
                    <label>{isSi ? 'දුරකථන අංකය (Mobile / WhatsApp)' : 'Phone Number'} *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +94 77 123 4567"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                    />
                  </div>
                  <div className="field-group">
                    <label>{isSi ? 'තෑග්ග ගෙනවිත් දිය යුතු ලිපිනය' : 'Delivery Address'} *</label>
                    <input
                      type="text"
                      placeholder="e.g. No. 45, Flower Road, Colombo 07"
                      value={deliveryAddress}
                      onChange={(e) => setDeliveryAddress(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="checkout-section-card">
                <h4 className="section-card-title">
                  <CreditCard size={16} /> {isSi ? 'ගෙවීම් ක්‍රමය (Payment Method)' : 'Payment Method'}
                </h4>
                <div className="payment-options-row">
                  <label className={`payment-pill ${paymentMethod === 'cod' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                    />
                    <span>💵 Cash on Delivery (භාණ්ඩ ලැබුණු පසු මුදල් ගෙවීම)</span>
                  </label>
                  <label className={`payment-pill ${paymentMethod === 'bank' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'bank'}
                      onChange={() => setPaymentMethod('bank')}
                    />
                    <span>🏦 Bank Transfer / Direct Deposit</span>
                  </label>
                  <label className={`payment-pill ${paymentMethod === 'card' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                    />
                    <span>💳 Visa / Mastercard / Online Card</span>
                  </label>
                </div>
              </div>

              <div className="checkout-submit-bar">
                <div className="checkout-total-col">
                  <span className="total-label">Total to Pay:</span>
                  <span className="total-amount">
                    {product.currency === 'LKR' ? `Rs. ${product.price.toLocaleString()}` : `$${product.price}`}
                  </span>
                </div>
                <button type="submit" className="primary-berry-btn place-order-btn">
                  <span>{isSi ? 'ඇණවුම තහවුරු කරන්න' : 'Confirm & Place Gift Order'}</span>
                  <Check size={16} />
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Normal Product Details View */
          <div className="product-modal-grid">
            {/* Image & Badges */}
            <div className="modal-image-col">
              <div className="modal-img-wrap">
                <img src={product.image} alt={product.name} />
                <button
                  type="button"
                  className={`modal-wishlist-btn ${isSaved ? 'active' : ''}`}
                  onClick={() => onToggleWishlist(product.id)}
                  title="Save to Wishlist"
                >
                  <Heart size={20} />
                </button>
                {product.badge && <span className="modal-badge">{product.badge}</span>}
              </div>

              <div className="shop-info-card">
                <div className="shop-icon-circle">
                  {product.market === 'Local' ? <MapPin size={18} /> : <Globe size={18} />}
                </div>
                <div>
                  <h4 className="shop-name-title">{product.shopName}</h4>
                  <p className="shop-location-text">{product.shopLocation}</p>
                </div>
              </div>
            </div>

            {/* Details Col */}
            <div className="modal-info-col">
              <div className="modal-top-tags">
                <span className="category-pill">{product.category}</span>
                <div className="rating-pill">
                  <Star size={13} fill="#f59e0b" stroke="#f59e0b" />
                  <span>{product.rating}</span>
                  <span className="reviews-sub">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h2 className="modal-product-title">{product.name}</h2>

              <div className="modal-price-box">
                <span className="price-large">
                  {product.currency === 'LKR' ? `Rs. ${product.price.toLocaleString()}` : `$${product.price}`}
                </span>
                {product.originalPrice && (
                  <span className="price-struck">
                    {product.currency === 'LKR' ? `Rs. ${product.originalPrice.toLocaleString()}` : `$${product.originalPrice}`}
                  </span>
                )}
              </div>

              <p className="modal-description">{product.description}</p>

              {/* Key Features */}
              <div className="modal-features-list">
                {product.features.map((feat, i) => (
                  <div key={i} className="feature-item">
                    <Check size={14} className="feature-check-icon" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Delivery Info */}
              <div className="modal-delivery-notice">
                <Truck size={16} />
                <span>{product.deliveryEstimate}</span>
              </div>

              {/* Gifting Personalization Options */}
              <div className="customization-section">
                <label className="custom-label">
                  <Gift size={15} /> Select Satin Ribbon Color
                </label>
                <div className="ribbon-pills">
                  {ribbonColors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      className={`ribbon-pill ${ribbonColor === color ? 'selected' : ''}`}
                      onClick={() => setRibbonColor(color)}
                    >
                      {color}
                    </button>
                  ))}
                </div>

                <label className="custom-label mt-3">Complimentary Handwritten Gift Card Note</label>
                <textarea
                  placeholder="e.g. Wishing you the happiest graduation day my dear! So proud of you ♡"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  rows={2}
                  className="gift-card-textarea"
                />
              </div>

              {/* Action Buttons */}
              <div className="modal-actions-bar">
                <button
                  type="button"
                  className="primary-berry-btn full-width"
                  onClick={handleStartCheckout}
                >
                  <Sparkles size={16} />
                  <span>{isSi ? 'දැන්ම තෑග්ග ඇණවුම් කරන්න' : 'Order This Gift Now'}</span>
                </button>
              </div>

              <div className="modal-security-footer">
                <ShieldCheck size={14} />
                <span>Verified Artisan Partner & Islandwide Delivery Guarantee</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
