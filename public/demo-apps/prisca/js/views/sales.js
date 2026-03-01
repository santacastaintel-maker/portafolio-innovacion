/* ========================================
   PRISCA .925 — View: Sales (Ventas)
   Owner panel — Spanish only
   ======================================== */

import { el, $, copyToClipboard } from '../utils/dom.js';
import { formatCurrency, formatTime } from '../utils/format.js';
import * as store from '../store.js';

export function render() {
    const container = $('#view-sales');
    const sales = store.getSales();
    const totalSales = store.getTotalSalesToday();
    const topSeller = store.getTopSeller();
    const clabe = store.getClabe();

    container.innerHTML = '';

    // ---- Header ----
    const header = el('header', { className: 'page-header', style: 'padding-top:var(--space-6)' },
        el('div', {},
            el('h1', { className: 'page-header__title', style: 'font-size:var(--fs-2xl)' }, 'Ventas'),
            el('p', { style: 'font-size:var(--fs-xs);color:var(--text-muted);text-transform:uppercase;letter-spacing:0.2em;margin-top:var(--space-1)' }, 'Panel de Control Premium')
        ),
        el('button', { className: 'btn btn-ghost btn-icon', style: 'border:1px solid var(--border-subtle)' },
            el('span', { className: 'material-symbols-outlined' }, 'calendar_month')
        )
    );

    // ---- Stats Row ----
    const statsRow = el('div', { className: 'stats-row' },
        el('div', { className: 'card' },
            el('span', { className: 'text-upper', style: 'font-size:0.9rem;color:var(--gold-primary);font-weight:700;display:block;margin-bottom:var(--space-2)' }, 'Ventas Hoy'),
            el('span', { style: 'font-size:var(--fs-xl);font-weight:700;display:block' }, formatCurrency(totalSales)),
            el('span', { style: 'font-size:var(--fs-xs);color:var(--success);display:block;margin-top:var(--space-1)' }, '↗ +12.5% vs ayer')
        ),
        el('div', { className: 'card' },
            el('span', { className: 'text-upper', style: 'font-size:0.9rem;color:var(--gold-primary);font-weight:700;display:block;margin-bottom:var(--space-2)' }, 'Top Vendedor'),
            el('div', { style: 'display:flex;align-items:center;gap:var(--space-3);margin-top:var(--space-2)' },
                el('div', { className: 'activity-item__avatar' },
                    el('span', { className: 'material-symbols-outlined' }, 'person')
                ),
                el('div', {},
                    el('p', { style: 'font-weight:700;font-size:var(--fs-base)' }, topSeller.name),
                    el('p', { style: 'font-size:var(--fs-xs);color:var(--text-secondary)' }, `${topSeller.count} artículos hoy`)
                )
            )
        )
    );

    // ---- CLABE Section ----
    const clabeSection = el('section', { style: 'margin-bottom:var(--space-8)' },
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between;margin-bottom:var(--space-3)' },
            el('div', { style: 'display:flex;align-items:center;gap:var(--space-2)' },
                el('span', { className: 'material-symbols-outlined', style: 'font-size:1.8rem;color:var(--success)' }, 'verified'),
                el('span', { className: 'text-upper', style: 'font-size:var(--fs-sm);font-weight:700;color:var(--text-secondary)' }, 'Información Bancaria')
            ),
            el('span', { className: 'badge badge--success', style: 'font-size:0.8rem' }, 'Oficial')
        ),
        el('div', { className: 'card clabe-card' },
            el('p', { style: 'font-size:var(--fs-xs);color:var(--text-muted);text-transform:uppercase;letter-spacing:0.15em;margin-bottom:var(--space-3);font-weight:600' }, 'Compartir CLABE Interbancaria'),
            el('div', { style: 'display:flex;align-items:center;justify-content:space-between' },
                el('p', { className: 'clabe-number' }, clabe),
                el('button', {
                    className: 'btn btn-gold btn-icon',
                    style: 'min-width:4.4rem',
                    onClick: () => copyToClipboard(clabe.replace(/\s/g, ''))
                },
                    el('span', { className: 'material-symbols-outlined', style: 'font-size:2rem' }, 'content_copy')
                )
            )
        )
    );

    // ---- Recent Activity ----
    const activityHeading = el('div', { className: 'section-heading' },
        el('h2', { className: 'section-heading__title' }, 'Actividad Reciente'),
        el('button', { className: 'section-heading__action' }, 'Ver Todo')
    );

    const activityList = el('div', { className: 'activity-list stagger-children' });
    sales.forEach(sale => {
        activityList.appendChild(createActivityItem(sale));
    });

    // ---- Social Section ----
    const socialHeading = el('p', {
        className: 'text-upper',
        style: 'font-size:var(--fs-xs);color:var(--text-muted);text-align:center;font-weight:600;margin-top:var(--space-8);margin-bottom:var(--space-4)'
    }, 'Compartir en Redes Sociales');

    const socialRow = el('div', { className: 'social-row', style: 'margin-bottom:var(--space-8)' },
        createSocialBtn('photo_camera', 'Insta', 'https://instagram.com'),
        createSocialBtn('groups', 'FB', 'https://facebook.com'),
        createSocialBtn('music_note', 'TikTok', 'https://tiktok.com'),
        createSocialBtn('mail', 'Email', 'mailto:'),
    );

    container.append(header, statsRow, clabeSection, activityHeading, activityList, socialHeading, socialRow);
}

function createActivityItem(sale) {
    const methodMap = {
        tarjeta: 'Tarjeta',
        transferencia: 'Transferencia',
        efectivo: 'Efectivo',
    };

    return el('div', { className: 'activity-item' },
        el('div', { className: 'activity-item__avatar' },
            el('span', { className: 'material-symbols-outlined' }, 'person'),
            el('div', {
                style: 'position:absolute;bottom:-2px;right:-2px;width:1.4rem;height:1.4rem;background:var(--gold-primary);border-radius:50%;border:2px solid var(--charcoal);display:flex;align-items:center;justify-content:center'
            },
                el('span', { className: 'material-symbols-outlined', style: 'font-size:0.8rem;color:var(--charcoal)' }, 'check')
            )
        ),
        el('div', { className: 'activity-item__info' },
            el('p', { className: 'activity-item__product' }, sale.product),
            el('p', { className: 'activity-item__seller' }, `${sale.seller} • ${formatTime(sale.timestamp)}`)
        ),
        el('div', { className: 'activity-item__amount' },
            el('p', { className: 'activity-item__price' }, `+${formatCurrency(sale.amount)}`),
            el('p', { className: 'activity-item__method' }, methodMap[sale.method] || sale.method)
        )
    );
}

function createSocialBtn(icon, label, url) {
    return el('a', {
        className: 'social-btn',
        href: url,
        target: '_blank',
        rel: 'noopener noreferrer'
    },
        el('span', { className: 'material-symbols-outlined' }, icon),
        el('span', { className: 'social-btn__label' }, label)
    );
}
