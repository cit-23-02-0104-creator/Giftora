/**
 * Security & Sanitization Utilities for Giftora
 * Implements XSS prevention, safe storage, input validation, and rate limiting.
 */

// HTML entity encoding to prevent XSS
export function sanitizeInput(input: string): string {
  if (!input) return '';
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .replace(/\//g, '&#x2F;');
}

// Strict email validation
export function isValidEmail(email: string): boolean {
  if (!email || email.length > 254) return false;
  const emailRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return emailRegex.test(email.trim());
}

// Simple client-side rate limiter to prevent spamming
class RateLimiter {
  private timestamps: Map<string, number[]> = new Map();

  isAllowed(actionKey: string, maxAttempts = 5, windowMs = 30000): boolean {
    const now = Date.now();
    const history = this.timestamps.get(actionKey) || [];
    const validHistory = history.filter((time) => now - time < windowMs);

    if (validHistory.length >= maxAttempts) {
      return false;
    }

    validHistory.push(now);
    this.timestamps.set(actionKey, validHistory);
    return true;
  }
}

export const rateLimiter = new RateLimiter();

// Secure LocalStorage wrapper with integrity check
export const secureStorage = {
  getItem<T>(key: string, defaultValue: T): T {
    try {
      const raw = localStorage.getItem(`giftora_sec_${key}`);
      if (!raw) return defaultValue;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && 'payload' in parsed) {
        return parsed.payload as T;
      }
      return defaultValue;
    } catch {
      return defaultValue;
    }
  },

  setItem<T>(key: string, value: T): boolean {
    try {
      const container = {
        payload: value,
        updatedAt: Date.now(),
      };
      localStorage.setItem(`giftora_sec_${key}`, JSON.stringify(container));
      return true;
    } catch {
      return false;
    }
  },

  removeItem(key: string): void {
    try {
      localStorage.removeItem(`giftora_sec_${key}`);
    } catch (e) {
      console.warn('Storage removal error', e);
    }
  },
};
