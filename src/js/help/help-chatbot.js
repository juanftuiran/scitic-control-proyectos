/**
 * =========================================================================
 * SCITIC S.A.S. — ASISTENTE VIRTUAL "TITO CABLE" (LAZY LOAD)
 * =========================================================================
 * Impulsado por MiniSearch (lucaong/minisearch — MIT Open Source).
 * Incluye animación de conexión, saludo personalizado con el nombre del
 * usuario, escritura palabra por palabra tipo IA y filtrado de sugerencias
 * ya respondidas en la conversación actual.
 */
(function (window, document) {
    'use strict';

    const AGENT_NAME = 'Tito Cable';

    let miniSearch = null;
    let kbMap = new Map();
    let panelEl = null;
    let messagesEl = null;
    let inputEl = null;
    let statusTextEl = null;
    let statusDotEl = null;
    let isOpen = false;
    let initialized = false;
    let currentContextSlug = null;
    let pendingReplyTimer = null;
    let connectTimer = null;
    let streamTimer = null;
    let lastMatchedItem = null;
    let answeredIds = new Set();
    let askedNormalized = new Set();

    const STOPWORDS = new Set([
        'de', 'la', 'el', 'los', 'las', 'un', 'una', 'unos', 'unas', 'y', 'o',
        'en', 'a', 'al', 'del', 'por', 'para', 'con', 'sin', 'que', 'como',
        'cual', 'cuales', 'donde', 'cuando', 'es', 'son', 'se', 'me', 'mi',
        'mis', 'su', 'sus', 'si', 'no', 'hay', 'hago', 'puedo', 'sirve', 'tiene',
        'tienen', 'debe', 'deben', 'lleva', 'llevan', 'ser', 'estar', 'uso',
        'usar', 'quiero', 'necesito', 'dime', 'explica', 'explicame', 'saber',
        'ver', 'cosa', 'cosas', 'tema', 'temas', 'hacer', 'hace'
    ]);

    const HOWTO_IDS = new Set([
        'app-como-usar-general',
        'app-herramientas-resumen',
        'fibra-como-calcular',
        'tdt-como-calcular',
        'tubos-como-calcular',
        'obra-como-empezar',
        'horas-como-registrar',
        'gastos-como-registrar',
        'gastos-liquidar-comprobante',
        'horas-exportar-excel',
        'gastos-exportar-excel',
        'cloud-save'
    ]);

    const SYNONYM_MAP = {
        app: 'aplicacion plataforma scitic',
        aplicacion: 'app plataforma scitic',
        sistema: 'plataforma scitic',
        programa: 'plataforma scitic',
        fibra: 'fibra optica',
        coaxial: 'tdt coaxial',
        calculo: 'calcular calculadora',
        calcular: 'calculo calculadora',
        calcula: 'calcular calculadora',
        perdida: 'perdidas atenuacion',
        perdidas: 'perdida atenuacion',
        apto: 'pau apartamento',
        aptos: 'pau apartamentos',
        apartamento: 'pau apartamento',
        apartamentos: 'pau apartamentos',
        vivienda: 'pau vivienda',
        viviendas: 'pau viviendas',
        armario: 'gabinete',
        closet: 'gabinete',
        rack: 'gabinete',
        cuarto: 'salon seti sets',
        sala: 'salon',
        ducto: 'tubo tuberia',
        ductos: 'tubos tuberia',
        tubo: 'tubos tuberia',
        tuberia: 'tubos tuberia',
        buitron: 'buitron vertical distribucion',
        tele: 'tdt tv toma',
        televisor: 'tdt tv toma',
        tv: 'tdt tv toma',
        television: 'tdt tv toma',
        enchufe: 'tomacorriente 15a 500mm',
        corriente: 'tomacorriente electrica',
        viatico: 'gastos viaticos',
        viaticos: 'gastos viaticos',
        almuerzo: 'gastos viaticos',
        pasaje: 'gastos transporte',
        reembolso: 'gastos liquidar',
        plata: 'gastos liquidar saldo',
        pagar: 'liquidar pago',
        reloj: 'horas formato reloj',
        minutos: 'horas formato reloj',
        duplicar: 'clonar',
        copiar: 'clonar',
        citofono: 'citofonia prohibido',
        portero: 'citofonia',
        sancion: 'sin certificado sic',
        multa: 'sin certificado sic',
        anden: 'anden 600 camara',
        acera: 'anden 600 camara',
        sonda: 'guia halado',
        cordon: 'guia halado',
        medida: 'dimensiones medidas',
        medidas: 'dimensiones medidas',
        tamano: 'dimensiones medidas',
        dimension: 'dimensiones medidas',
        dimensiones: 'dimensiones medidas',
        norma: 'ritel 7930',
        reglamento: 'ritel 7930',
        resolucion: 'ritel crc 7930',
        breker: 'tablero electrico interruptor',
        breaker: 'tablero electrico interruptor'
    };

    const MODULE_SUGGESTIONS = {
        'horas': [
            { label: '⏱️ ¿Cómo registrar horas paso a paso?', query: 'como registrar horas' },
            { label: '🕐 Formato reloj (1:30) vs decimal (1.5)', query: 'horas en formato reloj' },
            { label: '🏖️ Registrar vacaciones o incapacidades', query: 'como registro vacaciones o incapacidades' },
            { label: '📊 ¿Qué significa Avance Histórico?', query: 'que es avance historico en horas' }
        ],
        'gastos': [
            { label: '💵 Registrar gasto (Día Único vs. Rango)', query: 'como registrar gastos o viaticos' },
            { label: '🧾 Cómo liquidar y sacar comprobante', query: 'como liquidar gastos y generar comprobante' },
            { label: '💳 ¿Qué es Saldo a Favor?', query: 'que es saldo a favor' },
            { label: '📋 Columnas de la tabla de Gastos', query: 'que significan las columnas de gastos' }
        ],
        'herramientas': [
            { label: '🔧 Modos de Calculadora de Tubos RITEL', query: 'como funciona la calculadora de tubos' },
            { label: '📡 Rango válido TDT Coaxial (47–70 dBµV)', query: 'rango valido de senal tdt' },
            { label: '💡 ¿Qué es Caja NAP y Potencia Rx?', query: 'que es potencia rx dbm y caja nap' },
            { label: '📋 Cómo clonar pisos en Obra TDT', query: 'como clonar pisos en informes de obra' }
        ],
        'calculadora-tubos': [
            { label: '🏢 Escribir secuencia en Torre Atípica', query: 'como escribo torre atipica' },
            { label: '📐 Medidas Gabinete de Piso (ej. 8 PAUs)', query: 'que dimensiones exige un piso de 8 paus en el gabinete' },
            { label: '🧮 Fórmulas RITEL de tubos y bandejas', query: 'cual es la formula de tuberias ritel' },
            { label: '🟨 ¿Para qué sirve Tramo Extra SETI?', query: 'que es tramo extra seti' }
        ],
        'loss-gen-app': [
            { label: '📡 Rango 47–70 dBµV y requisitos TDT RITEL', query: 'que exige ritel para la red de tdt' },
            { label: '🔴 Pisos altos superan 70 dBµV', query: 'pisos superiores me dan mas de 70 dbuv' },
            { label: '🔻 Pisos bajos caen debajo de 47 dBµV', query: 'pisos de abajo menores a 47 dbuv' },
            { label: '🔌 ¿Qué es Derivación (dB) vs Paso (dB)?', query: 'diferencia entre derivacion y paso' }
        ],
        'loss-fiber-app': [
            { label: '💡 Rango Micro-Nodo (-15 a +4 dBm)', query: 'cual es el rango valido en fibra optica' },
            { label: '🏘️ Cómo escribir Casas / Lotes en NAP', query: 'como escribo casas en una caja nap' },
            { label: '⚖️ ¿Qué significa Desbalance en Fibra?', query: 'que es desbalance en fibra optica' },
            { label: '🔴 Corregir casa Fuera de Rango', query: 'como corrijo fuera de rango en fibra' }
        ],
        'informes-obra': [
            { label: '📋 Clonar pisos sin cambiar el Estado', query: 'como clonar pisos sin cambiar estado' },
            { label: '🚫 ¿Para qué sirve "No Aplica"?', query: 'que hace el estado no aplica' },
            { label: '📑 Orden de las 5 pestañas de Obra', query: 'como usar informes de obra tdt' },
            { label: '🏷️ ¿Qué son Cargas y Etiquetas?', query: 'que son cargas en informes de obra' }
        ],
        'guia-ritel': [
            { label: '📦 ¿Qué es una Caja PAU y sus medidas?', query: 'que es una caja pau' },
            { label: '🗄️ Gabinete de Piso para 8 PAUs', query: 'que dimensiones exige un piso de 8 paus en el gabinete' },
            { label: '🧮 Fórmulas RITEL de tubos y bandejas', query: 'cual es la formula de tuberias ritel' },
            { label: '📡 Requisitos TDT en RITEL 2025', query: 'que exige ritel para la red de tdt' }
        ],
        'glosario': [
            { label: '📖 ¿Qué es PAU, SETI, SETS y SETU?', query: 'diferencia entre seti sets y setu' },
            { label: '📊 Diferencia entre dBµV y dBm', query: 'diferencia entre dbuv y dbm' },
            { label: '🔌 Derivador vs Splitter vs Carga 75Ω', query: 'diferencia entre derivador y splitter' },
            { label: '🌐 ¿Qué hay en Sitios de Interés?', query: 'que hay en sitios de interes' }
        ],
        'primeros-pasos': [
            { label: '🔐 Roles: Admin, Moderador, Colaborador', query: 'diferencia entre administrador moderador colaborador' },
            { label: '🧭 Navegar entre Horas, Gastos y Tools', query: 'como volver al inicio' },
            { label: '📦 ¿Qué es una Caja PAU y sus medidas?', query: 'que es una caja pau' },
            { label: '🛡️ ¿Qué muestra la tabla Auditoría?', query: 'que es la auditoria' }
        ]
    };

    function getUserDisplayName() {
        try {
            if (window.usuarioActual && window.usuarioActual.name) {
                return String(window.usuarioActual.name).trim();
            }
            if (window.Store && window.Store.state && window.Store.state.usuarioActual && window.Store.state.usuarioActual.name) {
                return String(window.Store.state.usuarioActual.name).trim();
            }
            const raw = window.localStorage ? window.localStorage.getItem('scitic_user_profile') : null;
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.name) return String(parsed.name).trim();
            }
            const domName = document.getElementById('displayUserName');
            if (domName && domName.textContent && domName.textContent.trim() && domName.textContent.trim() !== 'Usuario') {
                return domName.textContent.trim();
            }
        } catch (e) {}
        return '';
    }

    function getTimeGreeting() {
        const h = new Date().getHours();
        if (h < 12) return '¡Buenos días';
        if (h < 19) return '¡Buenas tardes';
        return '¡Buenas noches';
    }

    function getContextLabel(slug) {
        const map = {
            'horas': 'el <b>Módulo de Horas</b>',
            'gastos': 'el <b>Módulo de Gastos</b>',
            'herramientas': '<b>Herramientas de Ingeniería</b>',
            'calculadora-tubos': 'la <b>Calculadora de Tubos RITEL</b>',
            'loss-gen-app': 'la <b>Calculadora TDT Coaxial</b>',
            'loss-fiber-app': 'la <b>Calculadora de Fibra Óptica</b>',
            'informes-obra': '<b>Registro de Obra TDT</b>',
            'guia-ritel': 'la <b>Guía Norma RITEL 2025</b>',
            'glosario': 'el <b>Glosario y Sitios de Interés</b>',
            'primeros-pasos': 'el <b>Selector de Módulos</b>'
        };
        return map[slug] || 'la plataforma <b>SCITIC</b>';
    }

    function buildPersonalizedGreeting(slug) {
        const name = getUserDisplayName();
        const firstName = name ? name.split(/\s+/)[0] : '';
        const saludo = firstName ? `${getTimeGreeting()}, <b>${escapeHtml(firstName)}</b>!` : `${getTimeGreeting()}!`;
        return `${saludo} Soy <b>${AGENT_NAME}</b>, tu asistente técnico. Veo que estás en ${getContextLabel(slug)}. ¿En qué te echo una mano hoy?`;
    }

    function normalizeText(str) {
        return String(str || '')
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .toLowerCase()
            .replace(/[^a-z0-9\s:/+-]/g, ' ')
            .replace(/\s+/g, ' ')
            .trim();
    }

    function stemSpanish(w) {
        if (!w || w.length < 4) return w;
        if (w.endsWith('es') && w.length > 5) return w.slice(0, -2);
        if (w.endsWith('s') && w.length > 4) return w.slice(0, -1);
        return w;
    }

    function tokenize(text) {
        return normalizeText(text)
            .split(' ')
            .filter(t => t && !STOPWORDS.has(t))
            .map(stemSpanish);
    }

    function expandQueryWithSynonyms(rawNorm) {
        const words = rawNorm.split(' ').filter(Boolean);
        const expanded = [];
        for (const w of words) {
            expanded.push(w);
            if (SYNONYM_MAP[w]) {
                expanded.push(SYNONYM_MAP[w]);
            }
        }
        return expanded.join(' ');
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
                    boost: { titulo: 3.4, preguntasText: 3.0, keywords: 2.5, categoria: 1.5, respuesta: 1.0 },
                    fuzzy: 0.3,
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

        const tokenCount = tokenize(norm).length;
        const isFollowUp = lastMatchedItem && tokenCount <= 3 && /^(y |pero |y las|y los|y en|en que pagina|dame un ejemplo|mas detalles)/.test(norm);
        const queryToSearch = isFollowUp
            ? expandQueryWithSynonyms(norm + ' ' + normalizeText(lastMatchedItem.titulo))
            : expandQueryWithSynonyms(norm);

        let results = [];
        if (miniSearch) {
            results = miniSearch.search(queryToSearch);
        } else {
            results = fallbackSearch(queryToSearch);
        }

        if (!results.length) {
            results = fallbackSearch(queryToSearch);
        }

        const isHowToIntent = /^(como |empezar|pasos para|guia para)/.test(norm);

        const mapped = results
            .map(r => {
                const item = kbMap.get(r.id);
                if (!item) return null;
                let score = r.score;
                if (isHowToIntent && HOWTO_IDS.has(item.id)) {
                    score *= 1.85;
                }
                return { item, score };
            })
            .filter(Boolean);

        mapped.sort((a, b) => b.score - a.score);
        return mapped;
    }

    function detectSmallTalk(norm) {
        if (/^(hola|buenas|buenos dias|buenas tardes|buenas noches|hey|saludos|que tal)$/.test(norm)) {
            return {
                html: buildPersonalizedGreeting(currentContextSlug),
                chips: filterFreshChips(MODULE_SUGGESTIONS[currentContextSlug] || window.SCITIC_HELP_CHAT_TOPICS || [])
            };
        }
        if (/^(gracias|muchas gracias|mil gracias|perfecto|excelente|genial|listo|vale|ok)$/.test(norm)) {
            return {
                html: '¡Con gusto! 😊 Cuando necesites otro dato, medida o página de la norma RITEL, aquí sigo pendiente.',
                chips: filterFreshChips(MODULE_SUGGESTIONS[currentContextSlug] || [], 3)
            };
        }
        if (/^(quien eres|que eres|que puedes hacer|como funcionas|ayuda)$/.test(norm)) {
            return {
                html: `Soy <b>${AGENT_NAME}</b>, el asistente técnico de SCITIC. Te ayudo con Horas, Gastos, Calculadoras (Tubos RITEL, TDT Coaxial, Fibra Óptica), Informes de Obra y la <b>Norma RITEL 2025 (Res. CRC 7930)</b> con sus páginas exactas del PDF.`,
                chips: filterFreshChips(window.SCITIC_HELP_CHAT_TOPICS || [], 4)
            };
        }
        return null;
    }

    function filterFreshChips(candidates, maxCount) {
        const limit = maxCount || 4;
        const fresh = [];
        const seenQueries = new Set();

        const tryAdd = (cand) => {
            const label = cand.label || cand;
            const query = cand.query || cand.label || cand;
            const normQ = normalizeText(query);
            if (!normQ || seenQueries.has(normQ) || askedNormalized.has(normQ)) return;

            const hits = searchKB(query);
            if (hits.length && answeredIds.has(hits[0].item.id)) return;

            seenQueries.add(normQ);
            fresh.push({ label, query });
        };

        (candidates || []).forEach(tryAdd);

        // Si ya se respondieron varias, completar con preguntas frescas no respondidas del KB
        if (fresh.length < limit) {
            const kb = Array.isArray(window.SCITIC_HELP_KB) ? window.SCITIC_HELP_KB : [];
            for (const item of kb) {
                if (fresh.length >= limit) break;
                if (answeredIds.has(item.id)) continue;
                tryAdd({ label: item.titulo, query: item.titulo });
            }
        }

        return fresh.slice(0, limit);
    }

    function setConnectionStatus(connecting) {
        if (statusTextEl) {
            statusTextEl.textContent = connecting ? `Conectando con ${AGENT_NAME}...` : 'En línea';
        }
        if (statusDotEl) {
            statusDotEl.classList.toggle('is-connecting', Boolean(connecting));
        }
    }

    function cancelTimers() {
        if (pendingReplyTimer) {
            clearTimeout(pendingReplyTimer);
            pendingReplyTimer = null;
        }
        if (connectTimer) {
            clearTimeout(connectTimer);
            connectTimer = null;
        }
        if (streamTimer) {
            clearTimeout(streamTimer);
            streamTimer = null;
        }
    }

    function createPanelDOM() {
        if (panelEl) return;

        panelEl = document.createElement('section');
        panelEl.id = 'sciticHelpChatPanel';
        panelEl.className = 'scitic-chat-panel';
        panelEl.setAttribute('role', 'dialog');
        panelEl.setAttribute('aria-label', `Asistente Virtual ${AGENT_NAME}`);
        panelEl.setAttribute('aria-hidden', 'true');

        panelEl.innerHTML = `
            <header class="scitic-chat-header">
                <div class="scitic-chat-brand">
                    <div class="scitic-chat-avatar" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 13v-2a8 8 0 0 1 16 0v2"/><rect x="2.5" y="12" width="3" height="5" rx="1.5"/><rect x="18.5" y="12" width="3" height="5" rx="1.5"/><circle cx="12" cy="10.5" r="3.2"/><path d="M7.5 19.5a4.8 4.8 0 0 1 9 0"/></svg>
                    </div>
                    <div class="scitic-chat-title-wrap">
                        <h3>${AGENT_NAME}</h3>
                        <div class="scitic-chat-status">
                            <span class="scitic-chat-status-dot" id="sciticChatStatusDot"></span>
                            <span id="sciticChatStatusText">En línea</span>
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
                <input type="text" id="sciticChatInput" placeholder="Escríbele a ${AGENT_NAME}..." autocomplete="off" aria-label="Escribe tu pregunta">
                <button type="submit" class="scitic-chat-send-btn">Enviar</button>
            </form>
        `;

        document.body.appendChild(panelEl);

        messagesEl = document.getElementById('sciticChatMessages');
        inputEl = document.getElementById('sciticChatInput');
        statusTextEl = document.getElementById('sciticChatStatusText');
        statusDotEl = document.getElementById('sciticChatStatusDot');

        document.getElementById('sciticChatCloseBtn').addEventListener('click', close);
        document.getElementById('sciticChatResetBtn').addEventListener('click', function () {
            startConversation(true);
        });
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

    /**
     * Divide un string HTML en tokens seguros: etiquetas completas (<...>)
     * y palabras individuales con su espacio posterior para efecto streaming.
     */
    function tokenizeHtmlForStream(html) {
        const tokens = [];
        const parts = String(html || '').split(/(<[^>]+>)/g);
        for (const part of parts) {
            if (!part) continue;
            if (part.startsWith('<') && part.endsWith('>')) {
                tokens.push({ isTag: true, value: part });
            } else {
                const words = part.match(/\S+\s*|\s+/g) || [part];
                for (const w of words) {
                    tokens.push({ isTag: false, value: w });
                }
            }
        }
        return tokens;
    }

    function appendChipsToWrap(wrap, chips) {
        if (!Array.isArray(chips) || !chips.length) return;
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

    function streamBotMessage(opts) {
        const wrap = document.createElement('div');
        wrap.className = 'scitic-chat-msg is-bot';

        const bubble = document.createElement('div');
        bubble.className = 'scitic-chat-bubble';

        const headerHtml = (opts.headerHtml || '');
        const bodyContainer = document.createElement('div');
        const footerContainer = document.createElement('div');

        if (headerHtml) {
            const hdr = document.createElement('div');
            hdr.innerHTML = headerHtml;
            bubble.appendChild(hdr);
        }
        bubble.appendChild(bodyContainer);
        bubble.appendChild(footerContainer);
        wrap.appendChild(bubble);
        messagesEl.appendChild(wrap);

        const tokens = tokenizeHtmlForStream(opts.bodyHtml || '');
        let idx = 0;
        let acc = '';

        function step() {
            // Avanza de 1 a 2 palabras por tick para lectura rápida y natural
            let wordsAdded = 0;
            while (idx < tokens.length && wordsAdded < 2) {
                const t = tokens[idx++];
                acc += t.value;
                if (!t.isTag) wordsAdded += 1;
            }
            bodyContainer.innerHTML = acc;
            scrollToBottom();

            if (idx < tokens.length) {
                streamTimer = setTimeout(step, 26);
            } else {
                streamTimer = null;
                if (opts.footerHtml) {
                    footerContainer.innerHTML = opts.footerHtml;
                }
                appendChipsToWrap(wrap, opts.chips);
                scrollToBottom();
            }
        }

        step();
    }

    function startConversation(withConnectAnim) {
        cancelTimers();
        answeredIds = new Set();
        askedNormalized = new Set();
        lastMatchedItem = null;
        if (!messagesEl) return;
        messagesEl.innerHTML = '';

        const moduleChips = filterFreshChips(
            MODULE_SUGGESTIONS[currentContextSlug] || window.SCITIC_HELP_CHAT_TOPICS || [],
            4
        );

        if (!withConnectAnim) {
            setConnectionStatus(false);
            streamBotMessage({
                bodyHtml: buildPersonalizedGreeting(currentContextSlug),
                chips: moduleChips
            });
            return;
        }

        setConnectionStatus(true);
        const connBox = document.createElement('div');
        connBox.className = 'scitic-chat-connecting-box';
        connBox.innerHTML = `
            <div class="scitic-chat-spinner" aria-hidden="true"></div>
            <div>Conectando con <b>${AGENT_NAME}</b>...</div>
        `;
        messagesEl.appendChild(connBox);

        connectTimer = setTimeout(function () {
            connectTimer = null;
            if (connBox.parentNode) connBox.parentNode.removeChild(connBox);
            setConnectionStatus(false);
            streamBotMessage({
                bodyHtml: buildPersonalizedGreeting(currentContextSlug),
                chips: moduleChips
            });
        }, 620);
    }

    function appendTypingBubble() {
        const wrap = document.createElement('div');
        wrap.className = 'scitic-chat-msg is-bot';
        wrap.innerHTML = `
            <div class="scitic-chat-bubble scitic-chat-typing" aria-label="${AGENT_NAME} está escribiendo">
                <span class="scitic-chat-typing-dot"></span>
                <span class="scitic-chat-typing-dot"></span>
                <span class="scitic-chat-typing-dot"></span>
            </div>
        `;
        messagesEl.appendChild(wrap);
        scrollToBottom();
        return wrap;
    }

    function formatLinksHtml(links) {
        if (!Array.isArray(links) || !links.length) return '';
        return `
            <div class="scitic-chat-links">
                ${links.map(l => {
                    const url = String(l.url || '');
                    const openNewTab = url.includes('.pdf') || url.startsWith('http');
                    const extra = openNewTab ? ' target="_blank" rel="noopener noreferrer"' : '';
                    return `<a href="${escapeHtml(url)}" class="scitic-chat-link-pill"${extra}>${escapeHtml(l.label)} →</a>`;
                }).join('')}
            </div>
        `;
    }

    function handleUserQuestion(query) {
        cancelTimers();
        const existingTyping = messagesEl ? messagesEl.querySelector('.scitic-chat-typing') : null;
        if (existingTyping && existingTyping.parentElement) {
            existingTyping.parentElement.remove();
        }
        const existingConn = messagesEl ? messagesEl.querySelector('.scitic-chat-connecting-box') : null;
        if (existingConn) existingConn.remove();
        setConnectionStatus(false);

        askedNormalized.add(normalizeText(query));
        appendUserBubble(query);
        const typingEl = appendTypingBubble();

        const delayMs = 380 + Math.floor(Math.random() * 180);
        pendingReplyTimer = setTimeout(function () {
            pendingReplyTimer = null;
            if (typingEl && typingEl.parentNode) {
                typingEl.parentNode.removeChild(typingEl);
            }

            const smallTalk = detectSmallTalk(normalizeText(query));
            if (smallTalk) {
                streamBotMessage({
                    bodyHtml: smallTalk.html,
                    chips: smallTalk.chips
                });
                return;
            }

            const matches = searchKB(query);
            if (!matches.length) {
                const topics = filterFreshChips(window.SCITIC_HELP_CHAT_TOPICS || [], 4);
                streamBotMessage({
                    bodyHtml: `No encontré una coincidencia exacta para <b>"${escapeHtml(query)}"</b>. Intenta con palabras simples (ej. <i>caja PAU</i>, <i>gabinete 8 PAUs</i>, <i>horas</i>, <i>viáticos</i>, <i>70 dBµV</i>, <i>clonar</i>) o elige una sugerencia:`,
                    chips: topics
                });
                return;
            }

            const top = matches[0].item;
            lastMatchedItem = top;
            answeredIds.add(top.id);

            const second = matches[1];
            const related = matches.slice(1, 4).map(m => m.item);
            const rawCandidates = [];

            if (Array.isArray(top.sugerencias)) {
                top.sugerencias.forEach(s => rawCandidates.push({ label: s, query: s }));
            }
            related.forEach(rel => {
                rawCandidates.push({ label: rel.titulo, query: rel.titulo });
            });
            (MODULE_SUGGESTIONS[currentContextSlug] || []).forEach(mc => rawCandidates.push(mc));

            const freshChips = filterFreshChips(rawCandidates, 3);

            const sourceHtml = top.fuente
                ? `<div class="scitic-chat-source">📘 ${escapeHtml(top.fuente)}</div>`
                : '';

            const alsoHtml = (second && second.score >= matches[0].score * 0.72 && second.item.id !== top.id)
                ? `<div class="scitic-chat-also"><b>📌 Relacionado:</b> ${escapeHtml(second.item.titulo)}</div>`
                : '';

            streamBotMessage({
                headerHtml: `
                    <span class="scitic-chat-badge">${escapeHtml(top.categoria)}</span>
                    <span class="scitic-chat-answer-title">${escapeHtml(top.titulo)}</span>
                `,
                bodyHtml: top.respuesta,
                footerHtml: `${sourceHtml}${alsoHtml}${formatLinksHtml(top.links)}`,
                chips: freshChips
            });
        }, delayMs);
    }

    function init(options) {
        currentContextSlug = (options && options.contextSlug) || null;
        if (!initialized) {
            buildIndex();
            createPanelDOM();
            startConversation(true);
            initialized = true;
        }
    }

    function open(initialQuery, contextSlug) {
        const wasInitialized = initialized;
        const contextChanged = contextSlug !== undefined && contextSlug !== currentContextSlug;
        if (contextSlug !== undefined) {
            currentContextSlug = contextSlug;
        }
        init({ contextSlug: currentContextSlug });

        if (wasInitialized && contextChanged && !initialQuery) {
            startConversation(true);
        }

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
