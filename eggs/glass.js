// Easter egg: AlexOS 26 (see EASTER-EGGS.md #18).
// Loaded by eggs/alex-menu.js the first time Alex is restarted, or by eggs/search.js when the Liquid Glass date is
// chosen. Either switches the site between its classic Aqua look and a see-through glass one; View › Reduce
// Transparency makes the glass frosted and solid. Nothing is saved, so a reload is always classic, and none of this
// is in the page's HTML.
(function () {
    if (window.alexGlass) return;
    const style = document.createElement('style');
    style.textContent = `
        /* ----- Materials: light, dark, and solid (Reduce Transparency, or the system setting) ----- */
        html.glass body.light {
            --g-pane: rgba(255, 255, 255, 0.58);
            --g-bar: rgba(255, 255, 255, 0.3);
            --g-pop: rgba(250, 250, 252, 0.6);
            --g-card: rgba(255, 255, 255, 0.5);
            --g-row: rgba(255, 255, 255, 0.75);
            --g-rim: rgba(255, 255, 255, 0.95);
            --g-edge: rgba(255, 255, 255, 0.6);
            --g-line: rgba(30, 40, 80, 0.12);
            --g-shine: rgba(255, 255, 255, 0.95);
            --g-shadow: 0 24px 60px rgba(40, 60, 120, 0.22), 0 2px 8px rgba(40, 60, 120, 0.1);
            --g-pill: rgba(255, 255, 255, 0.55);
            --g-ink: #222;
            /* Wallpaper blobs (drawn by .g-wall) and the flat colour the page ends in */
            --b1: rgba(255, 150, 190, 0.75);
            --b2: rgba(90, 170, 255, 0.8);
            --b3: rgba(255, 200, 120, 0.55);
            --b4: rgba(150, 120, 255, 0.6);
            --b5: rgba(90, 220, 180, 0.7);
            --b-end: #eaf3f6;
            background: linear-gradient(160deg, #e8f0ff 0%, #f5ecff 50%, #e4faf2 100%);
            background-color: #eaf3f6;
            background-repeat: no-repeat;
        }

        html.glass body.dark {
            --g-pane: rgba(22, 26, 42, 0.5);
            --g-bar: rgba(16, 18, 30, 0.35);
            --g-pop: rgba(34, 36, 50, 0.6);
            --g-card: rgba(255, 255, 255, 0.07);
            --g-row: rgba(255, 255, 255, 0.12);
            --g-rim: rgba(255, 255, 255, 0.3);
            --g-edge: rgba(255, 255, 255, 0.12);
            --g-line: rgba(0, 0, 0, 0.4);
            --g-shine: rgba(255, 255, 255, 0.22);
            --g-shadow: 0 24px 60px rgba(0, 0, 0, 0.5), 0 2px 8px rgba(0, 0, 0, 0.3);
            --g-pill: rgba(255, 255, 255, 0.16);
            --g-ink: #fff;
            --b1: rgba(130, 70, 230, 0.6);
            --b2: rgba(0, 130, 210, 0.55);
            --b3: rgba(220, 70, 150, 0.35);
            --b4: rgba(40, 90, 220, 0.4);
            --b5: rgba(0, 170, 150, 0.4);
            --b-end: #111a27;
            background: linear-gradient(160deg, #0f1426 0%, #171a33 50%, #0d1a24 100%);
            background-color: #111a27;
            background-repeat: no-repeat;
        }

        html.glass.glass-solid body.light {
            --g-pane: rgba(250, 250, 252, 0.94);
            --g-bar: rgba(246, 246, 248, 0.94);
            --g-pop: rgba(246, 246, 248, 0.97);
            --g-card: #ffffff;
            --g-row: rgba(0, 0, 0, 0.05);
        }

        html.glass.glass-solid body.dark {
            --g-pane: rgba(34, 38, 52, 0.95);
            --g-bar: rgba(34, 36, 46, 0.95);
            --g-pop: rgba(44, 46, 58, 0.97);
            --g-card: rgba(255, 255, 255, 0.06);
        }

        @media (prefers-reduced-transparency: reduce) {
            html.glass body.light {
                --g-pane: rgba(250, 250, 252, 0.94);
                --g-bar: rgba(246, 246, 248, 0.94);
                --g-pop: rgba(246, 246, 248, 0.97);
                --g-card: #ffffff;
                --g-row: rgba(0, 0, 0, 0.05);
            }

            html.glass body.dark {
                --g-pane: rgba(34, 38, 52, 0.95);
                --g-bar: rgba(34, 36, 46, 0.95);
                --g-pop: rgba(44, 46, 58, 0.97);
                --g-card: rgba(255, 255, 255, 0.06);
            }
        }

        /* ----- Wallpaper: soft blobs that drift very slowly, about a minute each way ----- */
        /* Covers the whole page, not the screen (height set by script), so nothing changes under Safari's toolbar.
           The blobs only move by transform, so no script runs per frame. */
        .g-wall {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            z-index: -1;
            overflow: hidden;
            pointer-events: none;
        }

        .g-wall i {
            position: absolute;
            animation: g-drift-a 60s ease-in-out infinite alternate;
        }

        .g-wall .g-b1 {
            left: -40%;
            top: -22%;
            width: 96%;
            height: 72%;
            background: radial-gradient(closest-side, var(--b1), transparent 72%);
            animation-duration: 61s;
            animation-delay: -17s;
        }

        .g-wall .g-b2 {
            left: 48%;
            top: -26%;
            width: 92%;
            height: 68%;
            background: radial-gradient(closest-side, var(--b2), transparent 72%);
            animation-name: g-drift-b;
            animation-duration: 73s;
            animation-delay: -41s;
        }

        .g-wall .g-b3 {
            left: 20%;
            top: 18%;
            width: 100%;
            height: 60%;
            background: radial-gradient(closest-side, var(--b3), transparent 72%);
            animation-name: g-drift-c;
            animation-duration: 67s;
            animation-delay: -9s;
        }

        .g-wall .g-b4 {
            left: -30%;
            top: 26%;
            width: 104%;
            height: 72%;
            background: radial-gradient(closest-side, var(--b4), transparent 72%);
            animation-duration: 79s;
            animation-delay: -33s;
            animation-direction: alternate-reverse;
        }

        .g-wall .g-b5 {
            left: 34%;
            top: 56%;
            width: 112%;
            height: 72%;
            background: radial-gradient(closest-side, var(--b5), transparent 72%);
            animation-name: g-drift-b;
            animation-duration: 71s;
            animation-delay: -52s;
            animation-direction: alternate-reverse;
        }

        /* The bottom fades to one flat colour, which also fills any space below the page */
        .g-wall .g-end {
            left: 0;
            bottom: 0;
            width: 100%;
            height: 240px;
            background: linear-gradient(180deg, transparent, var(--b-end));
            animation: none;
        }

        @keyframes g-drift-a {
            50% {
                transform: translate(9%, 5%) scale(1.1);
            }

            100% {
                transform: translate(-4%, 9%) scale(0.94);
            }
        }

        @keyframes g-drift-b {
            50% {
                transform: translate(-8%, 6%) scale(0.92);
            }

            100% {
                transform: translate(5%, -4%) scale(1.08);
            }
        }

        @keyframes g-drift-c {
            50% {
                transform: translate(6%, -7%) scale(1.12);
            }

            100% {
                transform: translate(-7%, 3%) scale(1);
            }
        }

        /* Still with Reduce Transparency (the blobs barely show through) and with reduced motion */
        html.glass-solid .g-wall i {
            animation-play-state: paused;
        }

        @media (prefers-reduced-transparency: reduce) {
            .g-wall i {
                animation-play-state: paused;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .g-wall i {
                animation: none;
            }
        }

        /* --g-lens is set by script in desktop Chrome only (refraction at the edges); elsewhere it's empty */
        html.glass .menu-bar,
        html.glass .container .window,
        html.glass .menu-dropdown,
        html.glass .mac-alert,
        html.glass .about-window,
        html.glass .spotlight {
            -webkit-backdrop-filter: blur(24px) saturate(1.8);
            backdrop-filter: var(--g-lens,) blur(24px) saturate(1.8);
        }

        /* ----- Menu bar: see-through, with soft pills for open menus ----- */
        html.glass .light .menu-bar,
        html.glass .dark .menu-bar {
            background: var(--g-bar);
            border-bottom: none;
            box-shadow: inset 0 -1px 0 var(--g-edge);
            -webkit-backdrop-filter: blur(14px) saturate(1.8);
            backdrop-filter: var(--g-lens,) blur(14px) saturate(1.8);
        }

        html.glass .menu-bar .menu-item {
            border-radius: 7px;
        }

        html.glass .light .menu-bar .menu-item.is-open,
        html.glass .dark .menu-bar .menu-item.is-open {
            background-color: var(--g-pill);
            color: var(--g-ink);
        }

        @media (hover: hover) {

            html.glass .light .menu-bar .menu-item:hover,
            html.glass .dark .menu-bar .menu-item:hover {
                background-color: var(--g-pill);
                color: var(--g-ink);
            }
        }

        /* Light/dark switch: a capsule with a pill knob that stretches while pressed */
        html.glass .light .theme-toggle,
        html.glass .dark .theme-toggle {
            border: none;
            box-shadow: inset 0 0 0 0.5px var(--g-line), inset 0 1px 2px rgba(0, 0, 0, 0.12);
        }

        html.glass .light .theme-toggle {
            background: rgba(120, 120, 128, 0.3);
        }

        html.glass .dark .theme-toggle {
            background: rgb(0, 122, 255);
        }

        html.glass .light .theme-toggle::before,
        html.glass .dark .theme-toggle::before {
            top: 2px;
            left: 2px;
            width: 20px;
            height: 12px;
            border-radius: 6px;
            background: linear-gradient(180deg, #ffffff 0%, #f1f1f4 100%);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3), inset 0 0 0 0.5px rgba(0, 0, 0, 0.05);
        }

        html.glass .dark .theme-toggle::before {
            transform: translateX(16px);
        }

        html.glass .light .theme-toggle:active::before,
        html.glass .dark .theme-toggle:active::before {
            width: 24px;
        }

        html.glass .dark .theme-toggle:active::before {
            transform: translateX(12px);
        }

        /* ----- The main window: one frosted pane with a bright rim ----- */
        html.glass .container .window {
            position: relative;
            border-radius: 24px;
            background: var(--g-pane);
            box-shadow: var(--g-shadow), 0 0 0 0.5px var(--g-line);
        }

        html.glass .container .window::after {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            pointer-events: none;
            box-shadow: inset 0 1px 0 var(--g-rim), inset 0 0 0 1px var(--g-edge);
        }

        html.glass .container .title-bar,
        html.glass .about-window .title-bar {
            height: 34px;
            padding: 0 16px;
        }

        html.glass .light .title-bar,
        html.glass .dark .title-bar,
        html.glass .light .about-window .title-bar,
        html.glass .dark .about-window .title-bar {
            background: transparent;
            border-bottom-color: transparent;
        }

        html.glass .window-title {
            font-weight: 600;
            opacity: 0.75;
        }

        html.glass .light .profile-card,
        html.glass .dark .profile-card {
            background: transparent;
        }

        html.glass .light .headshot {
            border-color: rgba(255, 255, 255, 0.9);
        }

        html.glass .dark .headshot {
            border-color: rgba(255, 255, 255, 0.35);
        }

        html.glass .headshot {
            box-shadow: 0 0 0 0.5px var(--g-line), 0 10px 30px rgba(30, 50, 110, 0.25);
        }

        /* ----- Links: glass platters; rows light up under the pointer and squish when pressed ----- */
        html.glass .light .menu-section,
        html.glass .dark .menu-section {
            padding: 5px;
            border: none;
            border-radius: 22px;
            background: var(--g-card);
            box-shadow: inset 0 1px 0 var(--g-rim), inset 0 0 0 1px var(--g-edge), 0 0 0 0.5px var(--g-line),
                0 6px 20px rgba(30, 50, 110, 0.08);
        }

        html.glass .light .stacked-menu .menu-item,
        html.glass .dark .stacked-menu .menu-item {
            border-bottom: none;
            border-radius: 17px;
            overflow: hidden;
            transition: background-color 0.2s ease, box-shadow 0.2s ease, transform 0.55s cubic-bezier(0.3, 1.7, 0.5, 1);
        }

        html.glass .stacked-menu .menu-item::before {
            content: '';
            position: absolute;
            inset: 0;
            border-radius: inherit;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.25s ease;
            background: radial-gradient(140px circle at var(--gx, 50%) var(--gy, 0%), var(--g-shine), transparent 70%);
        }

        html.glass .stacked-menu .menu-icon,
        html.glass .stacked-menu .menu-text {
            position: relative;
        }

        @media (hover: none) {

            html.glass .light .stacked-menu .menu-item:hover,
            html.glass .dark .stacked-menu .menu-item:hover {
                background-color: transparent;
            }

            html.glass .light .menu-bar .menu-item:hover:not(.is-open),
            html.glass .dark .menu-bar .menu-item:hover:not(.is-open) {
                background-color: transparent;
                color: inherit;
            }
        }

        html.glass .light .stacked-menu .menu-item:active,
        html.glass .dark .stacked-menu .menu-item:active {
            background-color: var(--g-row);
            box-shadow: inset 0 1px 0 var(--g-rim), inset 0 0 0 1px var(--g-edge);
            transform: scale(0.97);
            transition-duration: 0.2s, 0.2s, 0.12s;
        }

        html.glass .stacked-menu .menu-item:active::before {
            opacity: 1;
        }

        @media (hover: hover) {

            html.glass .light .stacked-menu .menu-item:hover,
            html.glass .dark .stacked-menu .menu-item:hover {
                background-color: var(--g-row);
                box-shadow: inset 0 1px 0 var(--g-rim), inset 0 0 0 1px var(--g-edge);
            }

            html.glass .stacked-menu .menu-item:hover::before {
                opacity: 1;
            }
        }

        /* ----- Menus, alerts, About This Alex, Force Quit and Search ----- */
        html.glass .light .menu-dropdown,
        html.glass .dark .menu-dropdown,
        html.glass .light .mac-alert,
        html.glass .dark .mac-alert,
        html.glass .light .about-window,
        html.glass .dark .about-window,
        html.glass .light .spotlight,
        html.glass .dark .spotlight {
            background: var(--g-pop);
            border: none;
            box-shadow: var(--g-shadow), 0 0 0 0.5px var(--g-line), inset 0 1px 0 var(--g-rim), inset 0 0 0 1px var(--g-edge);
        }

        html.glass .menu-dropdown {
            padding: 6px;
            border-radius: 14px;
        }

        html.glass .menu-row {
            border-radius: 8px;
        }

        html.glass .menu-sep {
            margin: 5px 12px;
        }

        html.glass .mac-alert {
            border-radius: 22px;
        }

        html.glass .mac-alert-ok,
        html.glass .sys-btns button,
        html.glass .about-btn,
        html.glass .fq-go {
            border-radius: 999px;
        }

        html.glass .about-window {
            border-radius: 22px;
        }

        html.glass .light .about-body,
        html.glass .dark .about-body,
        html.glass .light .fq-body,
        html.glass .dark .fq-body {
            background: transparent;
        }

        html.glass .spotlight {
            border-radius: 0 0 16px 16px;
        }

        html.glass .light .spot-head,
        html.glass .dark .spot-head {
            background: transparent;
            border-bottom-color: var(--g-line);
        }

        /* The shimmer when Search switches the look: a band of light sweeps across, and the look changes under it */
        .g-shimmer {
            position: fixed;
            inset: 0;
            z-index: 1004;
            overflow: hidden;
            pointer-events: none;
        }

        .g-shimmer::before {
            content: '';
            position: absolute;
            top: 0;
            bottom: 0;
            left: -100%;
            width: 300%;
            background: linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.85) 48%,
                    rgba(200, 230, 255, 0.9) 50%, rgba(255, 255, 255, 0.85) 52%, transparent 62%);
            animation: g-sweep 0.9s ease-in-out forwards;
        }

        .dark .g-shimmer::before {
            background: linear-gradient(105deg, transparent 38%, rgba(255, 255, 255, 0.4) 48%,
                    rgba(180, 210, 255, 0.5) 50%, rgba(255, 255, 255, 0.4) 52%, transparent 62%);
        }

        @keyframes g-sweep {
            from {
                transform: translateX(-34%);
            }

            to {
                transform: translateX(34%);
            }
        }

        @media (prefers-reduced-motion: reduce) {

            html.glass .light .stacked-menu .menu-item,
            html.glass .dark .stacked-menu .menu-item {
                transition: background-color 0.2s ease, box-shadow 0.2s ease;
            }

            html.glass .light .stacked-menu .menu-item:active,
            html.glass .dark .stacked-menu .menu-item:active {
                transform: none;
            }
        }
    `;
    document.head.appendChild(style);

    const root = document.documentElement;
    const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ----- The highlight on the links follows the pointer (and jumps to where a finger lands) -----

    function shine(e) {
        if (reduceMotion() || !e.target.closest) return;
        const item = e.target.closest('.stacked-menu .menu-item');
        if (!item) return;
        const r = item.getBoundingClientRect();
        item.style.setProperty('--gx', Math.round(e.clientX - r.left) + 'px');
        item.style.setProperty('--gy', Math.round(e.clientY - r.top) + 'px');
    }

    // iOS Safari only applies :active (the squish) when the page listens for touches
    const noop = () => {};

    // ----- Refraction, desktop Chrome only -----
    // Chrome can run an SVG filter on what's behind an element (Safari and Firefox can't yet), so there the glass
    // bends the page near its edges. Each surface gets a displacement map drawn for its own size and corners.

    const LENSES = [
        // [selector, corner radius, bezel width, strength]
        ['.menu-bar', 0, 10, 12],
        ['.menu-dropdown', 14, 14, 26],
        ['.mac-alert', 22, 18, 30],
        ['.about-window', 22, 18, 30],
        ['.spotlight', 16, 14, 26]
    ];
    const canLens = !!(navigator.userAgentData && navigator.userAgentData.brands.some((b) => /Chromium/.test(b.brand))) &&
        matchMedia('(pointer: fine)').matches;
    const NS = 'http://www.w3.org/2000/svg';
    let defs = null, sizer = null, finder = null, lensCount = 0;
    const lensed = new Map();

    // A displacement map: red and green push each point inwards near the edges, more strongly closer to the edge
    function lensMap(w, h, r, bezel) {
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        const img = ctx.createImageData(w, h), d = img.data;
        const hx = w / 2 - r, hy = h / 2 - r;
        for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
                const px = x + 0.5 - w / 2, py = y + 0.5 - h / 2;
                const qx = Math.abs(px) - hx, qy = Math.abs(py) - hy;
                let dist, nx = 0, ny = 0;
                if (qx > 0 && qy > 0) {
                    const l = Math.hypot(qx, qy);
                    dist = r - l;
                    nx = (qx / l) * Math.sign(px);
                    ny = (qy / l) * Math.sign(py);
                } else if (qx > qy) {
                    dist = r - qx;
                    nx = Math.sign(px);
                } else {
                    dist = r - qy;
                    ny = Math.sign(py);
                }
                const t = dist < bezel ? 1 - Math.max(0, dist) / bezel : 0;
                const m = t * t * 127;
                const i = (y * w + x) * 4;
                d[i] = 128 - nx * m;
                d[i + 1] = 128 - ny * m;
                d[i + 2] = 128;
                d[i + 3] = 255;
            }
        }
        ctx.putImageData(img, 0, 0);
        return c.toDataURL();
    }

    function drawLens(el) {
        const spec = lensed.get(el);
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
        if (!w || !h || (spec.w === w && spec.h === h)) return;
        spec.w = w;
        spec.h = h;
        const [, radius, bezel, scale] = spec.lens;
        const r = Math.min(radius, w / 2, h / 2);
        spec.filter.setAttribute('width', w);
        spec.filter.setAttribute('height', h);
        const map = spec.filter.firstChild;
        map.setAttribute('width', w);
        map.setAttribute('height', h);
        map.setAttribute('href', lensMap(w, h, r, Math.min(bezel, h / 2)));
        spec.filter.lastChild.setAttribute('scale', scale);
        el.style.setProperty('--g-lens', `url(#${spec.filter.id})`);
    }

    function addLens(el, lens) {
        if (lensed.has(el)) return;
        const filter = document.createElementNS(NS, 'filter');
        filter.id = 'g-lens-' + (++lensCount);
        filter.setAttribute('x', 0);
        filter.setAttribute('y', 0);
        filter.setAttribute('filterUnits', 'userSpaceOnUse');
        filter.setAttribute('color-interpolation-filters', 'sRGB');
        filter.innerHTML = '<feImage x="0" y="0" preserveAspectRatio="none" result="map"/>' +
            '<feDisplacementMap in="SourceGraphic" in2="map" xChannelSelector="R" yChannelSelector="G"/>';
        defs.appendChild(filter);
        lensed.set(el, { lens, filter, w: 0, h: 0 });
        sizer.observe(el);
    }

    function findLenses() {
        LENSES.forEach((lens) => document.querySelectorAll(lens[0]).forEach((el) => addLens(el, lens)));
    }

    function lensOn() {
        if (!canLens) return;
        if (!defs) {
            const svg = document.createElementNS(NS, 'svg');
            svg.setAttribute('aria-hidden', 'true');
            svg.setAttribute('width', 0);
            svg.setAttribute('height', 0);
            svg.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
            defs = document.createElementNS(NS, 'defs');
            svg.appendChild(defs);
            document.body.appendChild(svg);
        }
        let pending = false;
        sizer = new ResizeObserver((entries) => {
            const els = entries.map((e) => e.target);
            if (pending) return;
            pending = true;
            requestAnimationFrame(() => {
                pending = false;
                els.forEach((el) => lensed.has(el) && drawLens(el));
            });
        });
        // Menus, alerts and panels are built the first time they're used
        finder = new MutationObserver(findLenses);
        finder.observe(document.body, { childList: true });
        findLenses();
    }

    function lensOff() {
        if (!sizer) return;
        sizer.disconnect();
        finder.disconnect();
        sizer = finder = null;
        lensed.forEach((spec, el) => {
            el.style.removeProperty('--g-lens');
            spec.filter.remove();
        });
        lensed.clear();
    }

    // ----- Wallpaper layer -----

    let wall = null, wallSizer = null;

    // As tall as the page (measured with the layer itself shrunk, so it never holds the page open)
    function fitWall() {
        if (!wall) return;
        wall.style.height = '0';
        wall.style.height = root.scrollHeight + 'px';
    }

    function wallOn() {
        wall = document.createElement('div');
        wall.className = 'g-wall';
        wall.setAttribute('aria-hidden', 'true');
        wall.innerHTML = '<i class="g-b1"></i><i class="g-b2"></i><i class="g-b3"></i><i class="g-b4"></i><i class="g-b5"></i>' +
            '<i class="g-end"></i>';
        document.body.prepend(wall);
        fitWall();
        wallSizer = new ResizeObserver(fitWall);
        wallSizer.observe(document.body);
        window.addEventListener('resize', fitWall);
    }

    function wallOff() {
        if (!wall) return;
        wallSizer.disconnect();
        window.removeEventListener('resize', fitWall);
        wall.remove();
        wall = wallSizer = null;
    }

    // ----- On and off -----

    function set(on) {
        if (on === root.classList.contains('glass')) return;
        root.classList.toggle('glass', on);
        if (on) {
            document.addEventListener('pointermove', shine, { passive: true });
            document.addEventListener('pointerdown', shine, { passive: true });
            document.addEventListener('touchstart', noop, { passive: true });
            wallOn();
            lensOn();
        } else {
            root.classList.remove('glass-solid');
            document.removeEventListener('pointermove', shine);
            document.removeEventListener('pointerdown', shine);
            document.removeEventListener('touchstart', noop);
            wallOff();
            lensOff();
        }
    }

    // From Search: switch with a shimmer instead of a restart. The look changes as the light crosses the middle.
    let shimmering = false;
    function flip(on) {
        if (shimmering) return;
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return set(on);
        shimmering = true;
        const band = document.createElement('div');
        band.className = 'g-shimmer';
        band.setAttribute('aria-hidden', 'true');
        document.body.appendChild(band);
        setTimeout(() => set(on), 430);
        setTimeout(() => {
            band.remove();
            shimmering = false;
        }, 950);
    }

    // View › Reduce Transparency
    function solid() {
        const on = root.classList.toggle('glass-solid');
        try { _gs('event', on ? 'Transparency reduced' : 'Transparency restored'); } catch (e) { /* analytics unavailable */ }
    }

    window.alexGlass = { set, flip, solid };
})();
