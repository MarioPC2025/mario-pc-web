// Mario PC: menú, volver arriba, frases del pie y medición de clics a WhatsApp y visitas desde IA (todas las páginas con menú)
(function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    var hamburger = document.getElementById('hamburger');
    var mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        var setMobile = function (open) {
            mobileMenu.classList.toggle('open', open);
            hamburger.setAttribute('aria-expanded', String(open));
            hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
            var use = hamburger.querySelector('use');
            if (use) use.setAttribute('href', open ? '#i-x' : '#i-list');
        };
        hamburger.addEventListener('click', function () { setMobile(!mobileMenu.classList.contains('open')); });
        mobileMenu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMobile(false); }); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && mobileMenu.classList.contains('open')) { setMobile(false); hamburger.focus(); }
        });
    }

    var navEl = document.querySelector('nav.top');
    var backToTop = document.getElementById('backToTop');
    function onScroll() {
        if (navEl) navEl.classList.toggle('scrolled', window.scrollY > 20);
        if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 500);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    if (backToTop) backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });

    var footerEl = document.querySelector('.footer-copy');
    if (footerEl) {
        var phrases = [
            footerEl.textContent,
            '© 2026 Mario PC · Hecho con mucho café ☕',
            '© 2026 Mario PC · 100% libre de virus (el sitio, no siempre tu PC)',
            '© 2026 Mario PC · Si llegaste hasta acá, sos mi cliente ideal',
            '© 2026 Mario PC · Gracias por curiosear 🕵️'
        ];
        var idx = 0;
        footerEl.addEventListener('click', function () {
            idx = (idx + 1) % phrases.length;
            footerEl.style.opacity = '0';
            setTimeout(function () {
                footerEl.textContent = phrases[idx];
                footerEl.style.opacity = '1';
            }, 150);
        });
    }

    document.addEventListener('click', function (e) {
        var a = e.target.closest('a[href*="wa.me"]');
        if (a && window.gtag) gtag('event', 'whatsapp_click', { page_path: location.pathname, link_text: (a.textContent || '').trim().slice(0, 40) });
    });

    // Visitas que llegan desde una IA (ChatGPT, Perplexity, Gemini, Claude, Copilot...).
    // Google Analytics ya separa algunas en el canal "AI Assistant", pero no todas (Perplexity y Claude caen en "Referral").
    // Este evento las junta a todas en uno solo: "visita_ia", con el nombre de la IA en "ia". Se manda una vez por visita.
    // Para sumar otra IA, agregá una línea a la lista con el pedazo de su dominio y el nombre.
    var IAS = [
        ['chatgpt.com', 'ChatGPT'], ['chat.openai.com', 'ChatGPT'], ['openai.com', 'ChatGPT'],
        ['perplexity', 'Perplexity'],
        ['gemini.google', 'Gemini'], ['bard.google', 'Gemini'],
        ['claude.ai', 'Claude'],
        ['copilot.microsoft', 'Copilot'], ['bing.com/chat', 'Copilot'],
        ['deepseek', 'DeepSeek'], ['grok.com', 'Grok'], ['x.ai', 'Grok'],
        ['meta.ai', 'Meta AI'], ['you.com', 'You.com'], ['phind.com', 'Phind'], ['mistral.ai', 'Mistral']
    ];
    try {
        var utm = (new URLSearchParams(location.search).get('utm_source') || '').toLowerCase();
        var ref = '';
        try { if (document.referrer) ref = new URL(document.referrer).hostname.toLowerCase() + new URL(document.referrer).pathname.toLowerCase(); } catch (e) {}
        var ia = null;
        for (var i = 0; i < IAS.length && !ia; i++) {
            if (ref.indexOf(IAS[i][0]) !== -1 || utm.indexOf(IAS[i][0]) !== -1) ia = IAS[i][1];
        }
        var visto = false;
        try { visto = sessionStorage.getItem('mpc_visita_ia') === '1'; } catch (e) {}
        if (ia && !visto && window.gtag) {
            gtag('event', 'visita_ia', { ia: ia, page_path: location.pathname });
            try { sessionStorage.setItem('mpc_visita_ia', '1'); } catch (e) {}
        }
    } catch (e) {}
})();
