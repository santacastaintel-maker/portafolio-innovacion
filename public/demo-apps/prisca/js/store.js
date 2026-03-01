/* ========================================
   PRISCA .925 — Store (State + localStorage)
   ======================================== */

import { generateId } from './utils/format.js';
import { CHATBOT_API_KEY, METALS_API_KEY } from './env.js';

const STORAGE_KEY = 'prisca925_data';

// ---- Default demo data ----
const defaultData = {
    inventory: [
        { id: 'p1', sku: 'LUNA-01', name: 'Luna Signet .925', category: 'anillos', stock: 14, price: 850, image: '' },
        { id: 'p2', sku: 'ROYAL-01', name: 'Esclava Royal', category: 'brazaletes', stock: 2, price: 2400, image: '' },
        { id: 'p3', sku: 'MIAMI-01', name: 'Miami Cuban', category: 'cadenas', stock: 8, price: 3200, image: '' },
        { id: 'p4', sku: 'AURA-01', name: 'Aura Thin', category: 'anillos', stock: 0, price: 650, image: '' },
        { id: 'p5', sku: 'TAXCO-01', name: 'Taxco Heritage', category: 'dijes', stock: 5, price: 480, image: '' },
        { id: 'p6', sku: 'SERP-01', name: 'Serpiente Azteca', category: 'cadenas', stock: 3, price: 4100, image: '' },
        { id: 'p7', sku: 'HOJA-01', name: 'Hojas de Plata', category: 'aretes', stock: 10, price: 520, image: '' },
        { id: 'p8', sku: 'ECLIPSE-01', name: 'Eclipse Cuff', category: 'brazaletes', stock: 1, price: 1800, image: '' },
    ],

    tasks: [
        { id: 't1', title: 'Revisar pedido #402 (Anillo Personalizado)', priority: 'alta', status: 'completed', category: 'pedidos' },
        { id: 't2', title: 'Reabastecer kits de limpieza ultrasónica', priority: 'media', status: 'pending', category: 'inventario' },
        { id: 't3', title: 'Confirmar envío de plata #928', priority: 'alta', status: 'completed', category: 'envíos' },
        { id: 't4', title: 'Actualizar precios colección verano', priority: 'media', status: 'pending', category: 'precios' },
    ],

    sales: [
        { id: 's1', product: 'Anillo de Plata .925', seller: 'Marcus T.', amount: 340, method: 'tarjeta', timestamp: Date.now() - 3600000 },
        { id: 's2', product: 'Cadena Eslabones', seller: 'Sofia R.', amount: 1250, method: 'transferencia', timestamp: Date.now() - 7200000 },
        { id: 's3', product: 'Dije Taxco Heritage', seller: 'Sofia R.', amount: 480, method: 'efectivo', timestamp: Date.now() - 10800000 },
        { id: 's4', product: 'Esclava Royal', seller: 'Marcus T.', amount: 2400, method: 'transferencia', timestamp: Date.now() - 14400000 },
        { id: 's5', product: 'Luna Signet .925', seller: 'Ana L.', amount: 850, method: 'tarjeta', timestamp: Date.now() - 18000000 },
    ],

    settings: {
        lang: 'es',
        clabe: '012 180 001234 5678 90',
        ownerName: 'Prisca',
        chatbot_api_key: CHATBOT_API_KEY,
        metals_api_key: METALS_API_KEY,
        usdToMxn: 17.50, // Static fallback
    },

    metals: {
        silver: { price: 24.82, change: 1.24, lastUpdated: Date.now() },
        gold: { price: 2042.10, change: -0.15, lastUpdated: Date.now() },
        platinum: { price: 921.45, change: 0.42, lastUpdated: Date.now() },
    }
};

// ---- State ----
let state = null;

/**
 * Load state from localStorage or use defaults
 */
export function loadState() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
            state = JSON.parse(saved);
            // Merge in any new default keys that might not exist in old saves
            for (const key of Object.keys(defaultData)) {
                if (!(key in state)) {
                    state[key] = defaultData[key];
                }
            }
        } else {
            state = JSON.parse(JSON.stringify(defaultData));
        }
    } catch {
        state = JSON.parse(JSON.stringify(defaultData));
    }
    return state;
}

/**
 * Save current state to localStorage
 */
function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

/**
 * Get current state
 */
export function getState() {
    return state;
}

