import React from 'react';
import { Store, MapPin, Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

interface LocalShopsSectionProps {
  onFilterLocal: () => void;
}

export const LocalShopsSection: React.FC<LocalShopsSectionProps> = ({ onFilterLocal }) => {
  const verifiedShops = [
    {
      name: 'Colombo Bloom Studio',
      location: 'Colombo 07',
      specialty: 'Handcrafted floral bouquets & baby breath',
      rating: 4.9,
    },
    {
      name: 'Gourmet Patisserie LK',
      location: 'Mount Lavinia',
      specialty: 'Berry celebration cakes & macarons',
      rating: 4.8,
    },
    {
      name: 'Ceylon Crafts & Laser Studio',
      location: 'Kandy',
      specialty: 'Custom engraved mahogany frames & brass keepsakes',
      rating: 4.9,
    },
    {
      name: 'Aroma Ceylon Botanical',
      location: 'Galle Fort',
      specialty: 'Pure essential oil soy wax candles & spa hampers',
      rating: 4.9,
    },
  ];

  return (
    <section className="local-shops-section" id="shops">
      <div className="local-shops-container">
        <div className="local-hero-card">
          <div className="local-hero-copy">
            <span className="local-tag-pill">
              <Sparkles size={13} /> LOCAL LOVE · SRI LANKA
            </span>
            <h2 className="local-heading">
              Something special,<br />
              <em>closer to home.</em>
            </h2>
            <p className="local-subtext">
              Support passionate local florists, independent bakers, and traditional craftsmen across Sri Lanka.
              Enjoy guaranteed same-day delivery in Western Province and 2–3 days islandwide.
            </p>

            <div className="local-benefits-row">
              <div className="benefit-badge">
                <ShieldCheck size={16} /> Verified Lankan Artisans
              </div>
              <div className="benefit-badge">
                <Store size={16} /> Islandwide Delivery
              </div>
            </div>

            <button
              type="button"
              className="local-explore-btn"
              onClick={onFilterLocal}
            >
              <span>Explore Sri Lankan Gifts</span>
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="local-art-column">
            <div className="local-shops-cards-stack">
              {verifiedShops.map((shop, i) => (
                <div key={i} className="mini-shop-card">
                  <div className="shop-icon-box">
                    <Store size={18} />
                  </div>
                  <div className="shop-text-box">
                    <h4>{shop.name}</h4>
                    <p className="shop-loc">
                      <MapPin size={12} /> {shop.location} · ★ {shop.rating}
                    </p>
                    <p className="shop-spec">{shop.specialty}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="curated-heart-tag">Made with love in Sri Lanka ♡</p>
          </div>
        </div>
      </div>
    </section>
  );
};
