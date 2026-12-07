import React, { useState, useRef, useEffect } from 'react';
import { X, Sparkles, Send, Bot, User, ArrowRight, Heart, Star, ShoppingBag } from 'lucide-react';
import { Product } from '../types';
import { sanitizeInput, rateLimiter } from '../utils/security';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (p: Product) => void;
  onToggleWishlist: (id: number) => void;
  savedIds: number[];
  onOpenFinder: () => void;
  lang?: 'EN' | 'SI';
}

type Message = {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  recommendedProducts?: Product[];
  isWelcome?: boolean;
  quickReplies?: string[];
};

// ========================================
// SMART GIFT RECOMMENDATION ENGINE
// ========================================
const KEYWORD_MAP: Record<string, string[]> = {
  // Occasions
  birthday: ['birthday', 'bday', 'born', 'උපන්දින', 'born day'],
  graduation: ['graduation', 'graduate', 'grad', 'convocation', 'උපාධි', 'passing out'],
  anniversary: ['anniversary', 'anni', 'සංවත්සර', 'wedding anniversary'],
  wedding: ['wedding', 'marriage', 'bride', 'groom', 'විවාහ', 'bridal'],
  valentine: ['valentine', 'valentines', 'love day', 'වැලන්ටයින්'],
  party: ['party', 'celebration', 'function', 'get together', 'සාද'],

  // Recipients
  him: ['him', 'boyfriend', 'bf', 'husband', 'dad', 'father', 'brother', 'bro', 'son', 'male', 'man', 'boy', 'guy', 'uncle', 'grandpa', 'පිරිමි', 'සහෝදරය', 'පියා'],
  her: ['her', 'girlfriend', 'gf', 'wife', 'mom', 'mother', 'sister', 'sis', 'daughter', 'female', 'woman', 'girl', 'aunt', 'grandma', 'කාන්තා', 'සහෝදරිය', 'මව'],
  couple: ['couple', 'both', 'them', 'pair', 'his and hers', 'his & hers'],
  parents: ['parents', 'mom and dad', 'mum and dad', 'දෙමාපිය'],

  // Categories
  flowers: ['flower', 'flowers', 'floral', 'rose', 'roses', 'bouquet', 'lily', 'sunflower', 'මල්', 'පුෂ්ප'],
  chocolate: ['chocolate', 'chocolat', 'choco', 'truffle', 'praline', 'ferrero', 'චොකලට්'],
  cake: ['cake', 'cakes', 'bakery', 'pastry', 'macaron', 'කේක්'],
  jewelry: ['jewelry', 'jewellery', 'necklace', 'bracelet', 'earring', 'ring', 'pendant', 'choker', 'ආභරණ'],
  watch: ['watch', 'wristwatch', 'timepiece', 'clock', 'ඔරලෝසු'],
  perfume: ['perfume', 'fragrance', 'cologne', 'scent', 'eau de', 'සුවඳ'],
  wallet: ['wallet', 'purse', 'cardholder', 'leather wallet'],
  bag: ['bag', 'handbag', 'backpack', 'tote', 'sling bag', 'pouch'],
  tech: ['tech', 'gadget', 'earbuds', 'headphones', 'speaker', 'bluetooth', 'wireless'],
  teddy: ['teddy', 'bear', 'plush', 'soft toy', 'stuffed'],
  personalized: ['personalized', 'personalised', 'custom', 'customized', 'engraved', 'name', 'photo', 'lamp', 'mug'],
  candle: ['candle', 'scented', 'aromatherapy', 'soy candle'],
  tea: ['tea', 'ceylon tea', 'silver tips', 'තේ', 'heritage'],
  hamper: ['hamper', 'gift box', 'gift set', 'gift pack', 'combo', 'bundle'],
  keepsake: ['keepsake', 'memory', 'memories', 'album', 'frame', 'photo frame', 'scrapbook'],
  decor: ['decor', 'home', 'dream catcher', 'lamp', 'vase', 'decoration'],

  // Budget
  budget_low: ['cheap', 'budget', 'affordable', 'under 2000', 'under 1000', 'under 1500', 'inexpensive', 'low price'],
  budget_mid: ['mid range', 'moderate', '3000', '4000', '5000', 'medium budget'],
  budget_high: ['luxury', 'premium', 'expensive', 'high end', 'best', 'exclusive', 'top', 'over 5000', 'over 8000'],

  // Market
  local: ['local', 'sri lanka', 'sri lankan', 'ceylon', 'colombo', 'ලංකා', 'දේශීය'],
  international: ['international', 'global', 'imported', 'overseas', 'foreign', 'ජාත්‍යන්තර'],
};

