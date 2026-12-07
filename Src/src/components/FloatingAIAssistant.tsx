import React, { useState } from 'react';
import { Sparkles, MessageCircleHeart, X } from 'lucide-react';

interface FloatingAIAssistantProps {
  onOpenAssistant: () => void;
  lang: 'EN' | 'SI';
}

export const FloatingAIAssistant: React.FC<FloatingAIAssistantProps> = ({
  onOpenAssistant,
  lang,
}) => {
  const [showTooltip, setShowTooltip] = useState(true);

  return (
    <aside className="floating-ai-widget" aria-label="AI Gift Assistant Quick Trigger">
      {/* Floating Tooltip Bubble */}
      {showTooltip && (
        <div className="floating-ai-tooltip" onClick={onOpenAssistant}>
          <div className="tooltip-content">
            <span className="tooltip-title">
              {lang === 'SI' ? '✨ තෑගි සොයන්න AI උදවු' : '✨ Need Gift Ideas?'}
            </span>
            <span className="tooltip-sub">
              {lang === 'SI' ? 'Giftora AI සහායක' : 'Chat with Giftora AI'}
            </span>
          </div>
          <button
            type="button"
            className="tooltip-close-btn"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            title="Dismiss"
          >
            <X size={12} />
          </button>
        </div>
      )}

      {/* Floating Action Button */}
      <button
        type="button"
        className="floating-ai-trigger-btn"
        onClick={onOpenAssistant}
        aria-label="Open AI Gift Assistant"
      >
        <div className="ai-ripple-glow" />
        <div className="ai-btn-inner">
          <img
            src="/assets/ai-robot.png"
            alt="AI Assistant"
            className="floating-robot-icon"
          />
          <div className="floating-sparkle-badge">
            <Sparkles size={11} />
          </div>
        </div>
      </button>
    </aside>
  );
};
