import React, { useState } from 'react';
import { X, User as UserIcon, Mail, Lock, Phone, MapPin, ShieldCheck, CheckCircle2, AlertCircle, Package, Clock, ExternalLink, ArrowRight } from 'lucide-react';
import { sanitizeInput, isValidEmail, rateLimiter, secureStorage } from '../utils/security';
import { User, Order } from '../types';

interface UserAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: User | null;
  orders: Order[];
  onSignIn: (user: User) => void;
  onSignOut: () => void;
  onOpenAdminDashboard?: () => void;
  lang: 'EN' | 'SI';
  initialTab?: 'signin' | 'register' | 'orders';
}

export const UserAuthModal: React.FC<UserAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  orders,
  onSignIn,
  onSignOut,
  onOpenAdminDashboard,
  lang,
  initialTab = 'signin',
}) => {
  const [tab, setTab] = useState<'signin' | 'register'>(initialTab === 'register' ? 'register' : 'signin');
  const [activeProfileTab, setActiveProfileTab] = useState<'profile' | 'orders'>(initialTab === 'orders' ? 'orders' : 'orders');
  
  // Form fields
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!isOpen) return null;

  const isSi = lang === 'SI';

  const userOrders = currentUser
    ? orders.filter(
        (o) =>
          o.customerEmail.toLowerCase() === currentUser.email.toLowerCase() ||
          (o.userId && o.userId === currentUser.id)
      )
    : [];



  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // Rate limiting check
    if (!rateLimiter.isAllowed('user_auth', 6, 30000)) {
      setError(isSi ? 'උත්සාහයන් වැඩියි. කරුණාකර තත්පර 30කින් පසු නැවත උත්සාහ කරන්න.' : 'Too many attempts. Please wait 30 seconds.');
      return;
    }

    const cleanEmail = sanitizeInput(email.trim().toLowerCase());
    if (!isValidEmail(cleanEmail)) {
      setError(isSi ? 'වලංගු ඊමේල් ලිපිනයක් ඇතුළත් කරන්න.' : 'Please provide a valid email address.');
      return;
    }

    if (password.length < 6) {
      setError(isSi ? 'මුරපදයට අවම වශයෙන් අකුරු 6ක් තිබිය යුතුය.' : 'Password must be at least 6 characters.');
      return;
    }

    // Retrieve registered users from secure storage
    const registeredUsers = secureStorage.getItem<Record<string, User & { passwordHash: string }>>(
      'registered_users',
      {
        'admin@giftora.lk': {
          id: 'USR-ADMIN-1',
          name: 'Giftora Administrator',
          email: 'admin@giftora.lk',
          passwordHash: 'admin123',
          phone: '+94 11 234 5678',
          address: 'No 45, Flower Road, Colombo 07',
          role: 'admin',
        },
      }
    );

    if (tab === 'register') {
      const cleanName = sanitizeInput(name.trim());
      if (!cleanName) {
        setError(isSi ? 'ඔබේ සම්පූර්ණ නම ඇතුළත් කරන්න.' : 'Please enter your full name.');
        return;
      }

      const cleanPhone = sanitizeInput(phone.trim());
      if (!cleanPhone) {
        setError(isSi ? 'දුරකථන අංකය ඇතුළත් කරන්න.' : 'Please enter your contact phone number.');
        return;
      }

      const cleanAddress = sanitizeInput(address.trim()) || 'Colombo, Sri Lanka';

      if (registeredUsers[cleanEmail]) {
        setError(isSi ? 'මෙම ඊමේල් ලිපිනයෙන් දැනටමත් ගිණුමක් ඇත. කරුණාකර Sign In වන්න.' : 'An account with this email already exists. Please Sign In.');
        setTab('signin');
        return;
      }

      // Create new user profile
      const newUser: User = {
        id: `USR-${Date.now().toString().slice(-5)}`,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        address: cleanAddress,
        role: 'customer',
      };

      registeredUsers[cleanEmail] = {
        ...newUser,
        passwordHash: password,
      };

      secureStorage.setItem('registered_users', registeredUsers);
      onSignIn(newUser);
      setSuccess(isSi ? 'ගිණුම සාර්ථකව සාදන ලදී! ඔබව Sign In විය.' : 'Account created successfully! Welcome to Giftora.');
      setTimeout(() => {
        onClose();
        setError(null);
        setSuccess(null);
      }, 1200);
    } else {
      // Sign In Flow
      const existingUser = registeredUsers[cleanEmail];
      if (!existingUser) {
        // Auto-create demo customer if not registered yet
        const cleanName = cleanEmail.split('@')[0];
        const newUser: User = {
          id: `USR-${Date.now().toString().slice(-5)}`,
          name: cleanName.charAt(0).toUpperCase() + cleanName.slice(1),
          email: cleanEmail,
          phone: '+94 77 123 4567',
          address: 'Colombo, Western Province',
          role: cleanEmail === 'admin@giftora.lk' ? 'admin' : 'customer',
        };
        registeredUsers[cleanEmail] = {
          ...newUser,
          passwordHash: password,
        };
        secureStorage.setItem('registered_users', registeredUsers);
        onSignIn(newUser);
        setSuccess(isSi ? 'සාර්ථකව Sign In විය!' : 'Signed in successfully!');
        setTimeout(() => {
          onClose();
          if (newUser.role === 'admin' && onOpenAdminDashboard) {
            onOpenAdminDashboard();
          }
        }, 1000);
        return;
      }

      if (existingUser.passwordHash !== password) {
        setError(isSi ? 'මුරපදය වැරදියි. කරුණාකර නැවත උත්සාහ කරන්න.' : 'Incorrect password. Please try again.');
        return;
      }

      onSignIn({
        id: existingUser.id,
        name: existingUser.name,
        email: existingUser.email,
        phone: existingUser.phone,
        address: existingUser.address,
        role: existingUser.role,
      });

      setSuccess(isSi ? 'සාර්ථකව Sign In විය!' : 'Signed in successfully!');
      setTimeout(() => {
        onClose();
        if (existingUser.role === 'admin' && onOpenAdminDashboard) {
          onOpenAdminDashboard();
        }
      }, 1000);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="user-auth-modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
          <X size={18} />
        </button>

        {currentUser ? (
          /* Logged In Customer Profile & My Orders */
          <div className="signed-in-profile-view">
            <div className="profile-header-banner">
              <div className="profile-avatar-wrap">
                <span className="profile-avatar-initial">{currentUser.name.charAt(0).toUpperCase()}</span>
              </div>
              <div className="profile-info-block">
                <h3>{currentUser.name}</h3>
                <p className="profile-email-label">{currentUser.email}</p>
                <div className="profile-role-pill">
                  <ShieldCheck size={13} />
                  <span>{currentUser.role === 'admin' ? 'Giftora Administrator' : 'Verified Member'}</span>
                </div>
              </div>
            </div>

            {/* Profile Navigation Tabs */}
            <div className="profile-nav-tabs">
              <button
                type="button"
                className={`profile-tab-btn ${activeProfileTab === 'orders' ? 'active' : ''}`}
                onClick={() => setActiveProfileTab('orders')}
              >
                <Package size={15} />
                <span>{isSi ? 'මගේ ඇණවුම්' : 'My Orders'} ({userOrders.length})</span>
              </button>
              <button
                type="button"
                className={`profile-tab-btn ${activeProfileTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveProfileTab('profile')}
              >
                <UserIcon size={15} />
                <span>{isSi ? 'ගිණුම් විස්තර' : 'Account Details'}</span>
              </button>
            </div>

            {/* Profile Content */}
            {activeProfileTab === 'orders' ? (
              <div className="my-orders-container">
                {userOrders.length === 0 ? (
                  <div className="empty-orders-view">
                    <div className="empty-orders-icon">
                      <Package size={36} />
                    </div>
                    <h4>{isSi ? 'තවමත් ඇණවුම් කිසිවක් නැත' : 'No Orders Yet'}</h4>
                    <p>{isSi ? 'ඔබ තෑග්ගක් ඇණවුම් කළ පසු එහි ප්‍රගතිය සහ විස්තර මෙහි දිස්වේ.' : 'When you order a gift, live delivery updates will appear here.'}</p>
                    <button
                      type="button"
                      className="primary-berry-btn mt-3"
                      onClick={onClose}
                    >
                      {isSi ? 'තෑගි තෝරන්න' : 'Explore Gifts'}
                    </button>
                  </div>
                ) : (
                  <div className="orders-history-list">
                    {userOrders.map((order) => (
                      <div key={order.id} className="customer-order-card">
                        <div className="order-card-top">
                          <div className="order-id-group">
                            <span className="order-id-tag">#{order.id}</span>
                            <span className="order-time-text">
                              <Clock size={12} /> {order.createdAt}
                            </span>
                          </div>
                          <span className={`order-status-pill status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="order-card-body">
                          <img src={order.productImage} alt={order.productName} className="order-item-thumb" />
                          <div className="order-item-details">
                            <h5 className="order-item-title">{order.productName}</h5>
                            <span className="order-shop-tag">From {order.shopName}</span>
                            <div className="order-meta-row">
                              <span className="order-price-bold">
                                {order.currency === 'LKR' ? `Rs. ${order.price.toLocaleString()}` : `$${order.price}`}
                              </span>
                              <span className="order-ribbon-tag">Ribbon: {order.ribbonColor}</span>
                            </div>
                            {order.giftNote && (
                              <p className="order-note-preview">
                                <strong>Card Note:</strong> "{order.giftNote}"
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="account-details-panel">
                <div className="account-field-item">
                  <label><UserIcon size={14} /> Full Name</label>
                  <span>{currentUser.name}</span>
                </div>
                <div className="account-field-item">
                  <label><Mail size={14} /> Email Address</label>
                  <span>{currentUser.email}</span>
                </div>
                <div className="account-field-item">
                  <label><Phone size={14} /> Contact Phone</label>
                  <span>{currentUser.phone || '+94 77 000 0000'}</span>
                </div>
                <div className="account-field-item">
                  <label><MapPin size={14} /> Default Delivery Address</label>
                  <span>{currentUser.address || 'Western Province, Sri Lanka'}</span>
                </div>
              </div>
            )}

            {/* Profile Footer Actions */}
            <div className="profile-footer-actions">
              <button
                type="button"
                className="secondary-outline-btn"
                onClick={onSignOut}
              >
                {isSi ? 'Sign Out වන්න' : 'Sign Out'}
              </button>

              {currentUser.role === 'admin' ? (
                <button
                  type="button"
                  className="primary-berry-btn admin-launch-btn"
                  onClick={() => {
                    if (onOpenAdminDashboard) onOpenAdminDashboard();
                    onClose();
                  }}
                >
                  <ExternalLink size={15} />
                  <span>Open Admin Console</span>
                </button>
              ) : (
                <button
                  type="button"
                  className="primary-berry-btn"
                  onClick={onClose}
                >
                  {isSi ? 'මිලදී ගැනීම් දිගටම' : 'Continue Shopping'}
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Sign In & Register Form */
          <div className="auth-form-wrapper">
            <div className="auth-modal-header">
              <div className="auth-brand-icon">
                <ShieldCheck size={28} />
              </div>
              <h3>{tab === 'register' ? (isSi ? 'Giftora ගිණුමක් සාදන්න' : 'Create Your Giftora Account') : (isSi ? 'ගිණුමට පිවිසෙන්න' : 'Sign In to Giftora')}</h3>
              <p>
                {tab === 'register'
                  ? (isSi ? 'තෑගි ඇණවුම් කිරීමට සහ තෑගි යැවීම් නිරීක්ෂණය කිරීමට ලියාපදිංචි වන්න.' : 'Register to place orders, track deliveries, and save your wishlists.')
                  : (isSi ? 'ඔබගේ ඇණවුම් පරීක්ෂා කිරීමට සහ නව තෑගි යැවීමට පිවිසෙන්න.' : 'Access your gift orders, anniversary reminders, and saved wishlist.')}
              </p>
            </div>

            {/* Switch Tabs */}
            <div className="auth-toggle-tabs">
              <button
                type="button"
                className={`auth-tab-choice ${tab === 'signin' ? 'active' : ''}`}
                onClick={() => { setTab('signin'); setError(null); }}
              >
                {isSi ? 'Sign In' : 'Sign In'}
              </button>
              <button
                type="button"
                className={`auth-tab-choice ${tab === 'register' ? 'active' : ''}`}
                onClick={() => { setTab('register'); setError(null); }}
              >
                {isSi ? 'නව ගිණුමක් (Register)' : 'Create Account'}
              </button>
            </div>

            {error && (
              <div className="auth-alert-message auth-error">
                <AlertCircle size={16} />
                <span>{error}</span>
              </div>
            )}

            {success && (
              <div className="auth-alert-message auth-success">
                <CheckCircle2 size={16} />
                <span>{success}</span>
              </div>
            )}

            <form onSubmit={handleAuthSubmit} className="auth-inputs-form">
              {tab === 'register' && (
                <>
                  <div className="auth-field-wrap">
                    <label>{isSi ? 'සම්පූර්ණ නම' : 'Full Name'}</label>
                    <div className="auth-input-box">
                      <UserIcon size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="e.g. Kasun Fernando"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-wrap">
                    <label>{isSi ? 'දුරකථන අංකය' : 'Phone Number'}</label>
                    <div className="auth-input-box">
                      <Phone size={16} className="auth-input-icon" />
                      <input
                        type="tel"
                        placeholder="e.g. +94 77 123 4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="auth-field-wrap">
                    <label>{isSi ? 'තෑගි බෙදාහැරීමේ ලිපිනය' : 'Delivery Address (City / Province)'}</label>
                    <div className="auth-input-box">
                      <MapPin size={16} className="auth-input-icon" />
                      <input
                        type="text"
                        placeholder="e.g. No. 12, Havelock Road, Colombo 05"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </>
              )}

              <div className="auth-field-wrap">
                <label>{isSi ? 'ඊමේල් ලිපිනය' : 'Email Address'}</label>
                <div className="auth-input-box">
                  <Mail size={16} className="auth-input-icon" />
                  <input
                    type="email"
                    placeholder="e.g. kasun@gmail.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="auth-field-wrap">
                <label>{isSi ? 'මුරපදය (Password)' : 'Password'}</label>
                <div className="auth-input-box">
                  <Lock size={16} className="auth-input-icon" />
                  <input
                    type="password"
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button type="submit" className="primary-berry-btn auth-submit-btn">
                <span>{tab === 'register' ? (isSi ? 'ගිණුම සාදන්න (Register)' : 'Complete Registration') : (isSi ? 'Sign In වන්න' : 'Sign In Securely')}</span>
                <ArrowRight size={16} />
              </button>
            </form>

            <div className="auth-bottom-helper">
              {tab === 'signin' ? (
                <div className="helper-row">
                  <span>{isSi ? 'තවමත් ගිණුමක් නැද්ද?' : "Don't have an account?"}</span>
                  <button type="button" className="text-link-btn" onClick={() => setTab('register')}>
                    {isSi ? 'ලියාපදිංචි වන්න' : 'Create an Account'}
                  </button>
                </div>
              ) : (
                <div className="helper-row">
                  <span>{isSi ? 'දැනටමත් ගිණුමක් තිබේද?' : 'Already have an account?'}</span>
                  <button type="button" className="text-link-btn" onClick={() => setTab('signin')}>
                    {isSi ? 'Sign In වන්න' : 'Sign In'}
                  </button>
                </div>
              )}


            </div>
          </div>
        )}
      </div>
    </div>
  );
};
