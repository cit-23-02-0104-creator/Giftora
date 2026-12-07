import { useState, useMemo, useEffect } from 'react';
import { Product, FilterState, Order, PartnerShop, User } from './types';
import { productsData } from './data/products';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureBar } from './components/FeatureBar';
import { OccasionGrid } from './components/OccasionGrid';
import { AIAssistantBanner } from './components/AIAssistantBanner';
import { ProductCard } from './components/ProductCard';
import { ProductDetailsModal } from './components/ProductDetailsModal';
import { AIAssistantModal } from './components/AIAssistantModal';
import { GiftFinderModal, FinderAnswers } from './components/GiftFinderModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { UserAuthModal } from './components/UserAuthModal';
import { FloatingAIAssistant } from './components/FloatingAIAssistant';
import { LocalShopsSection } from './components/LocalShopsSection';
import { Footer } from './components/Footer';
import { AdminDashboard } from './components/AdminDashboard';
import { SlidersHorizontal, Sparkles, RefreshCw, ShieldCheck, ArrowRight } from 'lucide-react';
import { secureStorage } from './utils/security';

const initialOrders: Order[] = [
  {
    id: 'ORD-8921',
    productId: 1,
    productName: 'Blush Floral & Lily Arrangement',
    productImage: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=800',
    shopName: 'Colombo Bloom Studio',
    price: 6500,
    currency: 'LKR',
    ribbonColor: 'Blush Pink',
    giftNote: 'Happy Birthday darling! Wishing you endless smiles ♡',
    customerName: 'Dilshan Silva',
    customerEmail: 'dilshan@example.com',
    createdAt: 'Today, 08:30 AM',
    status: 'Preparing',
  },
  {
    id: 'ORD-8919',
    productId: 4,
    productName: 'Royal Ceylon Silver Tip Tea & Brass Chest',
    productImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800',
    shopName: 'Heritage Tea Vault',
    price: 8900,
    currency: 'LKR',
    ribbonColor: 'Champagne Gold',
    giftNote: 'With warm regards on your milestone anniversary.',
    customerName: 'Menaka Perera',
    customerEmail: 'menaka@example.com',
    createdAt: 'Yesterday, 04:15 PM',
    status: 'Out for Delivery',
  },
];

const initialPartnerShops: PartnerShop[] = [
  {
    id: '1',
    name: 'Colombo Bloom Studio',
    location: 'Colombo 07',
    specialty: 'Handcrafted floral bouquets & baby breath',
    rating: 4.9,
    contact: '+94 11 269 1122',
    status: 'Verified',
  },
  {
    id: '2',
    name: 'Gourmet Patisserie LK',
    location: 'Mount Lavinia',
    specialty: 'Berry celebration cakes & artisanal macarons',
    rating: 4.8,
    contact: '+94 11 712 3456',
    status: 'Verified',
  },
  {
    id: '3',
    name: 'Ceylon Crafts & Laser Studio',
    location: 'Kandy',
    specialty: 'Custom engraved mahogany frames & brass keepsakes',
    rating: 4.9,
    contact: '+94 81 223 4567',
    status: 'Verified',
  },
  {
    id: '4',
    name: 'Aroma Ceylon Botanical',
    location: 'Galle Fort',
    specialty: 'Pure essential oil soy wax candles & spa hampers',
    rating: 4.9,
    contact: '+94 91 224 8899',
    status: 'Verified',
  },
];

