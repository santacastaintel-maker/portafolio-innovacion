/* ========================================
   PRISCA .925 — View: Inventory (Bóveda)
   Translatable (ES/EN)
   ======================================== */

import { el, $, showToast } from '../utils/dom.js';
import { t, getLang, setLang } from '../i18n.js';
import * as store from '../store.js';

let currentCategory = 'todo';
let searchQuery = '';

export function render() {
    const container = $('#view-inventory');
    const metals = store.getMetals();
    const products = store.getInventory(currentCategory, searchQuery);

    container.innerHTML = '';

    // ---- Header ----
    const header = el('header', { className: 'page-header' },
        el('div', { className: 'page-header__brand' },
            el('span', { className: 'page-header__subtitle' }, t('inventory_subtitle')),
            el('h1', { className: 'page-header__title' }, t('inventory_title'))
        ),
        el('div', { style: 'display:flex;align-items:center;gap:var(--space-3)' },
            createLangToggle(),
            el('div', { className: 'page-header__avatar' },
                el('span', { className: 'material-symbols-outlined' }, 'account_circle')
            )
        )
    );

    // ---- Metal Bar ----
    const metalBar = el('div', { className: 'metal-bar', style: 'margin-bottom:var(--space-5)' },
        createMetalChip(t('silver_925'), `$${metals.silver.price}`, metals.silver.change),
        createMetalChip(t('gold_24k'), `$${metals.gold.price.toLocaleString()}`, metals.gold.change),
    );

    // ---- Search ----
    const searchWrapper = el('div', { className: 'search-wrapper', style: 'margin-bottom:var(--space-4)' },
        el('span', { className: 'material-symbols-outlined' }, 'search'),
        el('input', {
            className: 'input-field',
            type: 'text',
            placeholder: t('search_placeholder'),
            value: searchQuery,
            id: 'inventory-search'
        })
    );

    const searchInput = searchWrapper.querySelector('#inventory-search');
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        render();
    });
    // Restore focus after re-render if searching
    if (searchQuery) {
        requestAnimationFrame(() => {
            const inp = $('#inventory-search');
            if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
        });
    }

    // ---- Category Filters ----
    const categories = [
        { key: 'todo', label: t('cat_all') },
        { key: 'anillos', label: t('cat_rings') },
        { key: 'cadenas', label: t('cat_chains') },
        { key: 'brazaletes', label: t('cat_bracelets') },
        { key: 'dijes', label: t('cat_charms') },
        { key: 'aretes', label: t('cat_earrings') },
    ];

    const filterRow = el('div', { className: 'filter-row hide-scrollbar' });
    categories.forEach(cat => {
        filterRow.appendChild(
            el('button', {
                className: `pill ${currentCategory === cat.key ? 'pill--active' : ''}`,
                onClick: () => { currentCategory = cat.key; render(); }
            }, cat.label)
        );
    });

    // ---- Section Title ----
    const sectionTitle = el('div', { className: 'section-heading' },
        el('h2', { style: 'font-size:var(--fs-sm);text-transform:uppercase;letter-spacing:0.2em;color:var(--text-secondary);font-weight:700' },
            `${t('signature_collection')}  (${products.length})`
        ),
        el('button', { className: 'section-heading__action', style: 'display:flex;align-items:center;gap:var(--space-1)' },
            t('filter_btn'),
            el('span', { className: 'material-symbols-outlined', style: 'font-size:1.6rem' }, 'tune')
        )
    );

    // ---- Product Grid ----
    const grid = el('div', { className: 'product-grid stagger-children' });
    products.forEach(product => {
        grid.appendChild(createProductCard(product));
    });

    // ---- FAB ----
    const fab = el('button', {
        className: 'fab',
        onClick: openAddProductModal
    },
        el('span', { className: 'material-symbols-outlined' }, 'add')
    );

    container.append(header, metalBar, searchWrapper, filterRow, sectionTitle, grid, fab);
}

function createMetalChip(label, value, change) {
    const isUp = change >= 0;
    return el('div', { className: 'metal-price' },
        el('span', { className: 'metal-price__label' }, label),
        el('span', { className: 'metal-price__value' },
            `${value} `,
            el('span', { className: `metal-price__change metal-price__change--${isUp ? 'up' : 'down'}` },
                `${isUp ? '+' : ''}${change}%`)
        )
    );
}

function createLangToggle() {
    const lang = getLang();
    return el('div', { className: 'lang-toggle' },
        el('button', {
            className: `lang-toggle__btn ${lang === 'es' ? 'is-active' : ''}`,
            onClick: () => { setLang('es'); render(); }
        }, 'ES'),
        el('button', {
            className: `lang-toggle__btn ${lang === 'en' ? 'is-active' : ''}`,
            onClick: () => { setLang('en'); render(); }
        }, 'EN')
    );
}

