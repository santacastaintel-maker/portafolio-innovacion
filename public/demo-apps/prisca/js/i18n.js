/* ========================================
   PRISCA .925 — Internationalization (i18n)
   ======================================== */

const translations = {
    es: {
        // Navigation
        nav_panel: 'Panel',
        nav_inventory: 'Bóveda',
        nav_sales: 'Ventas',
        nav_chat: 'Chat',

        // Dashboard
        dashboard_subtitle: 'Atelier de Lujo',
        dashboard_title: 'PRISCA .925',
        sales_today: 'Ventas de Hoy',
        orders: 'Pedidos',
        updated_ago: 'Actualizado hace',
        minutes: 'min',
        share_clabe: 'Compartir CLABE Oficial',
        pending_tasks: 'Tareas Pendientes',
        to_review: 'por revisar',
        filter_all: 'Todas',
        filter_completed: 'Completadas',
        filter_pending: 'Pendientes',
        add_task: 'Nueva tarea...',
        add_task_btn: 'Agregar',
        priority_high: 'Prioridad Alta',
        completed: 'Completada',
        delete_task: 'Eliminar',
        photos_on_social: 'Fotos en nuestras redes',

        // Inventory
        inventory_title: 'PRISCA .925',
        inventory_subtitle: 'Panel de Control',
        search_placeholder: 'Buscar por SKU o nombre...',
        cat_all: 'Todo',
        cat_rings: 'Anillos',
        cat_chains: 'Cadenas',
        cat_bracelets: 'Brazaletes',
        cat_charms: 'Dijes',
        cat_earrings: 'Aretes',
        signature_collection: 'Colección Signature',
        filter_btn: 'Filtrar',
        add_stock: 'Agregar',
        remove_stock: 'Quitar',
        out_of_stock: 'Agotado',
        stock_label: 'Stock',
        add_product: 'Nuevo Producto',
        product_name: 'Nombre del producto',
        product_sku: 'SKU',
        product_category: 'Categoría',
        product_stock: 'Stock inicial',
        product_price: 'Precio',
        save: 'Guardar',
        cancel: 'Cancelar',

        // Sales
        sales_title: 'Ventas',
        sales_subtitle: 'Panel de Control Premium',
        top_seller: 'Top Vendedor',
        items_today: 'artículos hoy',
        vs_yesterday: 'vs ayer',
        bank_info: 'Información Bancaria',
        official: 'Oficial',
        share_clabe_inter: 'Compartir CLABE Interbancaria',
        recent_activity: 'Actividad Reciente',
        see_all: 'Ver Todo',
        share_social: 'Compartir en Redes Sociales',
        transfer: 'Transferencia',
        card_payment: 'Tarjeta',
        cash: 'Efectivo',

        // Chat
        chat_title: 'PRISCA .925',
        chat_status: 'Asistente en Línea',
        chat_welcome: 'Bienvenido',
        chat_welcome_sub: 'Experto en joyería de plata .925 y atención personalizada.',
        chat_greeting: '¡Hola! Soy tu asistente de PRISCA .925. ¿En qué puedo ayudarte hoy? Puedo mostrarte nuestro catálogo, precios del metal o rastrear tu pedido.',
        chat_input_placeholder: 'Escribe un mensaje...',
        chat_catalog: 'Catálogo PDF',
        chat_track: 'Rastrear Pedido',
        chat_locations: 'Ubicaciones',
        market_silver: 'Mercado: Plata .925',

        // Metals
        silver_925: 'Plata .925',
        gold_24k: 'Oro 24K',
        platinum: 'Platino',

        // Social
        social_insta: 'Insta',
        social_fb: 'FB',
        social_tiktok: 'TikTok',
        social_email: 'Email',

        // General
        confirm_delete: '¿Eliminar esta tarea?',
        empty_task_error: 'Escribe el nombre de la tarea',
        copied: 'Copiado al portapapeles',
        copy_error: 'Error al copiar',
    },

    en: {
        // Navigation
        nav_panel: 'Panel',
        nav_inventory: 'Vault',
        nav_sales: 'Sales',
        nav_chat: 'Chat',

        // Dashboard — stays Spanish (owner panel)
        // We still need keys for inventory & chat

        // Inventory
        inventory_title: 'PRISCA .925',
        inventory_subtitle: 'Control Panel',
        search_placeholder: 'Search by SKU or name...',
        cat_all: 'All',
        cat_rings: 'Rings',
        cat_chains: 'Chains',
        cat_bracelets: 'Bracelets',
        cat_charms: 'Charms',
        cat_earrings: 'Earrings',
        signature_collection: 'Signature Collection',
        filter_btn: 'Filter',
        add_stock: 'Add',
        remove_stock: 'Remove',
        out_of_stock: 'Sold Out',
        stock_label: 'Stock',
        add_product: 'New Product',
        product_name: 'Product name',
        product_sku: 'SKU',
        product_category: 'Category',
        product_stock: 'Initial stock',
        product_price: 'Price',
        save: 'Save',
        cancel: 'Cancel',
        photos_on_social: 'Photos on our socials',

        // Sales (also owner, but keeping translations for completeness)
        sales_title: 'Sales',
        sales_subtitle: 'Premium Control Panel',
        top_seller: 'Top Seller',
        items_today: 'items today',
        vs_yesterday: 'vs yesterday',
        bank_info: 'Bank Information',
        official: 'Official',
        share_clabe_inter: 'Share CLABE Number',
        recent_activity: 'Recent Activity',
        see_all: 'See All',
        share_social: 'Share on Social Media',
        transfer: 'Transfer',
        card_payment: 'Card',
        cash: 'Cash',

        // Chat
        chat_title: 'PRISCA .925',
        chat_status: 'Online Assistant',
        chat_welcome: 'Welcome',
        chat_welcome_sub: 'Expert in .925 silver jewelry and personalized service.',
        chat_greeting: 'Hello! I\'m your PRISCA .925 assistant. How can I help you today? I can show you our catalog, metal prices, or track your order.',
        chat_input_placeholder: 'Type a message...',
        chat_catalog: 'PDF Catalog',
        chat_track: 'Track Order',
        chat_locations: 'Locations',
        market_silver: 'Market: Silver .925',

        // Metals
        silver_925: 'Silver .925',
        gold_24k: 'Gold 24K',
        platinum: 'Platinum',

        // Social
        social_insta: 'Insta',
        social_fb: 'FB',
        social_tiktok: 'TikTok',
        social_email: 'Email',

        // General
        confirm_delete: 'Delete this task?',
        empty_task_error: 'Enter the task name',
        copied: 'Copied to clipboard',
        copy_error: 'Error copying',
    }
};

let currentLang = 'es';

/**
 * Get the current language
 */
export function getLang() {
    return currentLang;
}

/**
 * Set the current language and persist
 */
export function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('prisca_lang', lang);
}

/**
 * Translate a key to the current language. Falls back to Spanish.
 */
export function t(key) {
    return translations[currentLang]?.[key] || translations.es[key] || key;
}

/**
 * Initialize language from localStorage
 */
export function initLang() {
    const saved = localStorage.getItem('prisca_lang');
    if (saved && translations[saved]) {
        currentLang = saved;
    }
}
