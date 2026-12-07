import React from 'react';
import { Sparkles } from 'lucide-react';

interface AIAssistantBannerProps {
  onOpenAssistant: () => void;
  lang?: 'EN' | 'SI';
}

export const AIAssistantBanner: React.FC<AIAssistantBannerProps> = ({ onOpenAssistant, lang = 'EN' }) => {
  const isSi = lang === 'SI';
  return (
    <section className="ai-banner-section" id="ai-assistant-section">
      <div className="ai-banner-card">
        {/* Left 3D Cute AI Robot */}
        <div className="ai-robot-wrapper">
          <img
            src="/assets/ai-robot.png"
            alt="Giftora AI Assistant Robot"
            className="ai-robot-avatar"
          />
        </div>

        {/* Center Informative Text */}
        <div className="ai-banner-content">
          <h2 className="ai-banner-title">
            {isSi ? 'අපගේ ' : 'Try Our '}
            <em>{isSi ? 'AI තෑගි සහායක' : 'AI Gift Assistant'}</em>
          </h2>
          <p className="ai-banner-desc">
            {isSi
              ? 'ප්‍රශ්න කිහිපයකට පිළිතුරු ලබාදී ඔබට ගැළපෙන අගනා තෑගි අදහස් ක්ෂණිකව ලබාගන්න.'
              : 'Answer a few questions and get personalized gift ideas instantly.'}
          </p>
        </div>

        {/* Right CTA Button & Decorative Gift Accent */}
        <div className="ai-banner-actions">
          <button
            type="button"
            className="ai-banner-cta-btn"
            onClick={onOpenAssistant}
          >
            <Sparkles size={16} className="btn-sparkle" />
            <span>{isSi ? 'AI වෙතින් අදහස් විමසන්න' : 'Ask AI for Gift Ideas'}</span>
          </button>
          
          <div className="ai-gift-accent-wrap" aria-hidden="true">
            <img
              src="/assets/ai-gift-accent.png"
              alt=""
              className="ai-gift-accent-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
