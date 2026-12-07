import React from 'react';
import { Gift, Sparkles, LayoutGrid, Heart, MapPin, Globe, ChevronRight } from 'lucide-react';

interface FeatureBarProps {
  onOpenFinder: () => void;
  onOpenAssistant: () => void;
  onOpenCategories: () => void;
  onOpenWishlist: () => void;
  onSelectLocal: () => void;
  onSelectInternational: () => void;
  lang?: 'EN' | 'SI';
}

export const FeatureBar: React.FC<FeatureBarProps> = ({
  onOpenFinder,
  onOpenAssistant,
  onOpenCategories,
  onOpenWishlist,
  onSelectLocal,
  onSelectInternational,
  lang = 'EN',
}) => {
  const isSi = lang === 'SI';
  const features = [
    {
      id: 'finder',
      icon: <Gift size={24} className="feature-icon" />,
      title: isSi ? 'තෑගි සෙවුම' : 'Gift Finder',
      description: isSi ? 'පියවර කිහිපයකින් නිවැරදි තෑග්ග තෝරන්න' : 'Find the perfect gift in a few steps',
      onClick: onOpenFinder,
    },
    {
      id: 'assistant',
      icon: <Sparkles size={24} className="feature-icon" />,
      title: isSi ? 'AI තෑගි සහායක' : 'AI Gift Assistant',
      description: isSi ? 'AI මඟින් පුද්ගලීකරණය කළ අදහස්' : 'Get personalized gift ideas with AI',
      onClick: onOpenAssistant,
    },
    {
      id: 'categories',
      icon: <LayoutGrid size={24} className="feature-icon" />,
      title: isSi ? 'වර්ගීකරණයන්' : 'Categories',
      description: isSi ? 'වර්ගය සහ කැමැත්ත අනුව සොයන්න' : 'Explore gifts by type and interest',
      onClick: onOpenCategories,
    },
    {
      id: 'wishlist',
      icon: <Heart size={24} className="feature-icon" />,
      title: isSi ? 'කැමති තෑගි' : 'Wishlist',
      description: isSi ? 'පසුව තෝරාගැනීමට සුරක්ෂිත කරගන්න' : 'Save your favorite gifts for later',
      onClick: onOpenWishlist,
    },
    {
      id: 'local',
      icon: <MapPin size={24} className="feature-icon" />,
      title: isSi ? 'දේශීය සාප්පු' : 'Local Shops',
      description: isSi ? 'ශ්‍රී ලංකාවේ විශ්වාසදායී තෑගි සාප්පු' : 'Discover trusted gift shops in Sri Lanka',
      onClick: onSelectLocal,
    },
    {
      id: 'international',
      icon: <Globe size={24} className="feature-icon" />,
      title: isSi ? 'ජාත්‍යන්තර තෑගි' : 'International Gifts',
      description: isSi ? 'ලොව ප්‍රමුඛ වෙළෙඳසල්වල තෑගි' : 'Explore gifts from global stores',
      onClick: onSelectInternational,
    },
  ];

  return (
    <section className="feature-bar-section" aria-label="Quick Actions">
      <div className="feature-bar-container">
        {features.map((item) => (
          <button
            key={item.id}
            type="button"
            className="feature-card-btn"
            onClick={item.onClick}
          >
            <div className="feature-card-icon-wrap">
              {item.icon}
            </div>
            <div className="feature-card-text">
              <h3 className="feature-card-title">{item.title}</h3>
              <p className="feature-card-desc">{item.description}</p>
            </div>
            <ChevronRight size={16} className="feature-card-chevron" />
          </button>
        ))}
      </div>
    </section>
  );
};
