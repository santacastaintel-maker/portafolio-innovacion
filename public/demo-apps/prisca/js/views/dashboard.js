/* ========================================
   PRISCA .925 — View: Dashboard (Panel de la Dueña)
   Always renders in Spanish — owner-only view.
   ======================================== */

import { el, $, showToast, copyToClipboard } from '../utils/dom.js';
import { formatCurrency } from '../utils/format.js';
import * as store from '../store.js';

let currentFilter = 'todas';

export function render() {
    const container = $('#view-dashboard');
    const state = store.getState();
    const metals = store.getMetals();
    const totalSales = store.getTotalSalesToday();
    const tasks = store.getTasks(currentFilter);
    const pendingCount = store.getTasks('pendientes').length;

    container.innerHTML = '';

    // ---- Header ----
    const header = el('header', { className: 'page-header' },
        el('div', { className: 'page-header__brand' },
            el('span', { className: 'page-header__subtitle' }, 'Atelier de Lujo'),
            el('h1', { className: 'page-header__title' }, 'PRISCA .925')
        ),
        el('div', { className: 'page-header__avatar' },
            el('span', { className: 'material-symbols-outlined' }, 'account_circle')
        )
    );

    // ---- Metal Prices ----
    const metalBar = el('div', { className: 'metal-bar', style: 'margin-bottom:var(--space-5)' },
        createMetalChip('Plata .925', metals.silver),
        createMetalChip('Oro 24K', metals.gold),
    );

    // ---- Sales Card ----
    const salesCard = el('div', { className: 'card card--gold', style: 'margin-bottom:var(--space-5)' },
        el('div', { style: 'display:flex;justify-content:space-between;align-items:flex-start' },
            el('div', {},
                el('span', { className: 'text-upper', style: 'font-size:var(--fs-xs);color:var(--gold-primary);font-weight:700;display:block;margin-bottom:var(--space-2)' }, 'Ventas de Hoy'),
                el('span', { style: 'font-size:var(--fs-2xl);font-weight:700;display:block' }, formatCurrency(totalSales)),
                el('div', { style: 'display:flex;gap:var(--space-3);align-items:center;margin-top:var(--space-2)' },
                    el('span', { className: 'badge badge--gold' }, `${state.sales.length} Pedidos`),
                    el('span', { className: 'text-muted', style: 'font-size:var(--fs-xs)' }, 'Actualizado hace 2 min')
                )
            ),
            el('span', { className: 'material-symbols-outlined', style: 'font-size:2.8rem;color:var(--gold-primary);opacity:0.3' }, 'bar_chart')
        )
    );

    // ---- Share CLABE ----
    const clabeBtn = el('button', {
        className: 'btn btn-gold btn-block btn-lg',
        style: 'margin-bottom:var(--space-5)',
        onClick: () => copyToClipboard(store.getClabe())
    },
        el('span', { className: 'material-symbols-outlined' }, 'account_balance_wallet'),
        'Compartir CLABE Oficial'
    );

    // ---- Social Small Buttons ----
    const socialSmall = el('div', { style: 'display:flex;justify-content:space-between;gap:var(--space-3);margin-bottom:var(--space-8)' },
        createSmallSocialBtn('photo_camera', 'Foto'),
        createSmallSocialBtn('play_circle', 'Video'),
        createSmallSocialBtn('chat', 'Mensaje'),
    );

    // ---- Tasks Section ----
    const tasksHeading = el('div', { className: 'section-heading' },
        el('h2', { className: 'section-heading__title' }, 'Tareas Pendientes'),
        el('span', { className: 'section-heading__action' }, `${pendingCount} por revisar`)
    );

    // Task Filters
    const taskFilters = el('div', { className: 'filter-row' },
        createFilterPill('Todas', 'todas'),
        createFilterPill('Completadas', 'completadas'),
        createFilterPill('Pendientes', 'pendientes'),
    );

    // Task Input
    const taskInput = el('input', {
        className: 'input-field',
        type: 'text',
        placeholder: 'Nueva tarea...',
        id: 'task-input',
        style: 'margin-bottom:var(--space-4)'
    });

    taskInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleAddTask();
    });

    const addTaskBtn = el('button', {
        className: 'btn btn-outline btn-block btn-sm',
        style: 'margin-bottom:var(--space-5)',
        onClick: handleAddTask
    },
        el('span', { className: 'material-symbols-outlined', style: 'font-size:1.6rem' }, 'add'),
        'Agregar Tarea'
    );

    // Task List
    const taskList = el('div', { className: 'task-list stagger-children' });
    tasks.forEach(task => {
        taskList.appendChild(createTaskItem(task));
    });

    // ---- Config Section ----
    const configHeading = el('div', { className: 'section-heading', style: 'margin-top:var(--space-8)' },
        el('h2', { className: 'section-heading__title' }, 'Configuración Global')
    );

    const chatbotKeyInput = el('input', {
        className: 'input-field',
        type: 'password',
        placeholder: 'OpenAI API Key (sk-...)',
        value: state.settings.chatbot_api_key || '',
        id: 'api-key-input',
        style: 'margin-bottom:var(--space-4)'
    });

    const metalsKeyInput = el('input', {
        className: 'input-field',
        type: 'password',
        placeholder: 'GoldAPI.io Key (goldapi-...)',
        value: state.settings.metals_api_key || '',
        id: 'metals-key-input',
        style: 'margin-bottom:var(--space-4)'
    });

    const saveKeysBtn = el('button', {
        className: 'btn btn-outline btn-block btn-sm',
        style: 'margin-bottom:var(--space-5)',
        onClick: () => {
            const chatKey = $('#api-key-input').value.trim();
            const metalKey = $('#metals-key-input').value.trim();
            store.updateSettings({
                chatbot_api_key: chatKey,
                metals_api_key: metalKey
            });
            showToast('Configuración guardada', 'success');
        }
    }, 'Guardar Configuración');

    const syncMetalsBtn = el('button', {
        className: 'btn btn-ghost btn-block btn-sm',
        style: 'margin-bottom:var(--space-10); border: 1px dashed var(--border-gold)',
        onClick: async () => {
            showToast('Sincronizando precios...', 'info');
            const result = await store.syncMetals();
            if (result.success) {
                render();
                showToast('Precios actualizados', 'success');
            } else {
                showToast(`Error: ${result.error}`, 'error');
            }
        }
    }, 'Sincronizar Metales Ahora');

    // ---- Assemble ----
    container.append(header, metalBar, salesCard, clabeBtn, socialSmall, tasksHeading, taskFilters, taskInput, addTaskBtn, taskList, configHeading, chatbotKeyInput, metalsKeyInput, saveKeysBtn, syncMetalsBtn);
}

