import React, { useState } from 'react';
import { Gift, Heart, Search, Menu, X, Sparkles, MapPin, Globe, ChevronDown, User } from 'lucide-react';

interface NavbarProps {
  lang: 'EN' | 'SI';
  onToggleLang: () => void;
  savedCount: number;
  onOpenWishlist: () => void;
  onOpenFinder: () => void;
  onOpenAssistant: () => void;
  onOpenUserModal: () => void;
  currentUser?: { name: string; email: string } | null;
  onSelectCategory: (cat: string) => void;
  onSelectMarket: (market: 'All' | 'Local' | 'International') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  onToggleLang,
  savedCount,
  onOpenWishlist,
  onOpenFinder,
  onOpenAssistant,
  onOpenUserModal,
  onOpenAdmin,
  currentUser,
  onSelectCategory,
  onSelectMarket,
  searchQuery,
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);

  const categories = [
    'All Categories',
    'Flowers',
    'Cakes & Treats',
    'Personalised',
    'Luxury Keepsakes',
    'Accessories',
    'Technology',
    'Home & Living',
  ];

  return (
    <header className="site-header">
      <div className="header-container">
        {/* Brand Logo */}
        <a href="#home" className="brand-logo" onClick={() => onSelectMarket('All')}>
          <img src="/assets/giftora-logo.png" alt="Giftora" className="brand-logo-img" />
          <span className="brand-text">giftora<span className="brand-dot">.</span></span>
        </a>

        {/* Desktop Navigation */}
        <nav className="desktop-nav">
          <a href="#home" className="nav-item active-pill">
            {lang === 'SI' ? 'මුල් පිටුව' : 'Home'}
          </a>
          <button type="button" className="nav-item" onClick={onOpenFinder}>
            {lang === 'SI' ? 'තෑග්ගක් සොයන්න' : 'Find a Gift'}
          </button>

          {/* Categories Dropdown */}
          <div className="nav-dropdown-wrapper" onMouseLeave={() => setCategoriesOpen(false)}>
            <button
              type="button"
              className="nav-item dropdown-toggle"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              onMouseEnter={() => setCategoriesOpen(true)}
            >
              <span>{lang === 'SI' ? 'වර්ගීකරණයන්' : 'Categories'}</span>
              <ChevronDown size={14} className={`chevron ${categoriesOpen ? 'rotated' : ''}`} />
            </button>

            {categoriesOpen && (
              <div className="dropdown-menu">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className="dropdown-item"
                    onClick={() => {
                      onSelectCategory(cat === 'All Categories' ? 'All' : cat);
                      setCategoriesOpen(false);
                      document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            className="nav-item location-link"
            onClick={() => {
              onSelectMarket('Local');
              document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <MapPin size={15} />
            <span>{lang === 'SI' ? 'දේශීය සාප්පු' : 'Local Shops'}</span>
          </button>

          <button
            type="button"
            className="nav-item intl-link"
            onClick={() => {
              onSelectMarket('International');
              document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <Globe size={15} />
            <span>{lang === 'SI' ? 'ජාත්‍යන්තර තෑගි' : 'International Gifts'}</span>
          </button>
        </nav>

        {/* Right Action Bar */}
        <div className="header-actions">
          {/* Pill Search */}
          <div className="search-pill-container">
            <Search size={16} className="search-pill-icon" />
            <input
              type="text"
              placeholder={lang === 'SI' ? 'තෑගි හෝ අවස්ථා සොයන්න...' : 'Search gifts, occasions...'}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-pill-input"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => onSearchChange('')}
                title="Clear"
              >
                <X size={13} />
              </button>
            )}
          </div>

          {/* Wishlist Button */}
          <button
            type="button"
            className="action-icon-btn"
            onClick={onOpenWishlist}
            aria-label="Wishlist"
            title="Wishlist"
          >
            <Heart size={20} />
            {savedCount > 0 && <span className="badge-count">{savedCount}</span>}
          </button>

          {/* User Account Button */}
          <button
            type="button"
            className={`action-icon-btn user-btn ${currentUser ? 'user-signed-in' : ''}`}
            onClick={onOpenUserModal}
            aria-label="Account"
            title={currentUser ? `Signed in as ${currentUser.name}` : 'Sign In'}
          >
            {currentUser ? (
              <span className="user-initial-badge">{currentUser.name.charAt(0).toUpperCase()}</span>
            ) : (
              <User size={20} />
            )}
          </button>

          {/* Language Switcher */}
          <button
            type="button"
            className="lang-toggle-btn"
            onClick={onToggleLang}
            title="Switch Language"
          >
            {lang === 'EN' ? 'සිං' : 'EN'}
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            className="action-icon-btn mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <div className="mobile-search-row">
            <Search size={16} />
            <input
              type="text"
              placeholder={lang === 'SI' ? 'තෑගි හෝ අවස්ථා සොයන්න...' : 'Search gifts, occasions...'}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
          <div className="mobile-links-list">
            <a
              href="#home"
              onClick={() => setMobileMenuOpen(false)}
              className="mobile-link"
            >
              {lang === 'SI' ? 'මුල් පිටුව' : 'Home'}
            </a>
            <button
              type="button"
              className="mobile-link"
              onClick={() => {
                onOpenFinder();
                setMobileMenuOpen(false);
              }}
            >
              {lang === 'SI' ? 'තෑග්ගක් සොයන්න' : 'Find a Gift'}
            </button>
            <button
              type="button"
              className="mobile-link"
              onClick={() => {
                onSelectMarket('Local');
                setMobileMenuOpen(false);
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <MapPin size={16} /> {lang === 'SI' ? 'දේශීය සාප්පු (ශ්‍රී ලංකා)' : 'Local Shops (Sri Lanka)'}
            </button>
            <button
              type="button"
              className="mobile-link"
              onClick={() => {
                onSelectMarket('International');
                setMobileMenuOpen(false);
                document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <Globe size={16} /> {lang === 'SI' ? 'ජාත්‍යන්තර තෑගි' : 'International Gifts'}
            </button>
            <button
              type="button"
              className="mobile-link"
              onClick={() => {
                onOpenWishlist();
                setMobileMenuOpen(false);
              }}
            >
              <Heart size={16} /> {lang === 'SI' ? 'කැමති තෑගි' : 'Wishlist'} ({savedCount})
            </button>
            <button
              type="button"
              className="mobile-link"
              onClick={() => {
                onOpenUserModal();
                setMobileMenuOpen(false);
              }}
            >
              <User size={16} /> {currentUser ? currentUser.name : (lang === 'SI' ? 'ගිණුමට පිවිසෙන්න' : 'Sign In')}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
