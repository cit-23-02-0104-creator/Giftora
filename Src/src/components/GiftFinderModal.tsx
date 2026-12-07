import React, { useState } from 'react';
import { X, ChevronLeft, ArrowRight, Check, Sparkles } from 'lucide-react';

interface GiftFinderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyAnswers: (answers: FinderAnswers) => void;
}

export type FinderAnswers = {
  occasion: string;
  recipient: string;
  age: string;
  interest: string;
  budget: string;
};

export const GiftFinderModal: React.FC<GiftFinderModalProps> = ({
  isOpen,
  onClose,
  onApplyAnswers,
}) => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<FinderAnswers>({
    occasion: 'Birthday',
    recipient: 'Friend',
    age: '25–34',
    interest: 'Flowers',
    budget: 'Rs. 5,000–10,000',
  });

  if (!isOpen) return null;

  const occasions = [
    { label: 'Birthday', emoji: '🎂' },
    { label: 'Anniversary', emoji: '💍' },
    { label: 'Graduation', emoji: '🎓' },
    { label: 'Wedding', emoji: '💐' },
    { label: "Valentine's Day", emoji: '💝' },
    { label: 'Party', emoji: '🎉' },
  ];

  const recipients = [
    'Girlfriend',
    'Boyfriend',
    'Mother',
    'Father',
    'Sister',
    'Brother',
    'Friend',
    'Grandparents',
  ];

  const interests = [
    'Flowers',
    'Cakes & Treats',
    'Technology',
    'Fashion & Accessories',
    'Home & Living',
    'Romantic',
    'Culture & Heritage',
  ];

  const budgets = [
    'Under Rs. 3,000',
    'Rs. 3,000–5,000',
    'Rs. 5,000–10,000',
    'Rs. 10,000+',
    'International ($25–$100)',
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onApplyAnswers(answers);
      onClose();
    }
  };

  const handleBack = () => {
    if (step > 0) setStep(step - 1);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="gift-finder-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="finder-modal-header">
          <div>
            <span className="finder-badge">
              <Sparkles size={12} /> GIFTORA INTELLIGENT FINDER
            </span>
            <div className="finder-progress-track">
              <div
                className="finder-progress-fill"
                style={{ width: `${((step + 1) / 5) * 100}%` }}
              />
            </div>
            <p className="finder-step-indicator">STEP {step + 1} OF 5</p>
          </div>
          <button type="button" className="close-btn" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {/* Step Content */}
        <div className="finder-step-body">
          {step === 0 && (
            <div className="finder-step">
              <h2>What special occasion are you celebrating?</h2>
              <p className="step-sub">We tailor the theme, wrapping, and sentiment to match the moment.</p>
              <div className="finder-options-grid">
                {occasions.map((o) => (
                  <button
                    key={o.label}
                    type="button"
                    className={`finder-option-card ${answers.occasion === o.label ? 'selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, occasion: o.label })}
                  >
                    <span className="option-emoji">{o.emoji}</span>
                    <span className="option-name">{o.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="finder-step">
              <h2>Who is this thoughtful gift for?</h2>
              <p className="step-sub">Select your relationship to help our engine find suitable sentiments.</p>
              <div className="finder-options-grid">
                {recipients.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className={`finder-option-card ${answers.recipient === r ? 'selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, recipient: r })}
                  >
                    <span className="option-name">{r}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="finder-step">
              <h2>What are their core passions & interests?</h2>
              <p className="step-sub">Match gifts they will genuinely use and love.</p>
              <div className="finder-options-grid">
                {interests.map((it) => (
                  <button
                    key={it}
                    type="button"
                    className={`finder-option-card ${answers.interest === it ? 'selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, interest: it })}
                  >
                    <span className="option-name">{it}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="finder-step">
              <h2>What is your comfortable budget?</h2>
              <p className="step-sub">All prices include merchant partner packaging and gift card options.</p>
              <div className="finder-options-grid">
                {budgets.map((b) => (
                  <button
                    key={b}
                    type="button"
                    className={`finder-option-card ${answers.budget === b ? 'selected' : ''}`}
                    onClick={() => setAnswers({ ...answers, budget: b })}
                  >
                    <span className="option-name">{b}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="finder-step">
              <h2>Ready to see your personalized gifts!</h2>
              <p className="step-sub">Here is your gifting profile summary:</p>
              
              <div className="finder-summary-card">
                <div className="summary-icon-badge">
                  <Check size={24} />
                </div>
                <div className="summary-details-grid">
                  <div>
                    <span className="summary-label">Occasion</span>
                    <strong>{answers.occasion}</strong>
                  </div>
                  <div>
                    <span className="summary-label">Recipient</span>
                    <strong>{answers.recipient}</strong>
                  </div>
                  <div>
                    <span className="summary-label">Interest</span>
                    <strong>{answers.interest}</strong>
                  </div>
                  <div>
                    <span className="summary-label">Budget Range</span>
                    <strong>{answers.budget}</strong>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="finder-modal-footer">
          {step > 0 ? (
            <button type="button" className="finder-back-btn" onClick={handleBack}>
              <ChevronLeft size={16} /> Back
            </button>
          ) : (
            <div />
          )}

          <button type="button" className="finder-next-btn" onClick={handleNext}>
            <span>{step === 4 ? 'Show Matched Gifts' : 'Continue'}</span>
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
