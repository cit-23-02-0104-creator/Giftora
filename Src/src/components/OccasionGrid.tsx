import React from 'react';
import { ArrowRight } from 'lucide-react';
import { occasionsData } from '../data/products';

interface OccasionGridProps {
  selectedOccasion: string;
  onSelectOccasion: (occ: string) => void;
  onViewAll: () => void;
  lang?: 'EN' | 'SI';
}

export const OccasionGrid: React.FC<OccasionGridProps> = ({
  selectedOccasion,
  onSelectOccasion,
  onViewAll,
  lang = 'EN',
}) => {
  const isSi = lang === 'SI';
  return (
    <section className="occasion-section" id="occasions">
      <div className="occasion-header">
        <div className="occasion-title-wrap">
          <h2 className="occasion-main-heading">
            {isSi ? 'විශේෂ ' : 'Browse by '}
            <em>{isSi ? 'අවස්ථා අනුව' : 'Occasion'}</em>
          </h2>
          <div className="occasion-heading-line" />
        </div>
        
        <button
          type="button"
          className="view-all-link-btn"
          onClick={onViewAll}
        >
          <span>{isSi ? 'සියලුම අවස්ථා පෙන්වන්න' : 'View All Occasions'}</span>
          <ArrowRight size={15} />
        </button>
      </div>

      <div className="occasion-cards-grid">
        {occasionsData.map((item) => {
          const isSelected = selectedOccasion.toLowerCase() === item.name.toLowerCase();
          return (
            <button
              key={item.id}
              type="button"
              className={`occasion-card ${isSelected ? 'occasion-card-active' : ''}`}
              onClick={() => onSelectOccasion(item.name)}
            >
              <div className="occasion-card-left">
                <span className="occasion-name-label">{isSi ? item.nameSi : item.name}</span>
                <div className="occasion-arrow-bubble">
                  <ArrowRight size={14} />
                </div>
              </div>

              <div className="occasion-card-image-wrap">
                <img
                  src={item.image}
                  alt={item.name}
                  className="occasion-art-img"
                  loading="lazy"
                />
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