function handleAddTask() {
    const input = $('#task-input');
    const title = input.value.trim();
    if (!title) {
        showToast('Escribe el nombre de la tarea', 'error');
        input.focus();
        return;
    }
    store.addTask(title);
    input.value = '';
    render();
    showToast('Tarea agregada', 'success');
}

function createMetalChip(label, metal) {
    const isUp = metal.change >= 0;
    const mxnLabel = metal.mxnPrice ? el('div', { style: 'font-size:0.9rem;opacity:0.6;font-weight:400' }, `≈ $${metal.mxnPrice.toFixed(2)} MXN`) : '';

    return el('div', { className: 'metal-price' },
        el('div', { style: 'flex:1' },
            el('span', { className: 'metal-price__label' }, label),
            el('span', { className: 'metal-price__value' },
                `$${metal.price.toLocaleString()} USD `,
                el('span', { className: `metal-price__change metal-price__change--${isUp ? 'up' : 'down'}`, style: 'font-size:var(--fs-xs)' },
                    `${isUp ? '↑' : '↓'}`)
            ),
            mxnLabel
        )
    );
}

function createSmallSocialBtn(icon, label) {
    return el('button', { className: 'btn btn-outline', style: 'flex:1' },
        el('span', { className: 'material-symbols-outlined', style: 'font-size:2rem' }, icon)
    );
}

function createFilterPill(label, filter) {
    const pill = el('button', {
        className: `pill ${currentFilter === filter ? 'pill--active' : ''}`,
        onClick: () => {
            currentFilter = filter;
            render();
        }
    }, label);
    return pill;
}

function createTaskItem(task) {
    const isCompleted = task.status === 'completed';

    const checkBtn = el('button', {
        className: `task-check ${isCompleted ? 'is-checked' : ''}`,
        onClick: () => {
            store.toggleTask(task.id);
            render();
        }
    },
        isCompleted ? el('span', { className: 'material-symbols-outlined' }, 'check') : ''
    );

    const deleteBtn = el('button', {
        className: 'btn btn-ghost btn-sm',
        style: 'color:var(--danger);opacity:0.6',
        onClick: () => {
            store.deleteTask(task.id);
            render();
            showToast('Tarea eliminada', 'info');
        }
    },
        el('span', { className: 'material-symbols-outlined', style: 'font-size:1.6rem' }, 'delete')
    );

    const priorityBadge = task.priority === 'alta'
        ? el('span', { className: 'badge badge--danger', style: 'font-size:0.9rem' }, 'Prioridad Alta')
        : el('span', { className: 'badge badge--gold', style: 'font-size:0.9rem' }, task.category || 'General');

    const item = el('div', { className: `task-item ${isCompleted ? 'is-completed' : ''}` },
        checkBtn,
        el('div', { className: 'task-item__content' },
            el('p', { className: 'task-item__title' }, task.title),
            el('div', { className: 'task-item__meta' },
                priorityBadge,
                el('span', { style: 'font-size:0.9rem;color:var(--text-muted);text-transform:uppercase;letter-spacing:0.08em' }, 'Fotos en nuestras redes')
            )
        ),
        deleteBtn
    );

    return item;
}