function createProductCard(product) {
    const isOut = product.stock === 0;
    const stockLevel = product.stock === 0 ? 'out' : product.stock <= 3 ? 'low' : 'ok';

    // Image or placeholder
    let imageContent;
    if (product.image) {
        imageContent = el('div', { className: 'product-card__image' },
            el('img', { src: product.image, alt: product.name })
        );
    } else {
        imageContent = el('div', { className: 'product-card__image' },
            el('div', { className: 'product-card__placeholder' },
                el('span', { className: 'material-symbols-outlined' }, 'auto_awesome'),
                el('span', {}, t('photos_on_social'))
            )
        );
    }

    // SKU badge
    const skuBadge = el('span', { className: 'product-card__sku badge badge--gold' }, `SKU: ${product.sku}`);
    imageContent.appendChild(skuBadge);

    // Out badge
    if (isOut) {
        const outBadge = el('span', { className: 'product-card__out-badge badge badge--danger', style: 'font-size:var(--fs-sm);padding:var(--space-1) var(--space-3)' }, t('out_of_stock'));
        imageContent.appendChild(outBadge);
    }

    const card = el('div', { className: `product-card ${isOut ? 'is-out-of-stock' : ''}` },
        imageContent,
        el('div', { className: 'product-card__body' },
            el('h3', { className: 'product-card__name' }, product.name),
            el('div', { className: 'product-card__stock' },
                el('span', {}, `${t('stock_label')}: ${product.stock}`),
                el('span', { className: `stock-indicator stock-indicator--${stockLevel}` })
            ),
            el('div', { className: 'product-card__actions' },
                el('button', {
                    className: 'btn btn-outline btn-sm btn-block',
                    onClick: () => {
                        store.updateStock(product.id, 1);
                        render();
                    }
                },
                    el('span', { className: 'material-symbols-outlined', style: 'font-size:1.4rem' }, 'add'),
                    ` ${t('add_stock')}`
                ),
                el('button', {
                    className: 'btn btn-ghost btn-sm btn-block',
                    onClick: () => {
                        if (product.stock > 0) {
                            store.updateStock(product.id, -1);
                            render();
                        }
                    }
                },
                    el('span', { className: 'material-symbols-outlined', style: 'font-size:1.4rem' }, 'remove'),
                    ` ${t('remove_stock')}`
                )
            )
        )
    );

    return card;
}

function openAddProductModal() {
    const overlay = $('#modal-overlay');
    const modal = overlay.querySelector('.modal');

    modal.innerHTML = '';

    const header = el('div', { className: 'modal-header' },
        el('h2', { className: 'modal-title' }, t('add_product')),
        el('button', {
            className: 'btn btn-ghost btn-icon',
            onClick: closeModal
        },
            el('span', { className: 'material-symbols-outlined' }, 'close')
        )
    );

    const nameInput = el('input', { className: 'input-field', type: 'text', placeholder: t('product_name'), id: 'new-product-name' });
    const skuInput = el('input', { className: 'input-field', type: 'text', placeholder: t('product_sku'), id: 'new-product-sku' });

    const catSelect = el('select', { className: 'input-field', id: 'new-product-cat' });
    ['anillos', 'cadenas', 'brazaletes', 'dijes', 'aretes'].forEach(cat => {
        catSelect.appendChild(el('option', { value: cat }, cat.charAt(0).toUpperCase() + cat.slice(1)));
    });

    const stockInput = el('input', { className: 'input-field', type: 'number', placeholder: t('product_stock'), value: '1', id: 'new-product-stock', min: '0' });
    const priceInput = el('input', { className: 'input-field', type: 'number', placeholder: t('product_price'), id: 'new-product-price', min: '0', step: '0.01' });

    const saveBtn = el('button', {
        className: 'btn btn-gold btn-block btn-lg',
        style: 'margin-top:var(--space-4)',
        onClick: () => {
            const name = nameInput.value.trim();
            if (!name) {
                showToast(t('empty_task_error'), 'error');
                return;
            }
            store.addProduct({
                name,
                sku: skuInput.value.trim() || undefined,
                category: catSelect.value,
                stock: stockInput.value,
                price: priceInput.value,
            });
            closeModal();
            render();
            showToast('Producto agregado', 'success');
        }
    }, t('save'));

    const cancelBtn = el('button', {
        className: 'btn btn-ghost btn-block',
        style: 'margin-top:var(--space-2)',
        onClick: closeModal
    }, t('cancel'));

    modal.append(
        header,
        el('div', { className: 'form-group' }, el('label', { className: 'form-label' }, t('product_name')), nameInput),
        el('div', { className: 'form-group' }, el('label', { className: 'form-label' }, t('product_sku')), skuInput),
        el('div', { className: 'form-group' }, el('label', { className: 'form-label' }, t('product_category')), catSelect),
        el('div', { style: 'display:grid;grid-template-columns:1fr 1fr;gap:var(--space-4)' },
            el('div', { className: 'form-group' }, el('label', { className: 'form-label' }, t('product_stock')), stockInput),
            el('div', { className: 'form-group' }, el('label', { className: 'form-label' }, t('product_price')), priceInput)
        ),
        saveBtn,
        cancelBtn
    );

    overlay.classList.add('is-active');
}

function closeModal() {
    const overlay = $('#modal-overlay');
    overlay.classList.remove('is-active');
}