export function App() {
  const [lang, setLang] = useState<'EN' | 'SI'>('EN');
  const [viewMode, setViewMode] = useState<'store' | 'admin'>('store');

  // Listen to URL hash changes (e.g. http://localhost:5173/#admin)
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash.toLowerCase() === '#admin') {
        setViewMode('admin');
      } else if (window.location.hash.toLowerCase() === '#home' || !window.location.hash) {
        setViewMode('store');
      }
    };
    checkHash();
    window.addEventListener('hashchange', checkHash);
    return () => window.removeEventListener('hashchange', checkHash);
  }, []);

  const navigateToAdmin = () => {
    window.location.hash = 'admin';
    setViewMode('admin');
  };

  const navigateToStore = () => {
    window.location.hash = 'home';
    setViewMode('store');
  };

  // Authenticated user state
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    return secureStorage.getItem<User | null>('current_user', null);
  });

  const handleSignIn = (user: User) => {
    setCurrentUser(user);
    secureStorage.setItem('current_user', user);
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    secureStorage.removeItem('current_user');
    setViewMode('store');
  };

  // Products State — always load latest product data
  const [products, setProducts] = useState<Product[]>(() => {
    // Always use the latest built-in product catalog
    secureStorage.setItem('giftora_products', productsData);
    return productsData;
  });

  useEffect(() => {
    secureStorage.setItem('giftora_products', products);
  }, [products]);

  // Orders State with safe persistence
  const [orders, setOrders] = useState<Order[]>(() => {
    return secureStorage.getItem('giftora_orders', initialOrders);
  });

  useEffect(() => {
    secureStorage.setItem('giftora_orders', orders);
  }, [orders]);

  // Partner Shops State
  const [partnerShops, setPartnerShops] = useState<PartnerShop[]>(() => {
    return secureStorage.getItem('giftora_partner_shops', initialPartnerShops);
  });

  useEffect(() => {
    secureStorage.setItem('giftora_partner_shops', partnerShops);
  }, [partnerShops]);

  // Admin Product Actions
  const handleAddProduct = (newProd: Omit<Product, 'id'>) => {
    const nextId = products.length ? Math.max(...products.map((p) => p.id)) + 1 : 1;
    const fullProd: Product = { ...newProd, id: nextId };
    setProducts((prev) => [fullProd, ...prev]);
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleDeleteProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  // Order Actions
  const handleUpdateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleCreateCustomerOrder = (
    product: Product,
    orderData: {
      ribbonColor: string;
      giftNote: string;
      customerName: string;
      customerEmail: string;
      customerPhone: string;
      deliveryAddress: string;
    }
  ) => {
    // If user is not yet logged in, auto-register them so they can view My Orders
    if (!currentUser) {
      const newUser: User = {
        id: `USR-${Date.now().toString().slice(-5)}`,
        name: orderData.customerName,
        email: orderData.customerEmail,
        phone: orderData.customerPhone,
        address: orderData.deliveryAddress,
        role: 'customer',
      };
      setCurrentUser(newUser);
      secureStorage.setItem('current_user', newUser);
    }

    const newOrder: Order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: product.id,
      productName: product.name,
      productImage: product.image,
      shopName: product.shopName,
      price: product.price,
      currency: product.currency,
      ribbonColor: orderData.ribbonColor,
      giftNote: orderData.giftNote,
      customerName: orderData.customerName,
      customerEmail: orderData.customerEmail,
      customerPhone: orderData.customerPhone,
      deliveryAddress: orderData.deliveryAddress,
      userId: currentUser?.id,
      createdAt: 'Just now',
      status: 'Pending',
    };

    setOrders((prev) => [newOrder, ...prev]);
  };

  const handleAddPartnerShop = (newShop: Omit<PartnerShop, 'id'>) => {
    const shop: PartnerShop = {
      ...newShop,
      id: Date.now().toString(),
    };
    setPartnerShops((prev) => [...prev, shop]);
  };

  // Filter states
  const [filters, setFilters] = useState<FilterState>({
    market: 'All',
    occasion: 'All',
    category: 'All',
    recipient: 'All',
    query: '',
    priceRange: 'All',
    sortBy: 'popular',
  });

  // Modals state
  const [isFinderOpen, setIsFinderOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Wishlist persisted safely
  const [savedIds, setSavedIds] = useState<number[]>(() => {
    return secureStorage.getItem('wishlist_ids', [1]);
  });

  useEffect(() => {
    secureStorage.setItem('wishlist_ids', savedIds);
  }, [savedIds]);

  const toggleWishlist = (id: number) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleFinderAnswers = (answers: FinderAnswers) => {
    setFilters((prev) => ({
      ...prev,
      occasion: answers.occasion,
      category: answers.interest,
    }));
    setTimeout(() => {
      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Filtered products calculation
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // Market filter
      if (filters.market !== 'All' && item.market !== filters.market) {
        return false;
      }

      // Occasion filter
      if (filters.occasion !== 'All') {
        const matchesOccasion = item.occasion.some(
          (occ) => occ.toLowerCase() === filters.occasion.toLowerCase()
        );
        if (!matchesOccasion) return false;
      }

      // Category filter
      if (filters.category !== 'All' && filters.category !== 'All Categories') {
        if (!item.category.toLowerCase().includes(filters.category.toLowerCase())) {
          return false;
        }
      }

      // Recipient / Gender filter (e.g. Him / Her)
      if (filters.recipient && filters.recipient !== 'All' && filters.recipient !== 'Everyone') {
        const matchesRecipient = item.recipients.some((r) => {
          if (filters.recipient === 'Him') {
            return ['Him', 'Boys', 'Boyfriend', 'Brother', 'Father', 'Son', 'Everyone'].some(
              (m) => m.toLowerCase() === r.toLowerCase()
            );
          }
          if (filters.recipient === 'Her') {
            return ['Her', 'Girls', 'Girlfriend', 'Sister', 'Mother', 'Daughter', 'Everyone'].some(
              (m) => m.toLowerCase() === r.toLowerCase()
            );
          }
          return r.toLowerCase() === filters.recipient?.toLowerCase();
        });
        if (!matchesRecipient) return false;
      }

      // Search query
      if (filters.query.trim()) {
        const q = filters.query.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesCat = item.category.toLowerCase().includes(q);
        const matchesShop = item.shopName.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        if (!matchesName && !matchesCat && !matchesShop && !matchesDesc) {
          return false;
        }
      }

      return true;
    });
  }, [products, filters]);

  const savedProductsList = useMemo(() => {
    return products.filter((p) => savedIds.includes(p.id));
  }, [products, savedIds]);

  const occasionTabs = ['All', 'Birthday', 'Anniversary', 'Graduation', 'Wedding', "Valentine's Day", 'Party'];

  // If Admin View is active, render the dedicated Admin Console
  if (viewMode === 'admin') {
    return (
      <AdminDashboard
        products={products}
        onAddProduct={handleAddProduct}
        onUpdateProduct={handleUpdateProduct}
        onDeleteProduct={handleDeleteProduct}
        orders={orders}
        onUpdateOrderStatus={handleUpdateOrderStatus}
        partnerShops={partnerShops}
        onAddPartnerShop={handleAddPartnerShop}
        onSwitchToStore={navigateToStore}
        onAdminLogout={() => {
          handleSignOut();
          navigateToStore();
        }}
      />
    );
  }

  return (
    <div className="giftora-app-root">


      {/* Navigation */}
      <Navbar
        lang={lang}
        onToggleLang={() => setLang(lang === 'EN' ? 'SI' : 'EN')}
        savedCount={savedIds.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenFinder={() => setIsFinderOpen(true)}
        onOpenAssistant={() => setIsAssistantOpen(true)}
        onOpenUserModal={() => setIsUserModalOpen(true)}
        onOpenAdmin={navigateToAdmin}
        currentUser={currentUser}
        onSelectCategory={(cat) => setFilters((p) => ({ ...p, category: cat }))}
        onSelectMarket={(market) => setFilters((p) => ({ ...p, market }))}
        searchQuery={filters.query}
        onSearchChange={(query) => setFilters((p) => ({ ...p, query }))}
      />

      <main>
        {/* Hero Section */}
        <Hero
          lang={lang}
          onFindGift={() => setIsFinderOpen(true)}
        />

        {/* Feature Action Bar (6 Cards) */}
        <FeatureBar
          lang={lang}
          onOpenFinder={() => setIsFinderOpen(true)}
          onOpenAssistant={() => setIsAssistantOpen(true)}
          onOpenCategories={() => {
            document.getElementById('occasions')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenWishlist={() => setIsWishlistOpen(true)}
          onSelectLocal={() => {
            setFilters((p) => ({ ...p, market: 'Local' }));
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onSelectInternational={() => {
            setFilters((p) => ({ ...p, market: 'International' }));
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Browse by Occasion Section */}
        <OccasionGrid
          lang={lang}
          selectedOccasion={filters.occasion}
          onSelectOccasion={(occ) => {
            setFilters((p) => ({ ...p, occasion: occ }));
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
          onViewAll={() => {
            setFilters((p) => ({ ...p, occasion: 'All' }));
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* AI Gift Assistant Banner */}
        <AIAssistantBanner
          lang={lang}
          onOpenAssistant={() => setIsAssistantOpen(true)}
        />

        {/* Curated Products Collection */}
        <section className="catalog-section" id="catalog-section">
          <div className="catalog-header-wrap">
            <div className="catalog-title-group">
              <span className="eyebrow-chip">
                <Sparkles size={12} /> CURATED GIFT COLLECTION
              </span>
              <h2 className="catalog-heading">
                {filters.occasion !== 'All'
                  ? `${filters.occasion} Gift Ideas`
                  : filters.market === 'Local'
                  ? 'Sri Lankan Local Treasures'
                  : filters.market === 'International'
                  ? 'Global Gift Inspirations'
                  : 'Thoughtful Gifts Curated For You'}
              </h2>
            </div>

            {/* Filter Tabs for Market */}
            <div className="market-filter-pills">
              {(['All', 'Local', 'International'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`market-tab-btn ${filters.market === m ? 'active' : ''}`}
                  onClick={() => setFilters((p) => ({ ...p, market: m }))}
                >
                  {m === 'All' ? 'All Gifts' : m === 'Local' ? '🇱🇰 Sri Lanka' : '🌍 International'}
                </button>
              ))}
            </div>
          </div>

          {/* Sub-Filters / Occasion Chips */}
          <div className="catalog-subfilter-bar">
            <div className="occasion-filter-scroll">
              {occasionTabs.map((occ) => (
                <button
                  key={occ}
                  type="button"
                  className={`occasion-pill-btn ${filters.occasion === occ ? 'active-pill' : ''}`}
                  onClick={() => setFilters((p) => ({ ...p, occasion: occ }))}
                >
                  {occ}
                </button>
              ))}
            </div>

            <div className="catalog-actions-right">
              {(filters.occasion !== 'All' || filters.category !== 'All' || filters.market !== 'All' || filters.recipient !== 'All' || filters.query) && (
                <button
                  type="button"
                  className="reset-filters-btn"
                  onClick={() =>
                    setFilters({
                      market: 'All',
                      occasion: 'All',
                      category: 'All',
                      recipient: 'All',
                      query: '',
                      priceRange: 'All',
                      sortBy: 'popular',
                    })
                  }
                >
                  <RefreshCw size={12} /> Reset Filters
                </button>
              )}
              <button
                type="button"
                className="personalise-finder-btn"
                onClick={() => setIsFinderOpen(true)}
              >
                <SlidersHorizontal size={14} />
                <span>Personalize</span>
              </button>
            </div>
          </div>

          {/* Recipient / Gender Filter Row */}
          <div className="catalog-recipient-bar">
            <span className="recipient-filter-label">{lang === 'SI' ? 'තෑග්ග කා සඳහාද:' : 'Recipient:'}</span>
            <div className="recipient-pills-wrap">
              <button
                type="button"
                className={`recipient-pill-btn ${filters.recipient === 'All' ? 'active-recipient' : ''}`}
                onClick={() => setFilters((p) => ({ ...p, recipient: 'All' }))}
              >
                {lang === 'SI' ? 'සියලුම තෑගි' : 'All Gifts'}
              </button>
              <button
                type="button"
                className={`recipient-pill-btn ${filters.recipient === 'Him' ? 'active-recipient' : ''}`}
                onClick={() => setFilters((p) => ({ ...p, recipient: 'Him' }))}
              >
                👨 {lang === 'SI' ? 'පිරිමි ළමුන් (For Him)' : 'For Him / Boys'}
              </button>
              <button
                type="button"
                className={`recipient-pill-btn ${filters.recipient === 'Her' ? 'active-recipient' : ''}`}
                onClick={() => setFilters((p) => ({ ...p, recipient: 'Her' }))}
              >
                🎀 {lang === 'SI' ? 'ගැහැණු ළමුන් (For Her)' : 'For Her / Girls'}
              </button>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="products-responsive-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isSaved={savedIds.includes(product.id)}
                  onToggleWishlist={toggleWishlist}
                  onOpenDetails={(p) => setSelectedProduct(p)}
                />
              ))}
            </div>
          ) : (
            <div className="no-products-empty-state">
              <p>No matching gifts found for your selected filters.</p>
              <button
                type="button"
                className="primary-berry-btn mt-2"
                onClick={() =>
                  setFilters({
                    market: 'All',
                    occasion: 'All',
                    category: 'All',
                    query: '',
                    priceRange: 'All',
                    sortBy: 'popular',
                  })
                }
              >
                Show All Available Gifts
              </button>
            </div>
          )}

          <div className="catalog-disclaimer-note">
            <p>
              Giftora connects discerning gift-givers with vetted Sri Lankan creators & worldwide suppliers.
              International pricing indicated in USD; local listings verified in LKR with same-day and express dispatch.
            </p>
          </div>
        </section>

        {/* Local Shops Section */}
        <LocalShopsSection
          onFilterLocal={() => {
            setFilters((p) => ({ ...p, market: 'Local' }));
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Slide-out Drawers */}
      <GiftFinderModal
        isOpen={isFinderOpen}
        onClose={() => setIsFinderOpen(false)}
        onApplyAnswers={handleFinderAnswers}
      />

      <AIAssistantModal
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        products={products}
        onSelectProduct={(p) => setSelectedProduct(p)}
        onToggleWishlist={toggleWishlist}
        savedIds={savedIds}
        onOpenFinder={() => setIsFinderOpen(true)}
        lang={lang}
      />

      <ProductDetailsModal
        product={selectedProduct}
        isOpen={!!selectedProduct}
        onClose={() => setSelectedProduct(null)}
        isSaved={selectedProduct ? savedIds.includes(selectedProduct.id) : false}
        onToggleWishlist={toggleWishlist}
        currentUser={currentUser}
        onCreateOrder={(orderData) => {
          if (selectedProduct) {
            handleCreateCustomerOrder(selectedProduct, orderData);
          }
        }}
        lang={lang}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        savedProducts={savedProductsList}
        onRemove={toggleWishlist}
        onOpenDetails={(p) => setSelectedProduct(p)}
      />

      {/* Floating Animated AI Gift Assistant Quick Trigger */}
      <FloatingAIAssistant
        onOpenAssistant={() => setIsAssistantOpen(true)}
        lang={lang}
      />

      {/* High-Security User Authentication & Profile Portal */}
      <UserAuthModal
        isOpen={isUserModalOpen}
        onClose={() => setIsUserModalOpen(false)}
        currentUser={currentUser}
        orders={orders}
        onSignIn={handleSignIn}
        onSignOut={handleSignOut}
        onOpenAdminDashboard={navigateToAdmin}
        lang={lang}
      />
    </div>
  );
}

export default App;
