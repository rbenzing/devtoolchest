// ============================================
// DevToolChest - Shared Utilities
// Common functions used across all tools
// ============================================

const DevUtils = {
  // ==========================================
  // Clipboard Operations
  // ==========================================

  /**
   * Copy text to clipboard
   * @param {string} text - Text to copy
   * @param {HTMLElement} button - Optional button element to show feedback
   */
  copyToClipboard: async function(text, button = null) {
    try {
      await navigator.clipboard.writeText(text);
      this.showToast('Copied to clipboard!', 'success');

      if (button) {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.classList.add('btn--success');
        setTimeout(() => {
          button.textContent = originalText;
          button.classList.remove('btn--success');
        }, 2000);
      }

      return true;
    } catch (err) {
      console.error('Failed to copy:', err);
      this.showToast('Failed to copy to clipboard', 'error');
      return false;
    }
  },

  // ==========================================
  // File Operations
  // ==========================================

  /**
   * Download content as a file
   * @param {string} content - File content
   * @param {string} filename - Name of the file
   * @param {string} mimeType - MIME type (default: text/plain)
   */
  downloadFile: function(content, filename, mimeType = 'text/plain') {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    this.showToast(`Downloaded ${filename}`, 'success');
  },

  /**
   * Read file as text
   * @param {File} file - File object from input
   * @returns {Promise<string>}
   */
  readFileAsText: function(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  },

  /**
   * Read file as ArrayBuffer (for binary files)
   * @param {File} file - File object from input
   * @returns {Promise<ArrayBuffer>}
   */
  readFileAsArrayBuffer: function(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsArrayBuffer(file);
    });
  },

  /**
   * Read file as Data URL (for images, etc.)
   * @param {File} file - File object from input
   * @returns {Promise<string>}
   */
  readFileAsDataURL: function(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });
  },

  // ==========================================
  // Notifications / Toasts
  // ==========================================

  /**
   * Show a toast notification
   * @param {string} message - Message to display
   * @param {string} type - Type: 'success', 'error', 'warning', 'info'
   * @param {number} duration - Duration in ms (default: 3000)
   */
  showToast: function(message, type = 'info', duration = 3000) {
    // Remove existing toasts
    const existingToast = document.querySelector('.toast');
    if (existingToast) {
      existingToast.remove();
    }

    // Create toast element
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.textContent = message;

    // Add styles
    Object.assign(toast.style, {
      position: 'fixed',
      bottom: '2rem',
      right: '2rem',
      padding: 'var(--space-md) var(--space-lg)',
      backgroundColor: 'var(--bg-secondary)',
      color: 'var(--text-primary)',
      border: `2px solid var(--accent-${type === 'error' ? 'error' : type === 'success' ? 'success' : type === 'warning' ? 'warning' : 'info'})`,
      borderRadius: '6px',
      boxShadow: 'var(--shadow-lg)',
      zIndex: '9999',
      fontFamily: 'var(--font-mono)',
      fontSize: 'var(--font-size-sm)',
      maxWidth: '400px',
      animation: 'slideInRight 0.3s ease',
      fontWeight: '600'
    });

    document.body.appendChild(toast);

    // Auto-remove after duration
    setTimeout(() => {
      toast.style.animation = 'slideOutRight 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, duration);
  },

  // ==========================================
  // Encoding / Decoding
  // ==========================================

  /**
   * Encode string to Base64
   */
  encodeBase64: function(str) {
    return btoa(unescape(encodeURIComponent(str)));
  },

  /**
   * Decode Base64 to string
   */
  decodeBase64: function(str) {
    try {
      return decodeURIComponent(escape(atob(str)));
    } catch (e) {
      throw new Error('Invalid Base64 string');
    }
  },

  /**
   * Encode string to URL encoding
   */
  encodeURL: function(str) {
    return encodeURIComponent(str);
  },

  /**
   * Decode URL encoding
   */
  decodeURL: function(str) {
    try {
      return decodeURIComponent(str);
    } catch (e) {
      throw new Error('Invalid URL encoded string');
    }
  },

  /**
   * Convert string to hex
   */
  stringToHex: function(str) {
    return Array.from(str)
      .map(c => c.charCodeAt(0).toString(16).padStart(2, '0'))
      .join('');
  },

  /**
   * Convert hex to string
   */
  hexToString: function(hex) {
    const hexStr = hex.replace(/\s/g, '');
    let str = '';
    for (let i = 0; i < hexStr.length; i += 2) {
      str += String.fromCharCode(parseInt(hexStr.substr(i, 2), 16));
    }
    return str;
  },

  /**
   * Convert string to binary
   */
  stringToBinary: function(str) {
    return Array.from(str)
      .map(c => c.charCodeAt(0).toString(2).padStart(8, '0'))
      .join(' ');
  },

  /**
   * Convert binary to string
   */
  binaryToString: function(binary) {
    const binStr = binary.replace(/\s/g, '');
    let str = '';
    for (let i = 0; i < binStr.length; i += 8) {
      str += String.fromCharCode(parseInt(binStr.substr(i, 8), 2));
    }
    return str;
  },

  // ==========================================
  // Formatting
  // ==========================================

  /**
   * Format JSON with indentation
   */
  formatJSON: function(jsonString, indent = 2) {
    try {
      const parsed = JSON.parse(jsonString);
      return JSON.stringify(parsed, null, indent);
    } catch (e) {
      throw new Error('Invalid JSON: ' + e.message);
    }
  },

  /**
   * Minify JSON
   */
  minifyJSON: function(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      return JSON.stringify(parsed);
    } catch (e) {
      throw new Error('Invalid JSON: ' + e.message);
    }
  },

  /**
   * Format number with commas
   */
  formatNumber: function(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  },

  /**
   * Format bytes to human readable
   */
  formatBytes: function(bytes, decimals = 2) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const dm = decimals < 0 ? 0 : decimals;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];

    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
  },

  // ==========================================
  // Validation
  // ==========================================

  /**
   * Check if string is valid JSON
   */
  isValidJSON: function(str) {
    try {
      JSON.parse(str);
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Check if string is valid URL
   */
  isValidURL: function(str) {
    try {
      new URL(str);
      return true;
    } catch (e) {
      return false;
    }
  },

  /**
   * Check if string is valid email
   */
  isValidEmail: function(str) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(str);
  },

  // ==========================================
  // Hashing (using SubtleCrypto)
  // ==========================================

  /**
   * Generate hash using Web Crypto API
   * @param {string} algorithm - 'SHA-1', 'SHA-256', 'SHA-384', 'SHA-512'
   * @param {string} text - Text to hash
   * @returns {Promise<string>} Hex string
   */
  hash: async function(algorithm, text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest(algorithm, data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  },

  // ==========================================
  // Random Generation
  // ==========================================

  /**
   * Generate cryptographically secure random string
   * @param {number} length - Length of string
   * @param {string} charset - Character set to use
   */
  generateRandomString: function(length, charset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789') {
    const array = new Uint8Array(length);
    crypto.getRandomValues(array);

    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset[array[i] % charset.length];
    }
    return result;
  },

  /**
   * Generate UUID v4
   */
  generateUUID: function() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
      const r = crypto.getRandomValues(new Uint8Array(1))[0] % 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  },

  // ==========================================
  // Date/Time Utilities
  // ==========================================

  /**
   * Format Unix timestamp to readable date
   */
  formatTimestamp: function(timestamp, includeTime = true) {
    const date = new Date(timestamp);
    const options = {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      ...(includeTime && {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      })
    };
    return date.toLocaleString('en-US', options);
  },

  /**
   * Get relative time (e.g., "3 hours ago")
   */
  getRelativeTime: function(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;

    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);

    if (seconds < 60) return `${seconds}s ago`;
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 30) return `${days}d ago`;
    if (months < 12) return `${months}mo ago`;
    return `${years}y ago`;
  },

  // ==========================================
  // Debounce / Throttle
  // ==========================================

  /**
   * Debounce function
   */
  debounce: function(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  /**
   * Throttle function
   */
  throttle: function(func, limit) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        func.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  // ==========================================
  // DOM Utilities
  // ==========================================

  /**
   * Create element with attributes and children
   */
  createElement: function(tag, attributes = {}, children = []) {
    const element = document.createElement(tag);

    Object.keys(attributes).forEach(key => {
      if (key === 'className') {
        element.className = attributes[key];
      } else if (key === 'style' && typeof attributes[key] === 'object') {
        Object.assign(element.style, attributes[key]);
      } else {
        element.setAttribute(key, attributes[key]);
      }
    });

    children.forEach(child => {
      if (typeof child === 'string') {
        element.appendChild(document.createTextNode(child));
      } else if (child instanceof HTMLElement) {
        element.appendChild(child);
      }
    });

    return element;
  },

  /**
   * Clear all children from element
   */
  clearElement: function(element) {
    while (element.firstChild) {
      element.removeChild(element.firstChild);
    }
  }
};

// Add slide animations to head if not already present
if (!document.querySelector('#devutils-animations')) {
  const style = document.createElement('style');
  style.id = 'devutils-animations';
  style.textContent = `
    @keyframes slideInRight {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    @keyframes slideOutRight {
      from {
        transform: translateX(0);
        opacity: 1;
      }
      to {
        transform: translateX(100%);
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}

// Export for use in tools
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DevUtils;
}
