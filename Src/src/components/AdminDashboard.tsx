import React, { useState } from 'react';
import {
  Package,
  ShoppingBag,
  Store,
  TrendingUp,
  Plus,
  Trash2,
  Edit3,
  CheckCircle2,
  Clock,
  Truck,
  ExternalLink,
  Search,
  Filter,
  DollarSign,
  ArrowUpRight,
  ShieldCheck,
  X,
  Eye,
  RefreshCw,
  LogOut,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { Product, Order, PartnerShop } from '../types';
import { sanitizeInput } from '../utils/security';

interface AdminDashboardProps {
  products: Product[];
  onAddProduct: (product: Omit<Product, 'id'>) => void;
  onUpdateProduct: (product: Product) => void;
  onDeleteProduct: (id: number) => void;
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: Order['status']) => void;
  partnerShops: PartnerShop[];
  onAddPartnerShop: (shop: Omit<PartnerShop, 'id'>) => void;
  onSwitchToStore: () => void;
  onAdminLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  onAddProduct,
  onUpdateProduct,
  onDeleteProduct,
  orders,
  onUpdateOrderStatus,
  partnerShops,
  onAddPartnerShop,
  onSwitchToStore,
  onAdminLogout,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'shops'>('overview');
  const [productSearch, setProductSearch] = useState('');
  const [marketFilter, setMarketFilter] = useState<'All' | 'Local' | 'International'>('All');
  
  // Product Add/Edit Modal
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState('Flowers');
  const [formPrice, setFormPrice] = useState('6500');
  const [formCurrency, setFormCurrency] = useState<'LKR' | 'USD'>('LKR');
  const [formMarket, setFormMarket] = useState<'Local' | 'International'>('Local');
  const [formShopName, setFormShopName] = useState('Colombo Bloom Studio');
  const [formShopLocation, setFormShopLocation] = useState('Colombo 07');
  const [formImage, setFormImage] = useState('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800');
  const [formDescription, setFormDescription] = useState('Exquisite luxury hand-tied arrangement wrapped with satin ribbon.');
  const [formOccasions, setFormOccasions] = useState<string[]>(['Birthday', 'Anniversary']);
  const [formBadge, setFormBadge] = useState('New Arrival');

  // Order Details Modal
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);

  // Shop Add Modal
  const [isShopModalOpen, setIsShopModalOpen] = useState(false);
  const [shopName, setShopName] = useState('');
  const [shopLoc, setShopLoc] = useState('Colombo');
  const [shopSpec, setShopSpec] = useState('Artisanal Floral Design');
  const [shopContact, setShopContact] = useState('+94 11 234 5678');

  // Stats Calculations
  const totalLKRRevenue = orders
    .filter((o) => o.currency === 'LKR')
    .reduce((acc, o) => acc + o.price, 0);
  const totalUSDRevenue = orders
    .filter((o) => o.currency === 'USD')
    .reduce((acc, o) => acc + o.price, 0);

  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending').length;
  const localProductsCount = products.filter((p) => p.market === 'Local').length;
  const intlProductsCount = products.filter((p) => p.market === 'International').length;

  const handleOpenAddProduct = () => {
    setEditingProduct(null);
    setFormName('');
    setFormCategory('Flowers');
    setFormPrice('6500');
    setFormCurrency('LKR');
    setFormMarket('Local');
    setFormShopName('Colombo Bloom Studio');
    setFormShopLocation('Colombo 07');
    setFormImage('https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800');
    setFormDescription('Exquisite luxury gift crafted with passion and elegance.');
    setFormOccasions(['Birthday', 'Anniversary']);
    setFormBadge('New Arrival');
    setIsProductModalOpen(true);
  };

  const handleOpenEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setFormName(prod.name);
    setFormCategory(prod.category);
    setFormPrice(prod.price.toString());
    setFormCurrency(prod.currency);
    setFormMarket(prod.market);
    setFormShopName(prod.shopName);
    setFormShopLocation(prod.shopLocation);
    setFormImage(prod.image);
    setFormDescription(prod.description);
    setFormOccasions(prod.occasion);
    setFormBadge(prod.badge || '');
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice) return;

    const parsedPrice = parseFloat(formPrice) || 1000;
    const cleanName = sanitizeInput(formName.trim());
    const cleanDesc = sanitizeInput(formDescription.trim());

    if (editingProduct) {
      onUpdateProduct({
        ...editingProduct,
        name: cleanName,
        category: formCategory,
        price: parsedPrice,
        currency: formCurrency,
        market: formMarket,
        shopName: sanitizeInput(formShopName),
        shopLocation: sanitizeInput(formShopLocation),
        image: formImage.trim() || editingProduct.image,
        description: cleanDesc,
        occasion: formOccasions,
        badge: formBadge ? sanitizeInput(formBadge) : undefined,
      });
    } else {
      onAddProduct({
        name: cleanName,
        category: formCategory,
        price: parsedPrice,
        currency: formCurrency,
        rating: 5.0,
        reviewsCount: 1,
        market: formMarket,
        shopName: sanitizeInput(formShopName),
        shopLocation: sanitizeInput(formShopLocation),
        deliveryEstimate: formMarket === 'Local' ? '1-2 days delivery' : '5-7 business days',
        image: formImage.trim() || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800',
        description: cleanDesc,
        features: ['Premium gift box packaging', 'Handwritten note card', 'Inspected for quality'],
        occasion: formOccasions.length ? formOccasions : ['Birthday'],
        recipients: ['Friend', 'Family', 'Partner'],
        interests: [formCategory],
        badge: formBadge ? sanitizeInput(formBadge) : 'Featured',
        inStock: true,
      });
    }

    setIsProductModalOpen(false);
  };

  const handleSaveShop = (e: React.FormEvent) => {
    e.preventDefault();
    if (!shopName.trim()) return;
    onAddPartnerShop({
      name: sanitizeInput(shopName.trim()),
      location: sanitizeInput(shopLoc.trim()),
      specialty: sanitizeInput(shopSpec.trim()),
      rating: 4.9,
      contact: sanitizeInput(shopContact.trim()),
      status: 'Verified',
    });
    setShopName('');
    setIsShopModalOpen(false);
  };

  const toggleOccasionSelection = (occ: string) => {
    setFormOccasions((prev) =>
      prev.includes(occ) ? prev.filter((o) => o !== occ) : [...prev, occ]
    );
  };

  const filteredProducts = products.filter((p) => {
    if (marketFilter !== 'All' && p.market !== marketFilter) return false;
    if (productSearch.trim()) {
      const q = productSearch.toLowerCase();
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shopName.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const allOccasionTags = ['Birthday', 'Anniversary', 'Graduation', 'Wedding', "Valentine's Day", 'Party'];

  return (
    <div className="admin-portal-wrapper">
      {/* Top Admin Navigation Bar */}
      <header className="admin-topbar">
        <div className="admin-topbar-left">
          <div className="admin-brand-group">
            <img src="/assets/giftora-logo.png" alt="Giftora" className="admin-logo-img" />
            <div>
              <div className="admin-title-row">
                <span className="brand-text">giftora<span className="brand-dot">.</span></span>
                <span className="admin-badge-pill">SUPER ADMIN</span>
              </div>
              <p className="admin-subtext">Enterprise Merchant & Gifting Control Center</p>
            </div>
          </div>
        </div>

        <div className="admin-topbar-right">
          <button
            type="button"
            className="storefront-switch-btn"
            onClick={onSwitchToStore}
            title="View Live Store"
          >
            <ExternalLink size={15} />
            <span>View Live Storefront</span>
          </button>

          <button
            type="button"
            className="admin-logout-btn"
            onClick={onAdminLogout}
            title="Sign Out of Admin Console"
          >
            <LogOut size={16} />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="admin-main-container">
        {/* Sidebar Nav */}
        <aside className="admin-sidebar">
          <nav className="admin-nav-list">
            <button
              type="button"
              className={`admin-nav-btn ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              <TrendingUp size={18} />
              <span>Overview & Analytics</span>
            </button>
            <button
              type="button"
              className={`admin-nav-btn ${activeTab === 'products' ? 'active' : ''}`}
              onClick={() => setActiveTab('products')}
            >
              <Package size={18} />
              <span>Products & Gifts</span>
              <span className="nav-count-badge">{products.length}</span>
            </button>
            <button
              type="button"
              className={`admin-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
              onClick={() => setActiveTab('orders')}
            >
              <ShoppingBag size={18} />
              <span>Orders & Inquiries</span>
              {pendingOrdersCount > 0 && (
                <span className="nav-count-badge pending-badge">{pendingOrdersCount}</span>
              )}
            </button>
            <button
              type="button"
              className={`admin-nav-btn ${activeTab === 'shops' ? 'active' : ''}`}
              onClick={() => setActiveTab('shops')}
            >
              <Store size={18} />
              <span>Partner Shops (LK)</span>
              <span className="nav-count-badge">{partnerShops.length}</span>
            </button>
          </nav>

          <div className="admin-security-sidebar-card">
            <div className="card-shield-icon">
              <ShieldCheck size={20} />
            </div>
            <strong>Admin Security Guard</strong>
            <p>2FA Authenticated · Encrypted Session · Full CRUD Access Enabled</p>
          </div>
        </aside>

        {/* Tab Content Body */}
        <main className="admin-content-body">
          {/* ===================== TAB 1: OVERVIEW ===================== */}
          {activeTab === 'overview' && (
            <div className="admin-overview-view">
              <div className="overview-header-row">
                <div>
                  <h2>Executive Overview</h2>
                  <p>Real-time gifting performance, revenue, and active catalog inventory.</p>
                </div>
                <button
                  type="button"
                  className="primary-berry-btn"
                  onClick={handleOpenAddProduct}
                >
                  <Plus size={16} /> Add New Gift
                </button>
              </div>

              {/* Stat Cards */}
              <div className="admin-stats-grid">
                <div className="admin-stat-card">
                  <div className="stat-card-icon-wrap revenue-icon">
                    <DollarSign size={22} />
                  </div>
                  <div className="stat-card-data">
                    <span className="stat-card-label">Total Inquiries & Orders</span>
                    <strong className="stat-card-number">
                      Rs. {totalLKRRevenue.toLocaleString()}
                      {totalUSDRevenue > 0 && ` + $${totalUSDRevenue}`}
                    </strong>
                    <span className="stat-trend positive">
                      <ArrowUpRight size={13} /> +18.4% this month
                    </span>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="stat-card-icon-wrap orders-icon">
                    <ShoppingBag size={22} />
                  </div>
                  <div className="stat-card-data">
                    <span className="stat-card-label">Customer Orders</span>
                    <strong className="stat-card-number">{orders.length} Orders</strong>
                    <span className="stat-trend">
                      {pendingOrdersCount} require immediate dispatch
                    </span>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="stat-card-icon-wrap inventory-icon">
                    <Package size={22} />
                  </div>
                  <div className="stat-card-data">
                    <span className="stat-card-label">Active Gifts Catalog</span>
                    <strong className="stat-card-number">{products.length} Items</strong>
                    <span className="stat-trend neutral">
                      {localProductsCount} Sri Lankan · {intlProductsCount} Global
                    </span>
                  </div>
                </div>

                <div className="admin-stat-card">
                  <div className="stat-card-icon-wrap partner-icon">
                    <Store size={22} />
                  </div>
                  <div className="stat-card-data">
                    <span className="stat-card-label">Vetted LK Partners</span>
                    <strong className="stat-card-number">{partnerShops.length} Shops</strong>
                    <span className="stat-trend positive">
                      <CheckCircle2 size={13} /> 100% Quality Verified
                    </span>
                  </div>
                </div>
              </div>

              {/* Recent Orders Preview */}
              <div className="admin-table-container mt-4">
                <div className="table-header-row">
                  <h3>Recent Customer Orders & Personalization Inquiries</h3>
                  <button
                    type="button"
                    className="subtle-link-btn"
                    onClick={() => setActiveTab('orders')}
                  >
                    View All Orders →
                  </button>
                </div>

                {orders.length === 0 ? (
                  <div className="empty-table-state">
                    <p>No orders yet. Orders placed by customers in the store will appear here in real-time.</p>
                  </div>
                ) : (
                  <div className="table-responsive-wrap">
                    <table className="admin-data-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Product</th>
                          <th>Customer</th>
                          <th>Ribbon & Note</th>
                          <th>Amount</th>
                          <th>Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.slice(0, 5).map((order) => (
                          <tr key={order.id}>
                            <td className="bold-cell">{order.id}</td>
                            <td>
                              <div className="table-product-item">
                                <img src={order.productImage} alt="" />
                                <div>
                                  <strong>{order.productName}</strong>
                                  <small>{order.shopName}</small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div>
                                <strong>{order.customerName}</strong>
                                <small>{order.customerEmail}</small>
                              </div>
                            </td>
                            <td>
                              <span className="ribbon-tag">{order.ribbonColor}</span>
                              <p className="table-note-preview">
                                "{order.giftNote || 'No custom message'}"
                              </p>
                            </td>
                            <td className="price-cell">
                              {order.currency === 'LKR' ? `Rs. ${order.price.toLocaleString()}` : `$${order.price}`}
                            </td>
                            <td>
                              <span className={`status-pill status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                                {order.status}
                              </span>
                            </td>
                            <td>
                              <button
                                type="button"
                                className="action-view-btn"
                                onClick={() => setViewingOrder(order)}
                              >
                                View Details
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===================== TAB 2: PRODUCTS ===================== */}
          {activeTab === 'products' && (
            <div className="admin-products-view">
              <div className="overview-header-row">
                <div>
                  <h2>Gifts & Catalog Management</h2>
                  <p>Add new gifts, update pricing, stock status, and categorization.</p>
                </div>
                <button
                  type="button"
                  className="primary-berry-btn"
                  onClick={handleOpenAddProduct}
                >
                  <Plus size={16} /> Add New Gift
                </button>
              </div>

              {/* Filter & Search Bar */}
              <div className="admin-filter-bar">
                <div className="admin-search-input-wrap">
                  <Search size={16} />
                  <input
                    type="text"
                    placeholder="Search by name, category, or shop..."
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                  />
                  {productSearch && (
                    <button type="button" onClick={() => setProductSearch('')}>
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div className="admin-market-tabs">
                  {(['All', 'Local', 'International'] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      className={`market-btn ${marketFilter === m ? 'active' : ''}`}
                      onClick={() => setMarketFilter(m)}
                    >
                      {m === 'All' ? 'All Markets' : m === 'Local' ? '🇱🇰 Sri Lanka' : '🌍 International'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Products Table */}
              <div className="admin-table-container">
                <div className="table-responsive-wrap">
                  <table className="admin-data-table">
                    <thead>
                      <tr>
                        <th>Gift Details</th>
                        <th>Category</th>
                        <th>Origin</th>
                        <th>Price</th>
                        <th>Occasions</th>
                        <th>Rating</th>
                        <th className="text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((prod) => (
                        <tr key={prod.id}>
                          <td>
                            <div className="table-product-item">
                              <img src={prod.image} alt={prod.name} />
                              <div>
                                <strong>{prod.name}</strong>
                                <small>{prod.shopName} · {prod.shopLocation}</small>
                                {prod.badge && (
                                  <span className="badge-mini">{prod.badge}</span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="category-pill">{prod.category}</span>
                          </td>
                          <td>
                            <span className={`origin-badge ${prod.market === 'Local' ? 'origin-lk' : 'origin-intl'}`}>
                              {prod.market === 'Local' ? '🇱🇰 Sri Lanka' : '🌍 Global'}
                            </span>
                          </td>
                          <td className="price-cell">
                            {prod.currency === 'LKR' ? `Rs. ${prod.price.toLocaleString()}` : `$${prod.price}`}
                          </td>
                          <td>
                            <div className="occasions-pills-wrap">
                              {prod.occasion.slice(0, 2).map((occ) => (
                                <span key={occ} className="occ-tag">{occ}</span>
                              ))}
                              {prod.occasion.length > 2 && (
                                <span className="occ-tag">+{prod.occasion.length - 2}</span>
                              )}
                            </div>
                          </td>
                          <td>
                            <span className="rating-pill">★ {prod.rating.toFixed(1)}</span>
                          </td>
                          <td className="text-right">
                            <div className="table-row-actions">
                              <button
                                type="button"
                                className="icon-edit-btn"
                                onClick={() => handleOpenEditProduct(prod)}
                                title="Edit Product"
                              >
                                <Edit3 size={15} />
                              </button>
                              <button
                                type="button"
                                className="icon-delete-btn"
                                onClick={() => {
                                  if (confirm(`Are you sure you want to delete "${prod.name}"?`)) {
                                    onDeleteProduct(prod.id);
                                  }
                                }}
                                title="Delete Product"
                              >
                                <Trash2 size={15} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ===================== TAB 3: ORDERS ===================== */}
          {activeTab === 'orders' && (
            <div className="admin-orders-view">
              <div className="overview-header-row">
                <div>
                  <h2>Orders & Delivery Dispatch</h2>
                  <p>Review customer gift notes, satin ribbon selections, and update fulfillment status.</p>
                </div>
                <div className="orders-summary-pill">
                  <span>Total Orders: <strong>{orders.length}</strong></span>
                </div>
              </div>

              <div className="admin-table-container">
                {orders.length === 0 ? (
                  <div className="empty-table-state">
                    <ShoppingBag size={48} className="empty-icon" />
                    <h4>No orders logged yet</h4>
                    <p>When users customize and order gifts through the storefront, orders will display here.</p>
                  </div>
                ) : (
                  <div className="table-responsive-wrap">
                    <table className="admin-data-table">
                      <thead>
                        <tr>
                          <th>Order ID</th>
                          <th>Placed At</th>
                          <th>Product & Merchant</th>
                          <th>Customer</th>
                          <th>Ribbon & Note</th>
                          <th>Total</th>
                          <th>Fulfillment Status</th>
                          <th>Change Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order.id}>
                            <td className="bold-cell">{order.id}</td>
                            <td>{order.createdAt}</td>
                            <td>
                              <div className="table-product-item">
                                <img src={order.productImage} alt="" />
                                <div>
                                  <strong>{order.productName}</strong>
                                  <small>{order.shopName}</small>
                                </div>
                              </div>
                            </td>
                            <td>
                              <strong>{order.customerName}</strong>
                              <small>{order.customerEmail}</small>
                            </td>
                            <td>
                              <span className="ribbon-tag">{order.ribbonColor}</span>
                              <p className="table-note-preview">"{order.giftNote || 'No special note'}"</p>
                            </td>
                            <td className="price-cell">
                              {order.currency === 'LKR' ? `Rs. ${order.price.toLocaleString()}` : `$${order.price}`}
                            </td>
                            <td>
                              <span className={`status-pill status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
                                {order.status}
                              </span>
                            </td>
                            <td>
                              <select
                                value={order.status}
                                onChange={(e) => onUpdateOrderStatus(order.id, e.target.value as Order['status'])}
                                className="status-select-dropdown"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Preparing">Preparing</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ===================== TAB 4: PARTNER SHOPS ===================== */}
          {activeTab === 'shops' && (
            <div className="admin-shops-view">
              <div className="overview-header-row">
                <div>
                  <h2>Sri Lankan Partner Shops & Artisans</h2>
                  <p>Manage verified florists, confectioners, and craft studios across the island.</p>
                </div>
                <button
                  type="button"
                  className="primary-berry-btn"
                  onClick={() => setIsShopModalOpen(true)}
                >
                  <Plus size={16} /> Register Partner Shop
                </button>
              </div>

              <div className="admin-shops-grid">
                {partnerShops.map((shop) => (
                  <div key={shop.id} className="admin-shop-card">
                    <div className="admin-shop-card-head">
                      <div className="shop-icon-box">
                        <Store size={20} />
                      </div>
                      <span className="verified-badge">
                        <CheckCircle2 size={13} /> {shop.status}
                      </span>
                    </div>

                    <h3>{shop.name}</h3>
                    <p className="shop-location-text">
                      <MapPin size={13} /> {shop.location}
                    </p>
                    <p className="shop-specialty-text">{shop.specialty}</p>

                    <div className="shop-card-footer">
                      <span>Contact: <strong>{shop.contact}</strong></span>
                      <span className="rating-pill">★ {shop.rating}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ===================== MODAL: ADD / EDIT PRODUCT ===================== */}
      {isProductModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsProductModalOpen(false)}>
          <div className="admin-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>{editingProduct ? 'Edit Gift Item' : 'Add New Gift to Catalog'}</h3>
              <button
                type="button"
                className="close-btn"
                onClick={() => setIsProductModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="admin-modal-form">
              <div className="form-grid-2col">
                <div className="input-group">
                  <label>Gift Title *</label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Royal Blush Lily & Rose Bouquet"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Category *</label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                  >
                    <option value="Flowers">Flowers</option>
                    <option value="Cakes & Treats">Cakes & Treats</option>
                    <option value="Personalised">Personalised</option>
                    <option value="Luxury Keepsakes">Luxury Keepsakes</option>
                    <option value="Accessories">Accessories</option>
                    <option value="Technology">Technology</option>
                    <option value="Home & Living">Home & Living</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-3col">
                <div className="input-group">
                  <label>Price *</label>
                  <input
                    type="number"
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    min="1"
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Currency</label>
                  <select
                    value={formCurrency}
                    onChange={(e) => setFormCurrency(e.target.value as 'LKR' | 'USD')}
                  >
                    <option value="LKR">LKR (Rs.)</option>
                    <option value="USD">USD ($)</option>
                  </select>
                </div>

                <div className="input-group">
                  <label>Market / Origin</label>
                  <select
                    value={formMarket}
                    onChange={(e) => setFormMarket(e.target.value as 'Local' | 'International')}
                  >
                    <option value="Local">🇱🇰 Sri Lanka (Local)</option>
                    <option value="International">🌍 International</option>
                  </select>
                </div>
              </div>

              <div className="form-grid-2col">
                <div className="input-group">
                  <label>Shop / Artisan Name</label>
                  <input
                    type="text"
                    value={formShopName}
                    onChange={(e) => setFormShopName(e.target.value)}
                    placeholder="e.g. Colombo Bloom Studio"
                  />
                </div>

                <div className="input-group">
                  <label>Shop Location</label>
                  <input
                    type="text"
                    value={formShopLocation}
                    onChange={(e) => setFormShopLocation(e.target.value)}
                    placeholder="e.g. Colombo 07"
                  />
                </div>
              </div>

              <div className="input-group">
                <label>Image URL</label>
                <input
                  type="url"
                  value={formImage}
                  onChange={(e) => setFormImage(e.target.value)}
                  placeholder="https://..."
                />
              </div>

              <div className="input-group">
                <label>Occasions (Select all that apply)</label>
                <div className="occasions-select-chips">
                  {allOccasionTags.map((occ) => (
                    <button
                      key={occ}
                      type="button"
                      className={`occasion-chip-btn ${formOccasions.includes(occ) ? 'selected' : ''}`}
                      onClick={() => toggleOccasionSelection(occ)}
                    >
                      {occ}
                    </button>
                  ))}
                </div>
              </div>

              <div className="input-group">
                <label>Badge (Optional)</label>
                <input
                  type="text"
                  value={formBadge}
                  onChange={(e) => setFormBadge(e.target.value)}
                  placeholder="e.g. Bestseller, Handcrafted, Featured"
                />
              </div>

              <div className="input-group">
                <label>Detailed Description</label>
                <textarea
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={3}
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="secondary-outline-btn"
                  onClick={() => setIsProductModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-berry-btn">
                  <span>{editingProduct ? 'Save Changes' : 'Publish Gift Item'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL: REGISTER SHOP ===================== */}
      {isShopModalOpen && (
        <div className="modal-backdrop" onClick={() => setIsShopModalOpen(false)}>
          <div className="admin-modal-box modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Register Sri Lankan Partner Shop</h3>
              <button
                type="button"
                className="close-btn"
                onClick={() => setIsShopModalOpen(false)}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSaveShop} className="admin-modal-form">
              <div className="input-group">
                <label>Shop / Studio Name *</label>
                <input
                  type="text"
                  value={shopName}
                  onChange={(e) => setShopName(e.target.value)}
                  placeholder="e.g. Nuwara Eliya Floral Artisans"
                  required
                />
              </div>

              <div className="input-group">
                <label>Location (City / District) *</label>
                <input
                  type="text"
                  value={shopLoc}
                  onChange={(e) => setShopLoc(e.target.value)}
                  placeholder="e.g. Nuwara Eliya / Kandy"
                  required
                />
              </div>

              <div className="input-group">
                <label>Specialty *</label>
                <input
                  type="text"
                  value={shopSpec}
                  onChange={(e) => setShopSpec(e.target.value)}
                  placeholder="e.g. High-grown fresh flowers & botanical hampers"
                  required
                />
              </div>

              <div className="input-group">
                <label>Direct Contact Phone</label>
                <input
                  type="text"
                  value={shopContact}
                  onChange={(e) => setShopContact(e.target.value)}
                  placeholder="+94 77 123 4567"
                />
              </div>

              <div className="admin-modal-actions">
                <button
                  type="button"
                  className="secondary-outline-btn"
                  onClick={() => setIsShopModalOpen(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="primary-berry-btn">
                  <span>Verify & Add Shop</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================== MODAL: ORDER DETAILS ===================== */}
      {viewingOrder && (
        <div className="modal-backdrop" onClick={() => setViewingOrder(null)}>
          <div className="admin-modal-box modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="admin-modal-header">
              <h3>Order #{viewingOrder.id}</h3>
              <button
                type="button"
                className="close-btn"
                onClick={() => setViewingOrder(null)}
              >
                <X size={18} />
              </button>
            </div>

            <div className="order-details-body">
              <div className="order-product-card-preview">
                <img src={viewingOrder.productImage} alt="" />
                <div>
                  <h4>{viewingOrder.productName}</h4>
                  <p>{viewingOrder.shopName}</p>
                  <strong>
                    {viewingOrder.currency === 'LKR'
                      ? `Rs. ${viewingOrder.price.toLocaleString()}`
                      : `$${viewingOrder.price}`}
                  </strong>
                </div>
              </div>

              <div className="order-info-list">
                <div className="order-info-item">
                  <span>Customer Name:</span>
                  <strong>{viewingOrder.customerName}</strong>
                </div>
                <div className="order-info-item">
                  <span>Customer Email:</span>
                  <strong>{viewingOrder.customerEmail}</strong>
                </div>
                <div className="order-info-item">
                  <span>Selected Satin Ribbon:</span>
                  <strong className="ribbon-tag">{viewingOrder.ribbonColor}</strong>
                </div>
                <div className="order-info-item">
                  <span>Order Timestamp:</span>
                  <span>{viewingOrder.createdAt}</span>
                </div>
              </div>

              <div className="gift-note-quote-box">
                <label>Handwritten Card Message:</label>
                <p>"{viewingOrder.giftNote || 'No special note provided.'}"</p>
              </div>

              <div className="order-status-update-row">
                <label>Update Status:</label>
                <select
                  value={viewingOrder.status}
                  onChange={(e) => {
                    const newStatus = e.target.value as Order['status'];
                    onUpdateOrderStatus(viewingOrder.id, newStatus);
                    setViewingOrder({ ...viewingOrder, status: newStatus });
                  }}
                  className="status-select-dropdown"
                >
                  <option value="Pending">Pending</option>
                  <option value="Preparing">Preparing</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
