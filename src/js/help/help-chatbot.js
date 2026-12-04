/**
 * =========================================================================
 * SCITIC S.A.S. — MOTOR DEL CHATBOT DE AYUDA PREPROGRAMADO (LAZY LOAD)
 * =========================================================================
 * Impulsado por MiniSearch (lucaong/minisearch — MIT Open Source).
 * Se inicializa y ejecuta únicamente cuando el usuario abre el chat por
 * primera vez para mantener cero consumo de CPU/memoria al navegar /help.
 */
(function (window, document) {
    'use strict';

    let miniSearch = null;
    let kbMap = new Map();
    let panelEl = null;
    let messagesEl = null;
    let inputEl = null;
    let isOpen = false;
    let initialized = false;
    let currentContextSlug = null;

    const STOPWORDS = new Set([
        'de', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o',
        'en', 'a', 'al', 'del', 'por', 'para', 'con', 'sin', 'que', 'como',
        'cual', 'cuales', 'donde', 'cuando', 'que', 'es', 'son', 'se', 'me',
        'mi', 'mis', 'su', 'sus', 'si', 'no', 'hay', 'hago', 'puedo', 'sirve'
    ]);

    function normalizeText(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9\s:/+-]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function tokenize(text) {
        return normalizeText(text)
            .split(' ')
            .filter(t => t && !STOPWORDS.has(t));
    }

    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function buildIndex() {
        const kb = Array.isArray(window.SCITIC_HELP_KB) ? window.SCITIC_HELP_KB : [];
        kbMap = new Map();
        const docs = kb.map(item => {
            kbMap.set(item.id, item);
            return {
                id: item.id,
                categoria: normalizeText(item.categoria),
                titulo: normalizeText(item.titulo),
                preguntasText: normalizeText((item.preguntas || []).join(' ')),
                keywords: normalizeText(item.keywords),
                respuesta: normalizeText(String(item.respuesta || '').replace(/<[^>]+>/g, ' '))
            };
        });

        if (typeof window.MiniSearch === 'function') {
            miniSearch = new window.MiniSearch({
                fields: ['titulo', 'preguntasText', 'keywords', 'categoria', 'respuesta'],
                storeFields: ['id'],
                tokenize: tokenize,
                processTerm: term => normalizeText(term),
                searchOptions: {
                    boost: { titulo: 3.2, preguntasText: 2.8, keywords: 2.4, categoria: 1.5, respuesta: 1.0 },
                    fuzzy: 0.25,
                    prefix: true,
                    combineWith: 'OR'
                }
            });
            miniSearch.addAll(docs);
        }
    }

    function fallbackSearch(query) {
        const tokens = tokenize(query);
        if (!tokens.length) return [];
        const kb = Array.isArray(window.SCITIC_HELP_KB) ? window.SCITIC_HELP_KB : [];
        const scored = [];
        for (const item of kb) {
            const hay = normalizeText(
                item.titulo + ' ' + (item.preguntas || []).join(' ') + ' ' + item.keywords + ' ' + item.categoria
            );
            let score = 0;
            for (const tok of tokens) {
                if (hay.includes(tok)) score += 1;
            }
            if (score > 0) scored.push({ id: item.id, score });
        }
        scored.sort((a, b) => b.score - a.score);
        return scored;
    }

    function searchKB(rawQuery) {
        const norm = normalizeText(rawQuery);
        if (!norm) return [];

        let results = [];
        if (miniSearch) {
            results = miniSearch.search(norm);
        } else {
            results = fallbackSearch(norm);
        }

        // Fallback secundario si MiniSearch no dio hits por términos cortos
        if (!results.length) {
            results = fallbackSearch(norm);
        }

        return results
            .map(r => ({ item: kbMap.get(r.id), score: r.score }))
            .filter(r => Boolean(r.item));
    }

    function getContextGreeting(slug) {
        const map = {
            'horas': 'Veo que estás leyendo la guía del <b>Módulo de Horas</b>. Puedo explicarte cómo ingresar formato reloj, novedades por rango o qué significa cada columna.',
            'gastos': 'Veo que estás en la guía de <b>Gastos y Liquidaciones</b>. Pregúntame cómo liquidar, aplicar saldos a favor o registrar viáticos por rango.',
            'calculadora-tubos': 'Veo que estás en la <b>Calculadora de Tubos RITEL</b>. Puedo ayudarte con secuencias atípicas, PAU acumulado, Directo SETI o bandejas.',
            'loss-gen-app': 'Veo que estás en la <b>Calculadora TDT Coaxial</b>. Pregúntame por niveles 47–70 dBµV, derivadores, paso, RG-11 o amplificadores.',
            'loss-fiber-app': 'Veo que estás en la <b>Calculadora de Fibra Óptica</b>. Puedo explicarte Cajas NAP, Potencia Rx (-15 a +4 dBm) o desbalance.',
            'informes-obra': 'Veo que estás en <b>Registro de Instalación TDT (Obra)</b>. Pregúntame cómo clonar pisos sin cambiar el estado o usar "No Aplica".',
            'primeros-pasos': 'Veo que estás en <b>Primeros Pasos y Roles</b>. Puedo aclarar permisos de Administrador, Moderador, Colaborador y Auditoría.',
            'glosario': 'Veo que estás en el <b>Glosario Técnico</b>. Escribe cualquier sigla (PAU, SETI, SETS, dBµV, dBm, NAP, CNC) y te la explico en palabras simples.'
        };
        return map[slug] || '¡Hola! Soy el <b>Asistente SCITIC</b>. Pregúntame con tus propias palabras sobre cualquier módulo, columna de tabla, cálculo o término técnico.';
    }

    function createPanelDOM() {
        if (panelEl) return;

        panelEl = document.createElement('section');
        panelEl.id = 'sciticHelpChatPanel';
        panelEl.className = 'scitic-chat-panel';
        panelEl.setAttribute('role', 'dialog');
        panelEl.setAttribute('aria-label', 'Asistente de Ayuda SCITIC');
        panelEl.setAttribute('aria-hidden', 'true');

        panelEl.innerHTML = `
            <header class="scitic-chat-header">
                <div class="scitic-chat-brand">
                    <div class="scitic-chat-avatar" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
                    </div>
                    <div class="scitic-chat-title-wrap">
                        <h3>Asistente SCITIC</h3>
                        <div class="scitic-chat-status">
                            <span class="scitic-chat-status-dot"></span>
                            <span>Biblioteca local (${(window.SCITIC_HELP_KB || []).length} respuestas)</span>
                        </div>
                    </div>
                </div>
                <div class="scitic-chat-actions">
                    <button type="button" class="scitic-chat-icon-btn" id="sciticChatResetBtn" title="Reiniciar conversación" aria-label="Reiniciar conversación">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
                    </button>
                    <button type="button" class="scitic-chat-icon-btn" id="sciticChatCloseBtn" title="Cerrar asistente" aria-label="Cerrar asistente">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                    </button>
                </div>
            </header>
            <div class="scitic-chat-messages" id="sciticChatMessages" aria-live="polite"></div>
            <form class="scitic-chat-input-bar" id="sciticChatForm">
                <input type="text" id="sciticChatInput" placeholder="Ej. ¿Qué es PAU acumulado o cómo clonar pisos?" autocomplete="off" aria-label="Escribe tu pregunta">
                <button type="submit" class="scitic-chat-send-btn">Enviar</button>
            </form>
        `;

        document.body.appendChild(panelEl);

        messagesEl = document.getElementById('sciticChatMessages');
        inputEl = document.getElementById('sciticChatInput');

        document.getElementById('sciticChatCloseBtn').addEventListener('click', close);
        document.getElementById('sciticChatResetBtn').addEventListener('click', renderWelcome);
        document.getElementById('sciticChatForm').addEventListener('submit', function (e) {
            e.preventDefault();
            const q = inputEl.value.trim();
            if (!q) return;
            inputEl.value = '';
            handleUserQuestion(q);
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && isOpen) {
                close();
            }
        });
    }

    function scrollToBottom() {
        if (!messagesEl) return;
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function appendUserBubble(text) {
        const wrap = document.createElement('div');
        wrap.className = 'scitic-chat-msg is-user';
        wrap.innerHTML = `<div class="scitic-chat-bubble">${escapeHtml(text)}</div>`;
        messagesEl.appendChild(wrap);
        scrollToBottom();
    }

    function appendBotHtml(html, chips) {
        const wrap = document.createElement('div');
        wrap.className = 'scitic-chat-msg is-bot';

        const bubble = document.createElement('div');
        bubble.className = 'scitic-chat-bubble';
        bubble.innerHTML = html;
        wrap.appendChild(bubble);

        if (Array.isArray(chips) && chips.length) {
            const chipBox = document.createElement('div');
            chipBox.className = 'scitic-chat-chips';
            chips.forEach(c => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'scitic-chat-chip';
                btn.textContent = c.label || c;
                btn.addEventListener('click', function () {
                    handleUserQuestion(c.query || c.label || c);
                });
                chipBox.appendChild(btn);
            });
            wrap.appendChild(chipBox);
        }

        messagesEl.appendChild(wrap);
        scrollToBottom();
    }

    function renderWelcome() {
        if (!messagesEl) return;
        messagesEl.innerHTML = '';
        const topics = Array.isArray(window.SCITIC_HELP_CHAT_TOPICS) ? window.SCITIC_HELP_CHAT_TOPICS : [];
        appendBotHtml(
            `${getContextGreeting(currentContextSlug)}<br><br>Elige un tema rápido o escribe tu pregunta abajo:`,
            topics
        );
    }

    function formatLinksHtml(links) {
        if (!Array.isArray(links) || !links.length) return '';
        return `
            <div class="scitic-chat-links">
                ${links.map(l => `<a href="${escapeHtml(l.url)}" class="scitic-chat-link-pill">${escapeHtml(l.label)} →</a>`).join('')}
            </div>
        `;
    }

    function handleUserQuestion(query) {
        appendUserBubble(query);

        const matches = searchKB(query);
        if (!matches.length) {
            const topics = (window.SCITIC_HELP_CHAT_TOPICS || []).slice(0, 5);
            appendBotHtml(
                `No encontré una coincidencia exacta para <b>"${escapeHtml(query)}"</b>. Intenta usar palabras clave más simples (ej. <i>horas</i>, <i>viáticos</i>, <i>PAU</i>, <i>70 dBµV</i>, <i>NAP</i>, <i>clonar</i>) o elige uno de estos temas:`,
                topics
            );
            return;
        }

        const top = matches[0].item;
        const related = matches.slice(1, 3).map(m => m.item);
        const suggestions = [];

        if (Array.isArray(top.sugerencias)) {
            top.sugerencias.forEach(s => suggestions.push({ label: s, query: s }));
        }
        related.forEach(rel => {
            if (!suggestions.some(s => s.query === rel.titulo)) {
                suggestions.push({ label: rel.titulo, query: rel.titulo });
            }
        });

        const html = `
            <span class="scitic-chat-badge">${escapeHtml(top.categoria)}</span>
            <span class="scitic-chat-answer-title">${escapeHtml(top.titulo)}</span>
            <div>${top.respuesta}</div>
            ${formatLinksHtml(top.links)}
        `;

        appendBotHtml(html, suggestions.slice(0, 4));
    }

    function init(options) {
        currentContextSlug = (options && options.contextSlug) || null;
        if (!initialized) {
            buildIndex();
            createPanelDOM();
            renderWelcome();
            initialized = true;
        }
    }

    function open(initialQuery, contextSlug) {
        if (contextSlug !== undefined) {
            currentContextSlug = contextSlug;
        }
        init({ contextSlug: currentContextSlug });

        isOpen = true;
        panelEl.classList.add('is-open');
        panelEl.setAttribute('aria-hidden', 'false');

        const fab = document.getElementById('btnOpenHelpChat');
        if (fab) fab.setAttribute('aria-expanded', 'true');

        if (initialQuery && typeof initialQuery === 'string' && initialQuery.trim()) {
            handleUserQuestion(initialQuery.trim());
        }

        setTimeout(() => {
            if (inputEl) inputEl.focus();
        }, 60);
    }

    function close() {
        if (!panelEl) return;
        isOpen = false;
        panelEl.classList.remove('is-open');
        panelEl.setAttribute('aria-hidden', 'true');

        const fab = document.getElementById('btnOpenHelpChat');
        if (fab) {
            fab.setAttribute('aria-expanded', 'false');
            fab.focus();
        }
    }

    function toggle(contextSlug) {
        if (isOpen) {
            close();
        } else {
            open(null, contextSlug);
        }
    }

    window.SCITICHelpChatbot = {
        init,
        open,
        close,
        toggle
    };
})(window, document);
