/* ========================================
   PRISCA .925 — Utility: DOM Helpers
   ======================================== */

/**
 * Create an HTML element with attributes and children.
 * @param {string} tag
 * @param {Object} attrs
 * @param  {...(string|Node)} children
 * @returns {HTMLElement}
 */
export function el(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);

  for (const [key, value] of Object.entries(attrs)) {
    if (key === 'className') {
      element.className = value;
    } else if (key === 'dataset') {
      for (const [dKey, dVal] of Object.entries(value)) {
        element.dataset[dKey] = dVal;
      }
    } else if (key.startsWith('on') && typeof value === 'function') {
      element.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'innerHTML') {
      element.innerHTML = value;
    } else {
      element.setAttribute(key, value);
    }
  }

  for (const child of children) {
    if (typeof child === 'string' || typeof child === 'number') {
      element.appendChild(document.createTextNode(String(child)));
    } else if (child instanceof Node) {
      element.appendChild(child);
    }
  }

  return element;
}

/**
 * Get element by id shorthand
 */
export function $(selector) {
  return document.querySelector(selector);
}

/**
 * Get all elements by selector
 */
export function $$(selector) {
  return document.querySelectorAll(selector);
}

/**
 * Show a DOM-based toast notification
 */
let toastContainer = null;

export function showToast(message, type = 'info', duration = 3000) {
  if (!toastContainer) {
    toastContainer = document.getElementById('toast-container');
  }

  const toast = el('div', { className: `toast toast--${type}` },
    el('span', { className: 'material-symbols-outlined', style: 'font-size:1.8rem' },
      type === 'success' ? 'check_circle' : type === 'error' ? 'error' : 'info'
    ),
    message
  );

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, duration);
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast('Copiado al portapapeles', 'success');
  } catch {
    showToast('Error al copiar', 'error');
  }
}