// Greeting / conversational patterns
const GREETING_PATTERNS = /^(hi|hello|hey|howdy|hola|sup|yo|ආයුබෝවන්|හෙලෝ|ඔයාට|කොහොම|oya|kohoma|halo)/i;
const THANKS_PATTERNS = /^(thanks|thank you|thx|ty|ස්තූතියි|bohoma|istuti)/i;
const HELP_PATTERNS = /(help|what can you|what do you|how to|මට උදව්|කොහොමද|how does)/i;
const PRICE_PATTERN = /(?:under|below|less than|within|උඩ|යට)\s*(?:rs\.?|lkr|රු\.?)\s*([\d,]+)/i;
const PRICE_PATTERN2 = /(?:rs\.?|lkr|රු\.?)\s*([\d,]+)\s*(?:ට|below|under|less|within)/i;
const PRICE_PATTERN3 = /(?:budget|spend)\s*(?:is|around|about)?\s*(?:rs\.?|lkr|රු\.?)?\s*([\d,]+)/i;

function extractBudget(text: string): number | null {
  const m = text.match(PRICE_PATTERN) || text.match(PRICE_PATTERN2) || text.match(PRICE_PATTERN3);
  if (m) return parseInt(m[1].replace(/,/g, ''), 10);
  if (/under\s*1000|1000\s*ට/i.test(text)) return 1000;
  if (/under\s*2000|2000\s*ට/i.test(text)) return 2000;
  if (/under\s*3000|3000\s*ට/i.test(text)) return 3000;
  if (/under\s*5000|5000\s*ට/i.test(text)) return 5000;
  if (/under\s*10000|10,?000\s*ට/i.test(text)) return 10000;
  return null;
}

function detectKeywords(text: string): string[] {
  const lower = text.toLowerCase();
  const detected: string[] = [];
  for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
    for (const kw of keywords) {
      if (lower.includes(kw)) {
        detected.push(key);
        break;
      }
    }
  }
  return detected;
}

