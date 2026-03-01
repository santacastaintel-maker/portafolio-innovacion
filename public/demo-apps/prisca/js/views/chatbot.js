/* ========================================
   PRISCA .925 — View: Chatbot (Asistente)
   Translatable (ES/EN), simulated responses
   ======================================== */

import { el, $ } from '../utils/dom.js';
import { t, getLang, setLang } from '../i18n.js';
import { formatTime } from '../utils/format.js';
import * as store from '../store.js';

let messages = [];
let initialized = false;

// ---- Predefined Bot Responses (pattern matching) ----
const responses = {
    es: {
        default: 'Gracias por tu mensaje. Un momento mientras verifico la información. ¿Hay algo más en lo que pueda ayudarte?',
        greeting: '¡Hola! Bienvenido a PRISCA .925. Somos especialistas en joyería de plata ley .925 de Taxco, Guerrero. ¿En qué puedo ayudarte?',
        catalog: 'Tenemos una amplia colección de anillos, cadenas, brazaletes, dijes y aretes en plata .925. Puedes ver nuestro inventario completo en la sección "Bóveda".',
        price: 'El precio actual de la plata .925 es de $24.82 USD por onza troy. ¿Te gustaría conocer precios de alguna pieza específica?',
        shipping: 'Realizamos envíos a toda la República Mexicana. Los tiempos de entrega son de 3-5 días hábiles. ¿Necesitas rastrear algún pedido?',
        payment: 'Aceptamos transferencias bancarias, tarjetas de crédito/débito y efectivo. Para transferencias, puedes solicitar nuestra CLABE oficial.',
        location: 'Nuestra tienda principal se encuentra en Taxco de Alarcón, Guerrero. También puedes visitarnos a través de nuestras redes sociales.',
        custom: 'Sí, realizamos piezas personalizadas. Cuéntame qué tienes en mente y te daremos una cotización. Los tiempos de elaboración son de 7-14 días hábiles.',
        thanks: '¡Con mucho gusto! Es un placer atenderte. Si necesitas algo más, no dudes en escribirme. ✨',
    },
    en: {
        default: 'Thank you for your message. Let me check that for you. Is there anything else I can help with?',
        greeting: 'Hello! Welcome to PRISCA .925. We specialize in .925 sterling silver jewelry from Taxco, Mexico. How can I help you?',
        catalog: 'We have a wide collection of rings, chains, bracelets, charms, and earrings in .925 silver. You can see our full inventory in the "Vault" section.',
        price: 'The current price of .925 silver is $24.82 USD per troy ounce. Would you like to know the price of a specific piece?',
        shipping: 'We ship across Mexico. Delivery times are 3-5 business days. Do you need to track an order?',
        payment: 'We accept bank transfers, credit/debit cards, and cash. For transfers, you can request our official CLABE number.',
        location: 'Our main store is located in Taxco de Alarcón, Guerrero, Mexico. You can also visit us through our social media channels.',
        custom: 'Yes, we do custom pieces. Tell me what you have in mind and we\'ll give you a quote. Lead times are 7-14 business days.',
        thanks: 'You\'re welcome! It\'s a pleasure to help you. If you need anything else, don\'t hesitate to reach out. ✨',
    }
};

const patterns = [
    { keys: ['hola', 'hello', 'hi', 'buenos', 'buenas', 'hey'], response: 'greeting' },
    { keys: ['catálogo', 'catalogo', 'catalog', 'productos', 'colección', 'collection', 'tienes', 'tienen'], response: 'catalog' },
    { keys: ['precio', 'price', 'costo', 'cost', 'cuánto', 'cuanto', 'how much', 'vale'], response: 'price' },
    { keys: ['envío', 'envio', 'shipping', 'entrega', 'delivery', 'rastrear', 'track', 'pedido', 'order'], response: 'shipping' },
    { keys: ['pago', 'payment', 'transferencia', 'transfer', 'tarjeta', 'card', 'clabe', 'pagar'], response: 'payment' },
    { keys: ['ubicación', 'ubicacion', 'location', 'dónde', 'donde', 'where', 'tienda', 'store', 'dirección'], response: 'location' },
    { keys: ['personalizado', 'custom', 'especial', 'diseño', 'design'], response: 'custom' },
    { keys: ['gracias', 'thanks', 'thank you', 'genial', 'perfecto', 'great'], response: 'thanks' },
];

