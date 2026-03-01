/* ========================================
   PRISCA .925 — App Entry Point / Router
   ======================================== */

import { $, $$ } from './utils/dom.js';
import { initLang } from './i18n.js';
import { loadState } from './store.js';
import * as dashboard from './views/dashboard.js';
import * as inventory from './views/inventory.js';
import * as sales from './views/sales.js';
import * as chatbot from './views/chatbot.js';

const views = {
    dashboard: dashboard,
    inventory: inventory,
    sales: sales,
    chat: chatbot,
};

let currentView = 'dashboard';

/**
 * Navigate to a view
 */
function navigateTo(viewName) {
    if (!views[viewName]) return;

    currentView = viewName;
    window.location.hash = viewName;

    // Hide all views
    $$('.view').forEach(v => v.classList.remove('is-active'));

    // Show target view
    const target = $(`#view-${viewName}`);
    if (target) {
        target.classList.add('is-active');
    }

    // Update nav
    $$('.nav-item').forEach(item => {
        item.classList.toggle('is-active', item.dataset.view === viewName);
    });

    // Render the view
    views[viewName].render();
}

/**
 * Initialize the app
 */
function init() {
    // Load persisted state
    loadState();

    // Init language
    initLang();

    // Set up navigation
    $$('.nav-item').forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navigateTo(item.dataset.view);
        });
    });

    // Handle hash navigation
    const hash = window.location.hash.slice(1);
    const startView = views[hash] ? hash : 'dashboard';

    // Navigate to initial view
    navigateTo(startView);
}

// Listen for hash changes
window.addEventListener('hashchange', () => {
    const hash = window.location.hash.slice(1);
    if (hash && views[hash] && hash !== currentView) {
        navigateTo(hash);
    }
});

// Start
document.addEventListener('DOMContentLoaded', init);
