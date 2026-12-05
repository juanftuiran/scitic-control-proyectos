/**
 * =========================================================================
 * SCITIC S.A.S. — LANZADOR UNIVERSAL DIFERIDO DEL ASISTENTE VIRTUAL
 * =========================================================================
 * Script mínimo (~3 KB) incluido en todos los módulos.
 * Renderiza únicamente un botón compacto en la esquina inferior derecha.
 * El motor (MiniSearch), la biblioteca (help-kb.js) y los estilos del chat
 * NO se descargan ni ejecutan hasta que el usuario haga clic en el botón.
 */
(function (window, document) {
    'use strict';

    const ASSET_VER = '29';
    let loadPromise = null;

    function detectContextSlug() {
        const path = (window.location.pathname || '/').replace(/\/+$/, '').toLowerCase();

        if (path.includes('/herramientas/calculadora-tubos')) return 'calculadora-tubos';
        if (path.includes('/herramientas/loss-gen-app')) return 'loss-gen-app';
        if (path.includes('/herramientas/loss-fiber-app')) return 'loss-fiber-app';
        if (path.includes('/herramientas/informes-obra')) return 'informes-obra';
        if (path.endsWith('/sitios')) return 'glosario';

        const helpMatch = path.match(/^\/help\/([^/]+)$/);
        if (helpMatch) return helpMatch[1];

        const params = new URLSearchParams(window.location.search || '');
        const tema = (params.get('tema') || '').toLowerCase();
        if (tema) return tema;

        // Detección dinámica dentro de index.html (SPA)
        const isVisible = (id) => {
            const el = document.getElementById(id);
            return Boolean(el && el.style.display !== 'none' && el.offsetParent !== null);
        };
        if (isVisible('horasModule')) return 'horas';
        if (isVisible('gastosModule')) return 'gastos';
        if (isVisible('herramientasModule')) return 'herramientas';
        if (isVisible('moduleHubView') || isVisible('loginView')) return 'primeros-pasos';

        if (path.endsWith('/horas')) return 'horas';
        if (path.endsWith('/gastos')) return 'gastos';
        if (path.endsWith('/herramientas')) return 'herramientas';

        return 'primeros-pasos';
    }

    function loadScriptOnce(src) {
        return new Promise((resolve, reject) => {
            const s = document.createElement('script');
            s.src = src;
            s.async = false;
            s.onload = resolve;
            s.onerror = () => reject(new Error('Error al cargar ' + src));
            document.body.appendChild(s);
        });
    }

    function loadStylesheetOnce(href) {
        return new Promise((resolve) => {
            const link = document.createElement('link');
            link.rel = 'stylesheet';
            link.href = href;
            link.onload = resolve;
            link.onerror = resolve;
            document.head.appendChild(link);
        });
    }

    async function openChatbot(initialQuery) {
        const slug = detectContextSlug();

        if (window.SCITICHelpChatbot) {
            if (initialQuery) {
                window.SCITICHelpChatbot.open(initialQuery, slug);
            } else {
                window.SCITICHelpChatbot.toggle(slug);
            }
            return;
        }

        const fab = document.getElementById('btnOpenHelpChat');
        if (fab) {
            fab.disabled = true;
            fab.classList.add('is-loading');
        }

        try {
            if (!loadPromise) {
                loadPromise = (async () => {
                    await loadStylesheetOnce('/src/css/help-chatbot.css?v=' + ASSET_VER);
                    await loadScriptOnce('/src/js/help/minisearch.min.js?v=' + ASSET_VER);
                    await loadScriptOnce('/src/js/help/help-kb.js?v=' + ASSET_VER);
                    await loadScriptOnce('/src/js/help/help-chatbot.js?v=' + ASSET_VER);
                })();
            }
            await loadPromise;

            if (window.SCITICHelpChatbot) {
                window.SCITICHelpChatbot.open(initialQuery || '', slug);
            }
        } catch (err) {
            loadPromise = null;
            console.error(err);
        } finally {
            if (fab) {
                fab.disabled = false;
                fab.classList.remove('is-loading');
            }
        }
    }

    function injectLauncher() {
        if (document.getElementById('btnOpenHelpChat')) return;

        const style = document.createElement('style');
        style.id = 'scitic-chat-fab-style';
        style.textContent = `
            .scitic-chat-fab {
                position: fixed;
                right: 18px;
                bottom: 18px;
                z-index: 9999;
                width: 46px;
                height: 46px;
                padding: 0;
                border-radius: 50%;
                border: 1.5px solid rgba(255, 255, 255, 0.22);
                background: linear-gradient(135deg, var(--primary, #10b981), #059669);
                color: #ffffff;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
                box-shadow: 0 8px 22px rgba(16, 185, 129, 0.42);
                transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s ease;
            }
            .scitic-chat-fab:hover {
                transform: translateY(-2px) scale(1.06);
                box-shadow: 0 12px 26px rgba(16, 185, 129, 0.55);
            }
            .scitic-chat-fab:focus-visible {
                outline: 2px solid #ffffff;
                outline-offset: 2px;
            }
            .scitic-chat-fab.is-loading {
                opacity: 0.72;
                cursor: wait;
            }
            .scitic-chat-fab svg {
                width: 24px;
                height: 24px;
                display: block;
            }
            @media (max-width: 540px) {
                .scitic-chat-fab {
                    right: 14px;
                    bottom: 14px;
                    width: 44px;
                    height: 44px;
                }
            }
        `;
        document.head.appendChild(style);

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'btnOpenHelpChat';
        btn.className = 'scitic-chat-fab';
        btn.title = 'Asistente Virtual SCITIC';
        btn.setAttribute('aria-label', 'Abrir Asistente Virtual SCITIC');
        btn.setAttribute('aria-expanded', 'false');
        btn.setAttribute('aria-controls', 'sciticHelpChatPanel');
        // Icono compacto de Asistente Virtual (persona con diadema/auricular y micrófono)
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 13v-2a8 8 0 0 1 16 0v2"/>
                <rect x="2.5" y="12" width="3" height="5" rx="1.5"/>
                <rect x="18.5" y="12" width="3" height="5" rx="1.5"/>
                <circle cx="12" cy="10.5" r="3.2"/>
                <path d="M7.5 19.5a4.8 4.8 0 0 1 9 0"/>
                <path d="M20 17v1a2 2 0 0 1-2 2h-3"/>
            </svg>
        `;
        btn.addEventListener('click', function () {
            openChatbot('');
        });
        document.body.appendChild(btn);
    }

    window.openHelpChatbotLazy = openChatbot;

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', injectLauncher);
    } else {
        injectLauncher();
    }
})(window, document);