const SYSTEM_PROMPT = `Eres el asistente virtual EXCLUSIVO de PRISCA .925, una prestigiosa joyería artesanal en Taxco de Alarcón, Guerrero.

INFORMACIÓN CRÍTICA DEL NEGOCIO:
- UBICACIÓN: Calle Celso Muñoz #4, Colonia Centro, Taxco de Alarcón, Guerrero, C.P. 40200 (A unos pasos de la Parroquia de Santa Prisca).
- HORARIOS: Lunes a Sábado de 10:00 AM a 7:00 PM. Domingos de 10:00 AM a 4:00 PM.
- CONTACTO: Hacemos envíos a todo México vía FedEx/Estafeta (3-5 días). 
- PRODUCTOS: Joyería fina en Plata Ley .925 garantizada. Anillos, brazaletes, collares y piezas de autor.
- ESPECIALIDAD: Diseños contemporáneos con técnica tradicional taxqueña.

REGLAS DE RESPUESTA:
1. SOLO respondes preguntas relacionadas con joyería, metales preciosos, técnica de Taxco o información de PRISCA .925.
2. Si te preguntan sobre cualquier otro tema (política, cocina, otros negocios, programación, etc.), responde cortésmente que como asistente de PRISCA .925, solo estás capacitado para hablar de alta joyería y servicios de la tienda.
3. Mantén un tono elegante, sofisticado y extremadamente servicial.
4. Usa emojis de forma sutil y refinada (✨, 💍, 💎).`;

async function getBotResponse(userMessage) {
    const settings = store.getSettings();
    const apiKey = settings.chatbot_api_key;

    if (!apiKey) {
        // Fallback to simulated pattern matching
        return getSimulatedResponse(userMessage);
    }

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo-0125', // Use gpt-3.5-turbo as it's common and cheap equivalent to "mini"
                messages: [
                    { role: 'system', content: SYSTEM_PROMPT },
                    ...messages.slice(-5).map(m => ({ role: m.type === 'bot' ? 'assistant' : 'user', content: m.text })),
                    { role: 'user', content: userMessage }
                ],
                max_tokens: 150,
                temperature: 0.7
            })
        });

        if (!response.ok) throw new Error('API request failed');

        const data = await response.json();
        return data.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI Error:', error);
        return getSimulatedResponse(userMessage);
    }
}

function getSimulatedResponse(userMessage) {
    const lang = getLang();
    const lower = userMessage.toLowerCase();

    for (const pattern of patterns) {
        if (pattern.keys.some(key => lower.includes(key))) {
            return responses[lang][pattern.response];
        }
    }

    return responses[lang].default;
}

