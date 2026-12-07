(function() {
    const h = document.documentElement;

    // Theme initialization (light/dark)
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    h.setAttribute('data-theme', theme);

    // Language initialization
    const savedLang = localStorage.getItem('lang');
    const browserLang = (navigator.language || '').split('-')[0];
    const lang = (savedLang === 'ru' || savedLang === 'en')
        ? savedLang
        : (['ru','kk','be','uk'].includes(browserLang) ? 'ru' : 'en');
    h.setAttribute('data-lang', lang);
    h.setAttribute('lang', lang);

    // GIF theme initialization
    // Mirrors GIF_CONFIG / GIF_THEME_COLORS in core.js — keep in sync
    const gifIndex = localStorage.getItem('gifIndex');
    if (gifIndex !== null) {
        const ti = parseInt(gifIndex, 10);
        const themes = ['ursa','brew','fura','storm','invoker','meepo','bh','axe'];
        const colors = ['#141218','#14110f','#121511','#13171a','#0e0e0e','#191113','#15130f','#1a1110'];
        if (!isNaN(ti) && ti >= 0 && ti <= 7) {
            h.setAttribute('data-gif-theme', themes[ti]);
            const meta = document.getElementById('theme-color-meta');
            if (meta) meta.setAttribute('content', colors[ti]);
        }
    }

    // Boot overlay, first visit of the session only. The markup sits in each page
    // right after <body> and is hidden unless .is-booting is set here, so a broken
    // script can never leave a visitor staring at a blank overlay. See .boot in shared.css.
    let booting = true;
    try {
        booting = !sessionStorage.getItem('lepexBooted');
    } catch (e) {
        booting = false;
    }
    if (!booting) {
        document.addEventListener('DOMContentLoaded', () => {
            const overlay = document.getElementById('boot');
            if (overlay) overlay.remove();
        }, { once: true });
        return;
    }

    h.classList.add('is-booting');
    // Watchdog: whatever happens below, the page opens after 3.5 s.
    window.setTimeout(() => h.classList.remove('is-booting'), 3500);

    const MIN_MS = 400;
    // A hard cap: a slow network or a stalled request must never hold the page
    // behind the overlay.
    const MAX_MS = 2500;
    const started = performance.now();
    const GIFS = [
        '/assets/previews/gif-themes/ursa.gif',
        '/assets/previews/gif-themes/brew.gif',
        '/assets/previews/gif-themes/fura.gif',
        '/assets/previews/gif-themes/storm.gif',
        '/assets/previews/gif-themes/invoker.gif',
        '/assets/previews/gif-themes/meepo.gif',
        '/assets/previews/gif-themes/bh.gif',
        '/assets/previews/gif-themes/axe.gif'
    ];

    function preloadImages(urls) {
        return Promise.all(urls.map((url) => new Promise((resolve) => {
            const img = new Image();
            img.onload = img.onerror = resolve;
            img.src = url;
        })));
    }

    function fontsReady() {
        if (!document.fonts) return Promise.resolve();
        // Both fonts are self-hosted; icons come from a small subset file that is
        // preloaded in <head> and hidden by font-display:block until it is ready.
        const icons = Array.from(document.querySelectorAll('.material-symbols-outlined'))
            .map((el) => el.textContent.trim())
            .filter(Boolean)
            .join(' ');
        return Promise.all([
            document.fonts.ready,
            document.fonts.load('1em "Satoshi"', 'lepex'),
            document.fonts.load('24px "Material Symbols Outlined"', icons)
        ]).catch(() => {});
    }

    function pageReady() {
        return new Promise((resolve) => {
            if (document.readyState === 'complete') resolve();
            else window.addEventListener('load', resolve, { once: true });
        });
    }

    function finish() {
        const overlay = document.getElementById('boot');
        try { sessionStorage.setItem('lepexBooted', '1'); } catch (e) {}
        if (!overlay) {
            h.classList.remove('is-booting');
            return;
        }
        overlay.classList.add('is-done');
        const done = () => {
            h.classList.remove('is-booting');
            overlay.remove();
        };
        overlay.addEventListener('transitionend', done, { once: true });
        window.setTimeout(done, 450);
    }

    document.addEventListener('DOMContentLoaded', () => {
        // discord.js starts its Lanyard request as soon as it runs and resolves
        // this promise once the avatar and activity art are decoded. Waiting on
        // it here means the card is already filled in when the overlay fades.
        // On pages without the card the global is undefined.
        const discord = window.__discordReady || Promise.resolve();
        Promise.race([
            Promise.all([fontsReady(), pageReady(), preloadImages(GIFS), discord]),
            new Promise((resolve) => window.setTimeout(resolve, MAX_MS))
        ]).then(() => {
            window.setTimeout(finish, Math.max(0, MIN_MS - (performance.now() - started)));
        });
    }, { once: true });
})();