function smartSearch(products: Product[], query: string): { results: Product[]; explanation: string; followUp: string } {
  const detected = detectKeywords(query);
  const budget = extractBudget(query);
  let pool = [...products];

  // Filter by occasion
  const occasions = detected.filter(d => ['birthday', 'graduation', 'anniversary', 'wedding', 'valentine', 'party'].includes(d));
  if (occasions.length > 0) {
    const occasionLabels: Record<string, string> = {
      birthday: 'Birthday', graduation: 'Graduation', anniversary: 'Anniversary',
      wedding: 'Wedding', valentine: "Valentine's Day", party: 'Party',
    };
    const labels = occasions.map(o => occasionLabels[o] || o);
    pool = pool.filter(p => p.occasion.some(occ => labels.some(l => occ.toLowerCase() === l.toLowerCase())));
  }

  // Filter by recipient
  const recipientKeys = detected.filter(d => ['him', 'her', 'couple', 'parents'].includes(d));
  if (recipientKeys.length > 0) {
    const recipientMap: Record<string, string[]> = {
      him: ['Him', 'Boys', 'Boyfriend', 'Brother', 'Son', 'Father', 'Husband'],
      her: ['Her', 'Girls', 'Girlfriend', 'Sister', 'Daughter', 'Mother', 'Wife', 'Bride'],
      couple: ['Couple', 'Everyone'],
      parents: ['Mother', 'Father', 'Grandparents', 'Everyone'],
    };
    const targetRecipients = recipientKeys.flatMap(r => recipientMap[r] || []);
    pool = pool.filter(p => p.recipients.some(r => targetRecipients.some(t => r.toLowerCase() === t.toLowerCase())));
  }

  // Filter by category keywords
  const categoryKeys = detected.filter(d => [
    'flowers', 'chocolate', 'cake', 'jewelry', 'watch', 'perfume', 'wallet', 'bag',
    'tech', 'teddy', 'personalized', 'candle', 'tea', 'hamper', 'keepsake', 'decor',
  ].includes(d));
  if (categoryKeys.length > 0) {
    const catSearchTerms: Record<string, (p: Product) => boolean> = {
      flowers: p => p.category.toLowerCase().includes('flower'),
      chocolate: p => p.category.includes('Treats') || p.name.toLowerCase().includes('chocolat'),
      cake: p => p.category.includes('Treats') || p.category.includes('Cake') || p.name.toLowerCase().includes('cake'),
      jewelry: p => p.name.toLowerCase().match(/necklace|bracelet|earring|ring|jewelry|choker/) !== null || p.category.includes('Accessories'),
      watch: p => p.name.toLowerCase().includes('watch') || p.name.toLowerCase().includes('wristwatch'),
      perfume: p => p.name.toLowerCase().includes('perfume') || p.name.toLowerCase().includes('parfum') || p.name.toLowerCase().includes('fragrance'),
      wallet: p => p.name.toLowerCase().includes('wallet') || p.name.toLowerCase().includes('belt'),
      bag: p => p.name.toLowerCase().includes('bag') || p.name.toLowerCase().includes('backpack') || p.category.includes('Bag'),
      tech: p => p.category.includes('Technology') || p.name.toLowerCase().match(/earbuds|headphone|speaker|bluetooth/) !== null,
      teddy: p => p.name.toLowerCase().includes('teddy') || p.name.toLowerCase().includes('plush') || p.name.toLowerCase().includes('bear'),
      personalized: p => p.category.includes('Personalised') || p.name.toLowerCase().match(/custom|engrav|personali/) !== null,
      candle: p => p.name.toLowerCase().includes('candle'),
      tea: p => p.name.toLowerCase().includes('tea') || p.name.toLowerCase().includes('ceylon'),
      hamper: p => p.name.toLowerCase().match(/hamper|gift box|gift set|combo/) !== null,
      keepsake: p => p.name.toLowerCase().match(/album|frame|keepsake|scrapbook/) !== null || p.category.includes('Keepsake'),
      decor: p => p.category.includes('Home') || p.name.toLowerCase().match(/dream catcher|lamp|decor|vase/) !== null,
    };
    pool = pool.filter(p => categoryKeys.some(ck => catSearchTerms[ck]?.(p)));
  }

  // Filter by market
  if (detected.includes('local')) pool = pool.filter(p => p.market === 'Local');
  if (detected.includes('international')) pool = pool.filter(p => p.market === 'International');

  // Filter by budget
  if (budget) {
    pool = pool.filter(p => {
      if (p.currency === 'LKR') return p.price <= budget;
      return p.price * 320 <= budget; // rough USD->LKR
    });
  }

  // Sort by rating, then by review count
  pool.sort((a, b) => {
    if (b.rating !== a.rating) return b.rating - a.rating;
    return b.reviewsCount - a.reviewsCount;
  });

  // Build explanation
  let explanation = '';
  const parts: string[] = [];
  if (occasions.length > 0) parts.push(`**${occasions.join(' & ')}** occasion`);
  if (recipientKeys.length > 0) parts.push(`for **${recipientKeys.join(' / ')}**`);
  if (categoryKeys.length > 0) parts.push(`in **${categoryKeys.join(', ')}** category`);
  if (budget) parts.push(`within **Rs. ${budget.toLocaleString()}**`);
  if (detected.includes('local')) parts.push('from **Sri Lankan** shops');
  if (detected.includes('international')) parts.push('from **International** shops');

  if (pool.length > 0 && parts.length > 0) {
    explanation = `I found **${pool.length}** gifts matching ${parts.join(', ')}. Here are my top picks:`;
  } else if (pool.length > 0) {
    explanation = `Here are **${pool.length}** gifts I think you'll love. These are our top-rated picks:`;
  } else {
    explanation = `I couldn't find an exact match, but here are some popular gift ideas you might like:`;
    pool = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);
  }

  // Follow-up suggestion
  let followUp = '';
  if (occasions.length === 0) followUp = 'What occasion is this gift for? (Birthday, Graduation, Anniversary, etc.)';
  else if (recipientKeys.length === 0) followUp = 'Who is this gift for? (Boyfriend, Sister, Parents, etc.)';
  else if (!budget) followUp = 'Do you have a budget in mind? (e.g., under Rs. 5,000)';
  else followUp = 'Want me to search for something different? Just ask! 😊';

  return { results: pool.slice(0, 4), explanation, followUp };
}

