/* ========================================
   PRISCA .925 — Utility: Formatters
   ======================================== */

/**
 * Format a number as currency (MXN or USD)
 */
export function formatCurrency(amount, currency = 'MXN') {
    return new Intl.NumberFormat(currency === 'MXN' ? 'es-MX' : 'en-US', {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 2
    }).format(amount);
}

/**
 * Format a Date object to a localized date string
 */
export function formatDate(date) {
    return new Intl.DateTimeFormat('es-MX', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    }).format(new Date(date));
}

/**
 * Format a Date object to time string (12h)
 */
export function formatTime(date) {
    return new Intl.DateTimeFormat('es-MX', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    }).format(new Date(date));
}

/**
 * Generate a simple unique ID
 */
export function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}
