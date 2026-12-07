import React, { useState } from 'react';
import { Gift, Store, Globe2, ChevronRight } from 'lucide-react';

interface HeroProps {
  lang: 'EN' | 'SI';
  onFindGift: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onFindGift }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  // Carousel slide images (primary is our hero bouquet, alternates for interactivity)
  const slides = [
    {
      id: 0,
      image: '/assets/hero-bouquet.png',
      alt: 'Giftora Luxury Pink Lilies & Roses Bouquet with Gift Box',
      tag: 'Wrapped with love ♡',
      title: 'Like you\nmean it.',
      badge: 'Signature Bouquet',
    },
    {
      id: 1,
      image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=900&auto=format&fit=crop&q=80',
      alt: 'Luxury Celebration Gift Hamper',
      tag: 'Handpicked Treasures ♡',
      title: 'Memories to\ncherish.',
      badge: 'Artisan Hampers',
    },
    {
      id: 2,
      image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=900&auto=format&fit=crop&q=80',
      alt: 'Personalized Keepsakes',
      tag: 'Made with passion ♡',
      title: 'Crafted for\nsomeone rare.',
      badge: 'Personalized Gifts',
    },
  ];

  return (
    <section className="hero-section" id="home">
      {/* Top Left Delicate Floral Branch Overlay */}
      <div className="floral-branch-wrapper" aria-hidden="true">
        <img
          src="/assets/floral-branch.png"
          alt=""
          className="floral-branch-img"
        />
      </div>

      <div className="hero-grid-container">
        {/* Left Content Column */}
        <div className="hero-copy-column">
          <p className="hero-script-tag">Gift someone special</p>
          
          <h1 className="hero-headline">
            Like you<br />
            mean it.
            <span className="hand-drawn-heart" aria-hidden="true">
              <svg width="38" height="34" viewBox="0 0 38 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M19 8.2C16.8 3.5 11.5 1.5 6.8 3.5C2.1 5.6 0.2 11.2 2.3 16C4.8 21.8 11.5 27.2 19 32C26.5 27.2 33.2 21.8 35.7 16C37.8 11.2 35.9 5.6 31.2 3.5C26.5 1.5 21.2 3.5 19 8.2Z"
                  stroke="#c34a88"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </h1>

          <p className="hero-subtext">
            {lang === 'SI'
              ? 'ඔබ ආදරය කරන අයට ගැළපෙන අර්ථවත් තෑගි සොයාගන්න.'
              : 'Thoughtful gifts for the people you love.'}
          </p>

          <div className="hero-cta-wrapper">
            <button
              type="button"
              className="hero-primary-btn"
              onClick={onFindGift}
            >
              <span>{lang === 'SI' ? 'තෑග්ගක් සොයන්න' : 'Find a Gift'}</span>
              <ChevronRight size={18} className="btn-chevron" />
            </button>
          </div>

          {/* Social Proof Stats Row */}
          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <div className="stat-icon-wrap">
                <Gift size={20} className="stat-icon" />
              </div>
              <div className="stat-content">
                <strong className="stat-number">36,000+</strong>
                <span className="stat-label">Gift Ideas</span>
              </div>
            </div>

            <div className="stat-divider" />

            <div className="hero-stat-item">
              <div className="stat-icon-wrap">
                <Store size={20} className="stat-icon" />
              </div>
              <div className="stat-content">
                <strong className="stat-number">1,500+</strong>
                <span className="stat-label">Partner Shops</span>
              </div>
            </div>

            <div className="stat-divider" />

            <div className="hero-stat-item">
              <div className="stat-icon-wrap">
                <Globe2 size={20} className="stat-icon" />
              </div>
              <div className="stat-content">
                <strong className="stat-number">120+</strong>
                <span className="stat-label">Countries</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Visual Bouquet Column */}
        <div className="hero-visual-column">
          <div className="bouquet-stage">
            <div className="bouquet-glow-effect" />
            
            <img
              src={slides[activeSlide].image}
              alt={slides[activeSlide].alt}
              className={`hero-bouquet-img ${activeSlide !== 0 ? 'alt-slide-img' : ''}`}
            />

            {/* Floating Romantic Ribbon Tag */}
            <div className="floating-love-tag">
              <span>{slides[activeSlide].tag}</span>
            </div>
          </div>

          {/* Carousel Pagination Dots */}
          <div className="carousel-dots-row" role="tablist" aria-label="Hero carousel navigation">
            {slides.map((_, idx) => (
              <button
                key={idx}
                type="button"
                className={`carousel-dot ${activeSlide === idx ? 'active-dot' : ''}`}
                onClick={() => setActiveSlide(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-selected={activeSlide === idx}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
