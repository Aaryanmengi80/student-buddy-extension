/**
 * STUDENT BUDDY - UTILS.JS
 * Utility functions for DOM manipulation, storage, and common operations
 */

/**
 * Debounce function
 * Delays execution of a function until a certain time has passed since it was last called
 * Useful for avoiding excessive API calls
 * 
 * @param {Function} func - Function to debounce
 * @param {number} delay - Delay in milliseconds
 * @returns {Function} - Debounced function
 */
function debounce(func, delay) {
  let timeoutId;
  return function debounced(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

/**
 * Throttle function
 * Ensures a function is not called more than once in a specified time period
 * Useful for handling frequent events like scroll or resize
 * 
 * @param {Function} func - Function to throttle
 * @param {number} interval - Minimum time between calls in milliseconds
 * @returns {Function} - Throttled function
 */
function throttle(func, interval) {
  let lastCall = 0;
  return function throttled(...args) {
    const now = Date.now();
    if (now - lastCall >= interval) {
      lastCall = now;
      return func.apply(this, args);
    }
  };
}

/**
 * Safe DOM text extraction
 * Removes script/style tags and normalizes whitespace
 * 
 * @param {Element} element
 * @returns {string}
 */
function safeGetText(element) {
  if (!element) return '';
  
  const clone = element.cloneNode(true);
  
  // Remove script and style elements
  clone.querySelectorAll('script, style').forEach(el => el.remove());
  
  // Get text and clean whitespace
  let text = clone.textContent || clone.innerText || '';
  return text.replace(/\s+/g, ' ').trim();
}

/**
 * Check if element is in viewport
 * Useful for lazy-loading or infinite scroll
 * 
 * @param {Element} element
 * @returns {boolean}
 */
function isInViewport(element) {
  if (!element) return false;
  const rect = element.getBoundingClientRect();
  return (
    rect.top >= 0 &&
    rect.left >= 0 &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth)
  );
}

/**
 * Storage wrapper for chrome.storage.local
 * Simplifies common storage operations
 */
const StorageManager = {
  /**
   * Get value from storage
   * @param {string} key
   * @returns {Promise<any>}
   */
  get: (key) => {
    return new Promise((resolve) => {
      chrome.storage.local.get(key, (data) => {
        resolve(data[key]);
      });
    });
  },

  /**
   * Set value in storage
   * @param {string} key
   * @param {any} value
   * @returns {Promise<void>}
   */
  set: (key, value) => {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [key]: value }, () => {
        resolve();
      });
    });
  },

  /**
   * Remove value from storage
   * @param {string} key
   * @returns {Promise<void>}
   */
  remove: (key) => {
    return new Promise((resolve) => {
      chrome.storage.local.remove(key, () => {
        resolve();
      });
    });
  },

  /**
   * Clear all storage
   * @returns {Promise<void>}
   */
  clear: () => {
    return new Promise((resolve) => {
      chrome.storage.local.clear(() => {
        resolve();
      });
    });
  }
};

/**
 * Simple UUID v4 generator for tracking
 * Useful for generating unique problem IDs or request IDs
 * 
 * @returns {string}
 */
function generateUUID() {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0;
    const v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

/**
 * Format date/time for display
 * 
 * @param {Date} date
 * @returns {string}
 */
function formatDateTime(date) {
  if (!(date instanceof Date)) {
    date = new Date(date);
  }
  
  const hours = String(date.getHours()).padStart(2, '0');
  const minutes = String(date.getMinutes()).padStart(2, '0');
  const seconds = String(date.getSeconds()).padStart(2, '0');
  
  return `${hours}:${minutes}:${seconds}`;
}

/**
 * Parse error message from various sources
 * Handles different error object formats
 * 
 * @param {Error|string|Object} error
 * @returns {string}
 */
function parseError(error) {
  if (typeof error === 'string') {
    return error;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  if (error && typeof error === 'object') {
    return error.message || error.error || JSON.stringify(error);
  }
  
  return 'Unknown error occurred';
}

/**
 * Validate if string looks like a valid URL
 * Simple validation, not RFC-compliant
 * 
 * @param {string} url
 * @returns {boolean}
 */
function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Deep clone an object
 * Works for simple objects, not circular references
 * 
 * @param {Object} obj
 * @returns {Object}
 */
function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Check if two objects are deeply equal
 * Simple comparison, not for circular references
 * 
 * @param {Object} obj1
 * @param {Object} obj2
 * @returns {boolean}
 */
function deepEqual(obj1, obj2) {
  return JSON.stringify(obj1) === JSON.stringify(obj2);
}

/**
 * TODO: SECURITY: Add input validation functions
 * - Sanitize strings for injection attacks
 * - Validate email addresses
 * - Validate API keys format
 */

/**
 * TODO: PERFORMANCE: Add caching utilities
 * - Simple in-memory cache with TTL
 * - IndexedDB wrapper for larger data
 * - Cache invalidation strategies
 */