// Conversational response generator
function generateResponse(query: string, products: Product[], isSi: boolean): { text: string; recommended: Product[]; quickReplies?: string[] } {
  const lower = query.toLowerCase();

  // Greeting
  if (GREETING_PATTERNS.test(lower)) {
    return {
      text: isSi
        ? 'ආයුබෝවන්! 😊 මම Giftora AI සහායකයා. ඔබට තෑගි තෝරන්න උදව් කරන්නම්! කාටද තෑග්ගක් සොයන්නේ? කුමන අවස්ථාවකට ද?'
        : "Hey there! 😊 I'm your Giftora AI Gift Concierge. I can help you find the perfect gift! Who's the lucky person, and what's the occasion?",
      recommended: [],
      quickReplies: isSi
        ? ['🎂 උපන්දින තෑගි', '🎓 Graduation තෑගි', '💝 රොමැන්ටික් තෑගි', '💐 මල් බෝග']
        : ['🎂 Birthday gifts', '🎓 Graduation gifts', '💝 Romantic gifts', '💐 Flower bouquets'],
    };
  }

  // Thank you
  if (THANKS_PATTERNS.test(lower)) {
    return {
      text: isSi
        ? 'ඔබට ස්තූතියි! 🎁 ඔබට තවත් තෑගි අවශ්‍ය නම් ඕනෑම වේලාවක අහන්න. Happy gifting!'
        : "You're welcome! 🎁 Feel free to ask anytime you need more gift ideas. Happy gifting! ✨",
      recommended: [],
    };
  }

  // Help
  if (HELP_PATTERNS.test(lower)) {
    return {
      text: isSi
        ? '🤖 මට පුළුවන්:\n• අවස්ථාවට ගැලපෙන තෑගි නිර්දේශ කරන්න (Birthday, Graduation, Anniversary...)\n• ලබන්නාට ගැලපෙන තෑගි සොයන්න (Boyfriend, Sister, Parents...)\n• අයවැයට (Budget) ගැලපෙන තෑගි පෙරන්න\n• Category එක අනුව තෑගි පෙන්වන්න (Flowers, Chocolate, Tech...)\n\nඋදා: "Rs. 5000ට අඩු boyfriend ට birthday gift"'
        : "🤖 Here's what I can help you with:\n\n• **Find gifts by occasion** — Birthday, Graduation, Anniversary, Wedding, Valentine's\n• **Filter by recipient** — Boyfriend, Sister, Mom, Dad, Couple...\n• **Search by budget** — \"Under Rs. 5,000\" or \"Luxury gifts\"\n• **Browse categories** — Flowers, Chocolate, Jewelry, Tech, Personalized...\n• **Market preference** — Local Sri Lankan or International gifts\n\n💡 **Example:** \"Birthday gift for my sister under Rs. 5,000 — she loves jewelry\"",
      recommended: [],
      quickReplies: isSi
        ? ['🎂 උපන්දින තෑගි', '💍 ආභරණ', '🌸 මල් බෝග', '🎁 Gift Hampers']
        : ['🎂 Birthday gifts', '💍 Jewelry gifts', '🌸 Flower bouquets', '🎁 Gift hampers'],
    };
  }

  // Product search
  const { results, explanation, followUp } = smartSearch(products, query);

  const fullText = isSi
    ? `${explanation}\n\n${followUp}`
    : `${explanation}\n\n💡 ${followUp}`;

  return {
    text: fullText,
    recommended: results,
    quickReplies: results.length > 0
      ? undefined
      : (isSi
          ? ['🎂 උපන්දින', '🎓 Graduation', '💝 රොමැන්ටික්', '📦 Gift Hampers']
          : ['🎂 Birthday', '🎓 Graduation', '💝 Romantic', '📦 Gift Hampers']),
  };
}

