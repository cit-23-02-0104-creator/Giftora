import React, { useState } from 'react';
import { Gift, Send, Check } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="site-footer">
      <div className="footer-top-container">
        <div className="footer-brand-col">
          <div className="footer-brand-logo">
            <img src="/assets/giftora-logo.png" alt="Giftora Logo" className="footer-logo-img" />
            <span className="brand-name">giftora<span className="brand-dot">.</span></span>
          </div>
          <p className="footer-brand-motto">
            Like you mean it. ♡
          </p>
          <p className="footer-desc">
            Sri Lanka’s premier online gift curator, uniting trusted local florists, artisans, and worldwide gifting inspiration.
          </p>
        </div>

        <div className="footer-links-col">
          <h4>Occasions</h4>
          <ul>
            <li><a href="#occasions">Birthday Surprises</a></li>
            <li><a href="#occasions">Anniversary Gifts</a></li>
            <li><a href="#occasions">Graduation Keepsakes</a></li>
            <li><a href="#occasions">Wedding & Bridal</a></li>
            <li><a href="#occasions">Valentine’s Romantic</a></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4>Explore</h4>
          <ul>
            <li><a href="#shops">Local Sri Lankan Shops</a></li>
            <li><a href="#catalog-section">International Catalog</a></li>
            <li><a href="#ai-assistant-section">AI Gift Concierge</a></li>
            <li><a href="#home">Partner With Giftora</a></li>
          </ul>
        </div>

        <div className="footer-newsletter-col">
          <h4>Join the Giftora Circle</h4>
          <p>Receive exclusive seasonal discount codes, celebration reminders, and curated gift guides.</p>
          
          <form onSubmit={handleSubscribe} className="newsletter-form">
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="newsletter-submit-btn" aria-label="Subscribe">
              {subscribed ? <Check size={16} /> : <Send size={16} />}
            </button>
          </form>
          {subscribed && <span className="subscribed-success">✨ Thank you for subscribing!</span>}
        </div>
      </div>

      <div className="footer-bottom-bar">
        <div className="footer-bottom-container">
          <p className="copyright-text">
            © 2026 Giftora Lanka. Crafted with love. All rights reserved.
          </p>
          <div className="footer-terms-links">
            <a href="#home">Privacy Policy</a>
            <span>·</span>
            <a href="#home">Terms of Service</a>
            <span>·</span>
            <a href="#home">Seller Verification</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