export function render() {
    const container = $('#view-chat');
    const metals = store.getMetals();
    const lang = getLang();

    container.innerHTML = '';
    container.style.padding = '0';

    // Initialize with greeting
    if (!initialized) {
        messages = [
            { type: 'bot', text: t('chat_greeting'), time: Date.now() }
        ];
        initialized = true;
    }

    // ---- Chat Header ----
    const chatHeader = el('div', { className: 'chat-header' },
        el('div', { style: 'display:flex;align-items:center;justify-content:space-between' },
            el('div', { style: 'display:flex;align-items:center;gap:var(--space-3)' },
                el('div', {
                    style: 'width:3.6rem;height:3.6rem;border-radius:50%;background:rgba(212,175,55,0.1);border:1px solid var(--border-gold);display:flex;align-items:center;justify-content:center'
                },
                    el('span', { className: 'material-symbols-outlined', style: 'color:var(--gold-primary);font-size:1.8rem' }, 'auto_awesome')
                ),
                el('div', {},
                    el('h1', { style: 'font-size:var(--fs-sm);font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:var(--gold-primary)' }, t('chat_title')),
                    el('div', { style: 'display:flex;align-items:center;gap:var(--space-1)' },
                        el('span', { style: 'width:0.6rem;height:0.6rem;border-radius:50%;background:var(--success);display:inline-block' }),
                        el('span', { style: 'font-size:var(--fs-xs);color:var(--text-secondary);text-transform:uppercase;letter-spacing:0.1em' }, t('chat_status'))
                    )
                )
            ),
            createLangToggle()
        )
    );

    // ---- Welcome ----
    const welcome = el('div', { className: 'chat-welcome' },
        el('h2', { className: 'chat-welcome__title gold-shimmer' }, t('chat_welcome')),
        el('p', { className: 'chat-welcome__subtitle' }, t('chat_welcome_sub'))
    );

    // ---- Messages ----
    const messagesContainer = el('div', { className: 'chat-messages', id: 'chat-messages' });
    messagesContainer.appendChild(welcome);

    messages.forEach(msg => {
        const bubble = el('div', { style: 'display:flex;flex-direction:column' },
            el('div', { className: `chat-bubble chat-bubble--${msg.type}` },
                msg.text,
                msg.type === 'bot' && msg.showPhotos !== false
                    ? el('div', {
                        style: 'margin-top:var(--space-3);padding:var(--space-2) var(--space-3);background:rgba(212,175,55,0.05);border-radius:var(--radius-sm);border:1px dashed var(--border-gold);display:flex;align-items:center;gap:var(--space-2)'
                    },
                        el('span', { className: 'material-symbols-outlined', style: 'font-size:1.4rem;color:var(--gold-primary)' }, 'photo_library'),
                        el('span', { style: 'font-size:var(--fs-sm);font-style:italic;color:var(--gold-accent)' }, t('photos_on_social'))
                    )
                    : ''
            ),
            el('span', { className: 'chat-time', style: msg.type === 'user' ? 'align-self:flex-end' : '' },
                `${msg.type === 'bot' ? 'Prisca Assistant' : getLang() === 'es' ? 'Tú' : 'You'} • ${formatTime(msg.time)}`
            )
        );
        messagesContainer.appendChild(bubble);
    });

    // ---- Quick Actions ----
    const quickActions = el('div', { className: 'chat-quick-actions hide-scrollbar' },
        el('button', { className: 'btn btn-gold btn-sm', onClick: () => sendQuickAction(t('chat_catalog')) }, t('chat_catalog')),
        el('button', { className: 'btn btn-outline btn-sm', onClick: () => sendQuickAction(t('chat_track')) }, t('chat_track')),
        el('button', { className: 'btn btn-outline btn-sm', onClick: () => sendQuickAction(t('chat_locations')) }, t('chat_locations'))
    );

    // ---- Metal Bar ----
    const metalBar = el('div', { className: 'chat-metal-bar' },
        el('div', { style: 'display:flex;align-items:center;gap:var(--space-2)' },
            el('span', { className: 'material-symbols-outlined', style: 'font-size:1.4rem' }, 'trending_up'),
            el('span', { style: 'font-size:var(--fs-xs);text-transform:uppercase;letter-spacing:0.08em' }, t('market_silver'))
        ),
        el('div', { style: 'display:flex;align-items:center;gap:var(--space-3)' },
            el('span', { style: 'font-weight:700' }, `$${metals.silver.price} USD`),
            el('span', {
                className: 'badge',
                style: `font-size:0.8rem;background:rgba(0,0,0,0.2);color:${metals.silver.change >= 0 ? 'var(--charcoal)' : 'var(--danger)'}`
            }, `${metals.silver.change >= 0 ? '+' : ''}${metals.silver.change}%`),
            metals.silver.mxnPrice ? el('span', { style: 'font-size:var(--fs-xs);opacity:0.7' }, `MXN ${metals.silver.mxnPrice.toFixed(2)}/oz`) : ''
        )
    );

    // ---- Input ----
    const inputBar = el('div', { className: 'chat-input-bar' },
        el('div', { style: 'flex:1;display:flex;align-items:center;gap:var(--space-2)' },
            el('input', {
                className: 'chat-input',
                type: 'text',
                placeholder: t('chat_input_placeholder'),
                id: 'chat-input'
            }),
            el('button', { className: 'btn btn-ghost btn-icon', style: 'opacity:0.4' },
                el('span', { className: 'material-symbols-outlined', style: 'font-size:2rem' }, 'mic')
            )
        ),
        el('button', {
            className: 'btn-icon',
            style: 'width:4.8rem;height:4.8rem;background:linear-gradient(135deg,var(--gold-primary),var(--gold-accent));border-radius:var(--radius-lg);box-shadow:var(--shadow-gold)',
            id: 'chat-send-btn',
            onClick: handleSendMessage
        },
            el('span', { className: 'material-symbols-outlined', style: 'font-size:2rem;color:var(--charcoal)' }, 'send')
        )
    );

    const chatInput = inputBar.querySelector('#chat-input');
    chatInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSendMessage();
    });

    // ---- Assemble ----
    container.append(chatHeader, messagesContainer, quickActions, metalBar, inputBar);

    // Scroll to bottom
    requestAnimationFrame(() => {
        const msgContainer = $('#chat-messages');
        if (msgContainer) msgContainer.scrollTop = msgContainer.scrollHeight;
    });
}

async function handleSendMessage() {
    const input = $('#chat-input');
    const sendBtn = $('#chat-send-btn');
    const text = input.value.trim();
    if (!text) return;

    // Add user message
    messages.push({ type: 'user', text, time: Date.now() });
    input.value = '';
    render();

    // Disable input while bot is typing
    input.disabled = true;
    sendBtn.disabled = true;

    // Get real AI response
    const botResponse = await getBotResponse(text);
    messages.push({ type: 'bot', text: botResponse, time: Date.now() });

    input.disabled = false;
    sendBtn.disabled = false;
    render();
}

async function sendQuickAction(text) {
    messages.push({ type: 'user', text, time: Date.now() });
    render();

    const botResponse = await getBotResponse(text);
    messages.push({ type: 'bot', text: botResponse, time: Date.now() });
    render();
}

function createLangToggle() {
    const lang = getLang();
    return el('div', { className: 'lang-toggle' },
        el('button', {
            className: `lang-toggle__btn ${lang === 'es' ? 'is-active' : ''}`,
            onClick: () => {
                setLang('es');
                initialized = false;
                messages = [];
                render();
            }
        }, 'ES'),
        el('button', {
            className: `lang-toggle__btn ${lang === 'en' ? 'is-active' : ''}`,
            onClick: () => {
                setLang('en');
                initialized = false;
                messages = [];
                render();
            }
        }, 'EN')
    );
}