// ========== INVENTORY ==========

export function getInventory(category = null, search = '') {
    let items = state.inventory;
    if (category && category !== 'todo') {
        items = items.filter(p => p.category === category);
    }
    if (search) {
        const q = search.toLowerCase();
        items = items.filter(p =>
            p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)
        );
    }
    return items;
}

export function addProduct(product) {
    const newProduct = {
        id: generateId(),
        sku: product.sku || `SKU-${Date.now()}`,
        name: product.name,
        category: product.category || 'anillos',
        stock: parseInt(product.stock) || 0,
        price: parseFloat(product.price) || 0,
        image: product.image || '',
    };
    state.inventory.push(newProduct);
    save();
    return newProduct;
}

export function updateStock(productId, delta) {
    const product = state.inventory.find(p => p.id === productId);
    if (product) {
        product.stock = Math.max(0, product.stock + delta);
        save();
    }
    return product;
}

export function deleteProduct(productId) {
    state.inventory = state.inventory.filter(p => p.id !== productId);
    save();
}

// ========== TASKS ==========

export function getTasks(filter = 'todas') {
    if (filter === 'completadas') return state.tasks.filter(t => t.status === 'completed');
    if (filter === 'pendientes') return state.tasks.filter(t => t.status === 'pending');
    return state.tasks;
}

export function addTask(title) {
    if (!title || !title.trim()) return null;
    const task = {
        id: generateId(),
        title: title.trim(),
        priority: 'media',
        status: 'pending',
        category: 'general',
    };
    state.tasks.unshift(task);
    save();
    return task;
}

export function toggleTask(taskId) {
    const task = state.tasks.find(t => t.id === taskId);
    if (task) {
        task.status = task.status === 'completed' ? 'pending' : 'completed';
        save();
    }
    return task;
}

export function deleteTask(taskId) {
    state.tasks = state.tasks.filter(t => t.id !== taskId);
    save();
}

// ========== SALES ==========

export function getSales() {
    return state.sales;
}

export function getTotalSalesToday() {
    return state.sales.reduce((sum, s) => sum + s.amount, 0);
}

export function getTopSeller() {
    const sellerMap = {};
    for (const sale of state.sales) {
        sellerMap[sale.seller] = (sellerMap[sale.seller] || 0) + 1;
    }
    let top = { name: '-', count: 0 };
    for (const [name, count] of Object.entries(sellerMap)) {
        if (count > top.count) top = { name, count };
    }
    return top;
}

export function addSale(sale) {
    const newSale = {
        id: generateId(),
        product: sale.product,
        seller: sale.seller,
        amount: parseFloat(sale.amount) || 0,
        method: sale.method || 'efectivo',
        timestamp: Date.now(),
    };
    state.sales.unshift(newSale);
    save();
    return newSale;
}

// ========== SETTINGS ==========

export function getSettings() {
    return state.settings;
}

export function getClabe() {
    return state.settings.clabe;
}

export function updateSettings(newSettings) {
    state.settings = { ...state.settings, ...newSettings };
    save();
}

// ========== METALS ==========
/**
 * Fetch real-time metal prices from GoldAPI.io
 */
export async function syncMetals() {
    const apiKey = state.settings.metals_api_key;
    if (!apiKey) return { success: false, error: 'No API Key' };

    try {
        const fetchMeta = async (symbol, curr = 'USD') => {
            const res = await fetch(`https://www.goldapi.io/api/${symbol}/${curr}`, {
                headers: { 'x-access-token': apiKey }
            });
            if (!res.ok) throw new Error(`Error fetching ${symbol} in ${curr}`);
            return res.json();
        };

        const [silverUSD, silverMXN, goldUSD] = await Promise.all([
            fetchMeta('XAG', 'USD'),
            fetchMeta('XAG', 'MXN'),
            fetchMeta('XAU', 'USD')
        ]);

        state.metals.silver = {
            price: silverUSD.price,
            mxnPrice: silverMXN.price,
            change: silverUSD.chp,
            lastUpdated: Date.now()
        };
        state.metals.gold = {
            price: goldUSD.price,
            change: goldUSD.chp,
            lastUpdated: Date.now()
        };

        save();
        return { success: true };
    } catch (error) {
        console.error('Metals API Error:', error);
        return { success: false, error: error.message };
    }
}

export function getMetals() {
    return state.metals;
}