// ========================================
// COMPONENT
// ========================================
export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
  onToggleWishlist,
  savedIds,
  onOpenFinder,
  lang = 'EN',
}) => {
  const isSi = lang === 'SI';
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatBodyRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'ai',
      isWelcome: true,
      text: isSi
        ? 'ආයුබෝවන්! මම **Giftora AI Concierge** ✨\n\nඔබට අවශ්‍ය තෑග්ග සොයන්නට මට උදව් කරන්න පුළුවන්! කාටද, කුමන අවස්ථාවකට ද, ඔබේ අයවැය කීයද කියන්න — මම ඉතාම ගැළපෙන තෑගි නිර්දේශ කරන්නම්! 🎁'
        : "Welcome! I'm your **Giftora AI Concierge** ✨\n\nTell me **who** you're shopping for, the **occasion**, and your **budget** — I'll find the most thoughtful gift ideas for you! 🎁",
      quickReplies: isSi
        ? ['🎂 උපන්දින තෑගි', '🎓 Graduation තෑගි', '💝 රොමැන්ටික් තෑගි', '💐 මල් බෝග', '🤖 උදව් (Help)']
        : ['🎂 Birthday gifts', '🎓 Graduation gifts', '💝 Romantic gifts', '💐 Flower bouquets', '🤖 How can you help?'],
    },
  ]);

  // Auto-scroll to bottom
  useEffect(() => {
    if (chatBodyRef.current) {
      chatBodyRef.current.scrollTop = chatBodyRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  if (!isOpen) return null;

  const handleSend = (userText: string) => {
    const cleaned = sanitizeInput(userText.trim());
    if (!cleaned) return;

    if (!rateLimiter.isAllowed('ai_chat', 10, 30000)) {
      const limitMsg: Message = {
        id: Date.now().toString(),
        sender: 'ai',
        text: isSi
          ? '⏳ කරුණාකර තත්පර කිහිපයක් රැඳී නැවත විමසන්න.'
          : '⏳ Please wait a moment before sending another message.',
      };
      setMessages((prev) => [...prev, limitMsg]);
      return;
    }

    const userMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: cleaned,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI thinking delay (300-800ms)
    const delay = 300 + Math.random() * 500;
    setTimeout(() => {
      const response = generateResponse(cleaned, products, isSi);

      const aiReply: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'ai',
        text: response.text,
        recommendedProducts: response.recommended.length > 0 ? response.recommended : undefined,
        quickReplies: response.quickReplies,
      };

      setMessages((prev) => [...prev, aiReply]);
      setIsTyping(false);
    }, delay);
  };

  // Render markdown-like bold text
  const renderText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i}>{part.slice(2, -2)}</strong>;
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="ai-assistant-modal-box" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="ai-modal-header">
          <div className="ai-modal-title-group">
            <div className="ai-modal-icon-badge">
              <Sparkles size={18} />
            </div>
            <div>
              <h3>Giftora AI Concierge</h3>
              <p>{isSi ? 'ඔබේ පුද්ගලික තෑගි සහායක' : 'Your Personal Gift Intelligence'}</p>
            </div>
          </div>

          <div className="ai-modal-actions">
            <button
              type="button"
              className="open-wizard-pill-btn"
              onClick={() => {
                onClose();
                onOpenFinder();
              }}
            >
              <span>{isSi ? 'Guided Wizard' : 'Guided Wizard'}</span>
              <ArrowRight size={13} />
            </button>
            <button type="button" className="close-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Chat History */}
        <div className="ai-chat-body" ref={chatBodyRef}>
          {messages.map((m) => (
            <div key={m.id} className={`chat-message-bubble-row ${m.sender === 'user' ? 'user-row' : 'ai-row'}`}>
              <div className="chat-avatar">
                {m.sender === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={`chat-bubble ${m.isWelcome ? 'welcome-bubble' : ''}`}>
                {m.text.split('\n').map((line, li) => (
                  <p key={li} style={line === '' ? { height: '8px' } : undefined}>
                    {line.startsWith('•') ? (
                      <span className="chat-bullet-line">{renderText(line)}</span>
                    ) : (
                      renderText(line)
                    )}
                  </p>
                ))}

                {/* Product recommendations */}
                {m.recommendedProducts && m.recommendedProducts.length > 0 && (
                  <div className="ai-product-suggestions">
                    {m.recommendedProducts.map((prod) => (
                      <div key={prod.id} className="ai-suggestion-card">
                        <img src={prod.image} alt={prod.name} loading="lazy" />
                        <div className="ai-suggestion-info">
                          <h4>{prod.name}</h4>
                          <div className="ai-suggestion-meta">
                            <span className="ai-suggestion-price">
                              {prod.currency === 'LKR' ? `Rs. ${prod.price.toLocaleString()}` : `$${prod.price}`}
                            </span>
                            <span className="ai-suggestion-rating">
                              <Star size={11} fill="#f5a623" stroke="#f5a623" /> {prod.rating}
                            </span>
                            <span className="ai-suggestion-market">
                              {prod.market === 'Local' ? '🇱🇰' : '🌍'}
                            </span>
                          </div>
                          {prod.badge && <span className="ai-suggestion-badge">{prod.badge}</span>}
                          <div className="ai-suggestion-buttons">
                            <button
                              type="button"
                              className="view-btn"
                              onClick={() => {
                                onSelectProduct(prod);
                                onClose();
                              }}
                            >
                              <ShoppingBag size={12} /> View & Order
                            </button>
                            <button
                              type="button"
                              className={`fav-btn ${savedIds.includes(prod.id) ? 'active' : ''}`}
                              onClick={() => onToggleWishlist(prod.id)}
                            >
                              <Heart size={14} fill={savedIds.includes(prod.id) ? 'currentColor' : 'none'} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Quick reply chips */}
                {m.quickReplies && m.quickReplies.length > 0 && (
                  <div className="ai-quick-replies">
                    {m.quickReplies.map((qr, qi) => (
                      <button key={qi} type="button" className="ai-quick-reply-chip" onClick={() => handleSend(qr)}>
                        {qr}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {isTyping && (
            <div className="chat-message-bubble-row ai-row">
              <div className="chat-avatar">
                <Bot size={16} />
              </div>
              <div className="chat-bubble typing-bubble">
                <span className="dot" />
                <span className="dot" />
                <span className="dot" />
              </div>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <div className="ai-chat-input-row">
          <input
            type="text"
            placeholder={isSi ? 'ඔබේ තෑගි ප්‍රශ්නය ටයිප් කරන්න...' : 'Ask me anything about gifts... (e.g., "Birthday gift for sister under Rs. 5000")'}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSend(input);
            }}
          />
          <button
            type="button"
            className="ai-send-btn"
            onClick={() => handleSend(input)}
            disabled={!input.trim()}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
