// Easter egg: the menu-bar logo's menu (see EASTER-EGGS.md #17).
// Loaded by index.html when that menu first opens. Holds Force Quit, Sleep (the screensaver), Restart,
// Shut Down and Log Out. Nothing here is in the page's HTML, so search engines and AI crawlers never see it.
(function () {
    const style = document.createElement('style');
    style.textContent = `
        /* ----- Two-button alert (Shut Down, Log Out), built on the page's .mac-alert ----- */
        .sys-btns {
            display: flex;
            gap: 8px;
            margin-top: 16px;
        }

        .sys-btns button {
            flex: 1;
            padding: 5px 4px;
            border: none;
            border-radius: 6px;
            font: inherit;
            font-size: 13px;
            cursor: pointer;
        }

        .sys-btns .sys-ok {
            background: rgb(0, 122, 255);
            color: white;
        }

        .light .sys-btns .sys-cancel {
            background: #ffffff;
            box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15), 0 1px 1px rgba(0, 0, 0, 0.08);
            color: #333;
        }

        .dark .sys-btns .sys-cancel {
            background: rgba(255, 255, 255, 0.18);
            color: #e0e0e0;
        }

        .sys-btns button:active {
            filter: brightness(0.9);
        }

        .sys-btns button:focus-visible {
            outline: 2px solid rgb(0, 122, 255);
            outline-offset: 2px;
        }

        /* ----- Force Quit window (uses the About panel's window styles) ----- */
        .fq-panel {
            position: fixed;
            inset: 0 0 auto 0;
            z-index: 999;
            width: min(340px, calc(100vw - 32px));
            margin: clamp(40px, 12vh, 120px) auto 0;
            isolation: isolate;
        }

        .fq-panel .window-title {
            white-space: nowrap;
        }

        .fq-body {
            padding: 14px 16px 16px;
            font-size: 13px;
        }

        .light .fq-body {
            background: #ffffff;
        }

        .dark .fq-body {
            background: #2d3748;
        }

        .fq-intro {
            font-size: 12px;
            line-height: 1.4;
            opacity: 0.8;
            margin-bottom: 10px;
        }

        .fq-list {
            border-radius: 4px;
            padding: 2px 0;
            outline: none;
            -webkit-user-select: none;
            user-select: none;
        }

        .light .fq-list {
            border: 1px solid rgba(0, 0, 0, 0.18);
            background: #ffffff;
        }

        .dark .fq-list {
            border: 1px solid rgba(255, 255, 255, 0.18);
            background: rgba(0, 0, 0, 0.2);
        }

        .fq-list:focus-visible {
            box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.45);
        }

        .fq-row {
            display: flex;
            align-items: center;
            gap: 8px;
            padding: 3px 8px;
            cursor: default;
            touch-action: manipulation;
            -webkit-tap-highlight-color: transparent;
        }

        .fq-row .fq-icon {
            width: 18px;
            text-align: center;
            flex-shrink: 0;
        }

        .fq-row img.fq-icon {
            height: 18px;
            border-radius: 50%;
            object-fit: cover;
        }

        .fq-row .fq-hung {
            color: #d70015;
        }

        .dark .fq-row .fq-hung {
            color: #ff6b6b;
        }

        .fq-row[aria-selected="true"] {
            background: rgba(0, 122, 255, 0.9);
            color: white;
        }

        .fq-row[aria-selected="true"] .fq-hung {
            color: inherit;
        }

        @media (pointer: coarse) {
            .fq-row {
                padding-top: 8px;
                padding-bottom: 8px;
            }
        }

        .fq-foot {
            margin-top: 14px;
            text-align: right;
        }

        .fq-go {
            padding: 4px 16px;
            border: none;
            border-radius: 6px;
            background: rgb(0, 122, 255);
            color: white;
            font: inherit;
            font-size: 13px;
            cursor: pointer;
        }

        .fq-go:active {
            filter: brightness(0.9);
        }

        .fq-go:focus-visible {
            outline: 2px solid rgb(0, 122, 255);
            outline-offset: 2px;
        }

        /* ----- Full-screen states: sleep, shut down, restart ----- */
        /* Covers the whole page rather than the screen: iOS Safari doesn't draw fixed layers under its
           floating toolbar, so a fixed one leaves a band of page showing there. Its height is set by script. */
        .sys-screen {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 1005;
            background: #000;
            opacity: 0;
            transition: opacity 0.5s ease;
            overflow: hidden;
            outline: none;
            touch-action: none;
            -webkit-user-select: none;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
        }

        .sys-screen.is-on {
            opacity: 1;
        }

        .sys-screen.is-sleep {
            background: rgba(0, 0, 0, 0.9);
            cursor: none;
        }

        /* The page behind matches the screen, so overscroll and Safari's toolbar tint match too */
        html.sys-dark,
        html.sys-dark body {
            overflow: hidden;
            background: var(--sys-bg, #000) !important;
        }

        /* The part of the screen that's visible, placed by script; everything shown goes in here */
        .sys-stage {
            position: absolute;
            left: 0;
            width: 100%;
            overflow: hidden;
        }

        .sys-drift {
            position: absolute;
            top: 0;
            left: 0;
            border-radius: 50%;
            object-fit: cover;
            opacity: 0.85;
            box-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
            will-change: transform;
        }

        /* Shut down: a classic Mac alert box on a plain grey desktop (the same in both themes, as on a classic Mac) */
        .sys-screen.is-classic {
            background: #9a9a9a;
        }

        .sys-safe,
        .sys-hint {
            position: absolute;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .sys-safe {
            top: 40%;
            left: 50%;
            width: min(320px, calc(100% - 32px));
            transform: translate(-50%, -50%);
            padding: 3px;
            border: 1px solid #000;
            background: #fff;
            box-shadow: 2px 2px 0 #000;
            color: #000;
        }

        .sys-safe-inner {
            display: flex;
            align-items: center;
            gap: 14px;
            padding: 16px;
            border: 2px solid #000;
            font-size: 14px;
            font-weight: 600;
            line-height: 1.35;
        }

        .sys-safe-inner canvas {
            flex-shrink: 0;
            width: 32px;
            height: 32px;
        }

        .sys-hint {
            top: calc(40% + 64px);
            left: 16px;
            right: 16px;
            text-align: center;
            color: #222;
            font-size: 12px;
            transition-duration: 0.8s;
        }

        .sys-safe.is-on,
        .sys-hint.is-on {
            opacity: 1;
        }

        /* Start-up screen */
        .sys-screen.is-boot .sys-stage {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 28px;
            padding-bottom: 10vh;
        }

        .light .sys-screen.is-boot {
            background: #e3e3e3;
            color: #333;
        }

        .dark .sys-screen.is-boot {
            background: #000;
            color: #ddd;
        }

        .sys-boot-face {
            width: 128px;
            height: 128px;
        }

        .sys-px {
            image-rendering: crisp-edges;
            image-rendering: pixelated;
        }

        .sys-bar {
            width: 180px;
            height: 5px;
            border-radius: 3px;
            overflow: hidden;
            background: rgba(127, 127, 127, 0.3);
        }

        .sys-fill {
            height: 100%;
            background: currentColor;
            transform-origin: left;
            transform: scaleX(0);
        }

        .sys-caption {
            height: 1em;
            margin-top: -14px;
            font-size: 12px;
            opacity: 0.6;
        }

        @media (prefers-reduced-motion: reduce) {

            .sys-screen,
            .sys-safe,
            .sys-hint {
                transition-duration: 0.15s;
            }
        }
    `;
    document.head.appendChild(style);

    const root = document.documentElement;
    const win = document.querySelector('.container > .window');
    const HEADSHOT = 'images/alex-brooks-side.webp';
    const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = (name) => { try { _gs('event', name); } catch (e) { /* analytics unavailable */ } };
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const viewW = () => (window.visualViewport ? visualViewport.width : innerWidth);
    const viewH = () => (window.visualViewport ? visualViewport.height : innerHeight);

    // Where focus goes afterwards: back to the menu if it was used by keyboard, otherwise nowhere
    function giveBack(returnTo) {
        if (returnTo) returnTo.focus({ preventScroll: true });
        else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    }

    // If the window was closed (the Alex.app desktop or its game), bring it back first
    function windowBack() {
        if (root.classList.contains('win-closed')) document.dispatchEvent(new CustomEvent('alex:show-window'));
    }

    // ----- Two-button alert -----
    // Resolves 'ok', 'cancel' or, when `seconds` runs out, 'timeout'. `text` can be a function of the seconds left.

    let dlg, dlgDone = null;

    function ask(opts, returnTo) {
        if (!dlg) {
            dlg = document.createElement('div');
            dlg.className = 'mac-alert sys-dialog';
            dlg.setAttribute('role', 'alertdialog');
            dlg.setAttribute('aria-labelledby', 'sys-dialog-title');
            dlg.setAttribute('aria-describedby', 'sys-dialog-text');
            dlg.innerHTML = `
                <img src="${HEADSHOT}" alt="" width="56" height="56">
                <p class="mac-alert-title" id="sys-dialog-title"></p>
                <p class="mac-alert-text" id="sys-dialog-text"></p>
                <div class="sys-btns">
                    <button type="button" class="sys-cancel"></button>
                    <button type="button" class="sys-ok"></button>
                </div>`;
            dlg.querySelector('.sys-cancel').addEventListener('click', () => dlgDone && dlgDone('cancel'));
            dlg.querySelector('.sys-ok').addEventListener('click', () => dlgDone && dlgDone('ok'));
            dlg.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    if (dlgDone) dlgDone('cancel');
                } else if (e.key === 'Tab') {
                    // Keep focus on the two buttons
                    e.preventDefault();
                    const b = [...dlg.querySelectorAll('button')];
                    b[(b.indexOf(document.activeElement) + 1) % 2].focus();
                }
            });
            // A click outside cancels, and goes no further
            document.addEventListener('click', (e) => {
                if (!dlgDone || dlg.contains(e.target)) return;
                e.preventDefault();
                e.stopPropagation();
                dlgDone('cancel');
            }, true);
            document.body.appendChild(dlg);
        }

        return new Promise((resolve) => {
            let left = opts.seconds, timer = null;
            const p = dlg.querySelector('.mac-alert-text');
            const render = () => { p.textContent = typeof opts.text === 'function' ? opts.text(left) : opts.text; };
            dlg.querySelector('.mac-alert-title').textContent = opts.title;
            dlg.querySelector('.sys-cancel').textContent = 'Cancel';
            dlg.querySelector('.sys-ok').textContent = opts.ok;
            render();
            if (left) {
                timer = setInterval(() => {
                    left--;
                    render();
                    if (left <= 0) dlgDone('timeout');
                }, 1000);
            }
            dlgDone = (result) => {
                clearInterval(timer);
                dlgDone = null;
                dlg.hidden = true;
                root.classList.remove('alert-open');
                giveBack(returnTo);
                resolve(result);
            };
            dlg.hidden = false;
            dlg.style.animation = 'none';
            void dlg.offsetWidth;
            dlg.style.animation = '';
            root.classList.add('alert-open');
            dlg.querySelector('.sys-ok').focus({ preventScroll: true });
        });
    }

    // ----- Force Quit -----

    // [name, icon (an emoji, or null for the headshot), not responding?, punchline]. Listed A–Z, as on a Mac.
    const APPS = [
        ["Alex's Personal Site", null, false, null],
        ['Coffee Pro', '☕', false, ["Coffee Pro can't be quit.", 'Alex depends on it to run.']],
        ['Group Chat', '💬', true, ['Group Chat was force quit.', 'It reopened straight away with 214 new messages.']],
        ['Last Orders', '🍺', false, ["Last Orders can't be force quit.", 'The landlord has been calling it since 10:45.']],
        ['Side Projects (47)', '🧪', false, ["Side Projects can't be quit.", 'They were never really running.']]
    ];

    let fq, fqList, fqRows = [], fqPick = 0, fqReturn = null;

    function buildForceQuit() {
        fq = document.createElement('div');
        fq.className = 'sys-window fq-panel';
        fq.setAttribute('role', 'dialog');
        fq.setAttribute('aria-labelledby', 'fq-title');
        fq.innerHTML = `
            <div class="window about-window">
                <div class="title-bar">
                    <div class="window-controls">
                        <button type="button" class="control-btn close-btn" aria-label="Close"></button>
                        <span class="control-btn minimize-btn is-disabled" aria-hidden="true"></span>
                        <span class="control-btn maximize-btn is-disabled" aria-hidden="true"></span>
                    </div>
                    <div class="window-title" id="fq-title">Force Quit Applications</div>
                </div>
                <div class="fq-body">
                    <p class="fq-intro">If an app doesn't respond for a while, select its name and click Force Quit.</p>
                    <div class="fq-list" role="listbox" tabindex="0" aria-label="Applications"></div>
                    <div class="fq-foot"><button type="button" class="fq-go">Force Quit</button></div>
                </div>
            </div>`;
        fqList = fq.querySelector('.fq-list');
        APPS.forEach(([name, emoji, hung], i) => {
            const row = document.createElement('div');
            row.className = 'fq-row';
            row.id = 'fq-app-' + i;
            row.setAttribute('role', 'option');
            let icon;
            if (emoji) {
                icon = document.createElement('span');
                icon.textContent = emoji;
                icon.setAttribute('aria-hidden', 'true');
            } else {
                icon = document.createElement('img');
                icon.src = HEADSHOT;
                icon.alt = '';
            }
            icon.className = 'fq-icon';
            const label = document.createElement('span');
            label.textContent = name;
            row.append(icon, label);
            if (hung) {
                const note = document.createElement('span');
                note.className = 'fq-hung';
                note.textContent = '(not responding)';
                row.appendChild(note);
            }
            row.addEventListener('click', () => {
                pick(i);
                fqList.focus({ preventScroll: true });
            });
            // Double-click (or double-tap) a name to force quit it straight away
            let last = 0;
            row.addEventListener('pointerup', () => {
                const now = Date.now();
                if (now - last < 400) {
                    last = 0;
                    forceQuitPicked();
                } else last = now;
            });
            fqRows.push(row);
            fqList.appendChild(row);
        });

        fqList.addEventListener('keydown', (e) => {
            const n = fqRows.length;
            if (e.key === 'ArrowDown') pick(Math.min(n - 1, fqPick + 1));
            else if (e.key === 'ArrowUp') pick(Math.max(0, fqPick - 1));
            else if (e.key === 'Home') pick(0);
            else if (e.key === 'End') pick(n - 1);
            else if (e.key === 'Enter') forceQuitPicked();
            else return;
            e.preventDefault();
        });
        fq.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !root.classList.contains('alert-open')) {
                e.preventDefault();
                e.stopPropagation();
                closeForceQuit();
            }
        });
        fq.querySelector('.close-btn').addEventListener('click', closeForceQuit);
        fq.querySelector('.fq-go').addEventListener('click', forceQuitPicked);
        document.body.appendChild(fq);
    }

    function pick(i) {
        fqPick = i;
        fqRows.forEach((r, n) => r.setAttribute('aria-selected', String(n === i)));
        fqList.setAttribute('aria-activedescendant', fqRows[i].id);
    }

    function forceQuit(returnTo) {
        if (!fq) buildForceQuit();
        fqReturn = returnTo;
        pick(0);
        fq.hidden = false;
        fqList.focus({ preventScroll: true });
    }

    function closeForceQuit() {
        if (!fq || fq.hidden) return;
        fq.hidden = true;
        giveBack(fqReturn);
    }

    function forceQuitPicked() {
        if (root.classList.contains('alert-open')) return;
        const [name, , , lines] = APPS[fqPick];
        track('Force quit: ' + name);
        if (lines) {
            window.macAlert(lines, fqList);
            return;
        }
        closeForceQuit();
        quitSite();
    }

    // Force quitting the site itself: the window vanishes, a crash alert appears, and it comes back anyway
    async function quitSite() {
        if (root.classList.contains('win-closed')) {
            window.macAlert(["Alex's Personal Site isn't open.", 'You closed it earlier. It’s on the desktop.'], fqReturn);
            return;
        }
        if (root.classList.contains('win-anim')) return;
        root.classList.add('win-anim');
        const gone = win.animate(
            reduceMotion() ? [{ opacity: 1 }, { opacity: 0 }] : [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(0.92)' }],
            { duration: 180, easing: 'ease-in', fill: 'forwards' }
        );
        await gone.finished;
        window.macAlert(["Alex's Personal Site quit unexpectedly.", 'Reopening it anyway.'], fqReturn, {
            onClose: () => {
                const back = win.animate(
                    reduceMotion() ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'none' }],
                    { duration: 250, easing: 'ease-out' }
                );
                gone.cancel();
                back.finished.finally(() => root.classList.remove('win-anim'));
            }
        });
    }

    // ----- Full-screen states -----

    let screen = null, onWake = null;

    // Keeps the screen as tall as the page and its stage over the visible part, as Safari's toolbars come and go
    function fit() {
        if (!screen) return;
        const top = window.visualViewport ? visualViewport.pageTop : scrollY;
        screen.style.height = Math.max(document.documentElement.scrollHeight, top + viewH()) + 'px';
        screen.stage.style.top = top + 'px';
        screen.stage.style.height = viewH() + 'px';
    }
    window.addEventListener('resize', fit);
    if (window.visualViewport) visualViewport.addEventListener('resize', fit);

    // The colour behind the screen (and under Safari's toolbar)
    const behind = (c) => root.style.setProperty('--sys-bg', c);

    function openScreen(label, extraClass) {
        const el = document.createElement('div');
        el.className = 'sys-screen' + (extraClass ? ' ' + extraClass : '');
        el.stage = document.createElement('div');
        el.stage.className = 'sys-stage';
        el.appendChild(el.stage);
        el.tabIndex = -1;
        el.setAttribute('role', 'dialog');
        el.setAttribute('aria-modal', 'true');
        el.setAttribute('aria-label', label);
        document.body.appendChild(el);
        // alert-open keeps other eggs (the About panel, the Alex.app timer) from reacting underneath
        behind('#000');
        root.classList.add('sys-dark', 'alert-open');
        screen = el;
        fit();
        el.focus({ preventScroll: true });
        return el;
    }

    function fade(el, on, ms) {
        el.style.transitionDuration = (reduceMotion() ? 150 : ms) + 'ms';
        void el.offsetWidth;
        el.classList.toggle('is-on', on);
        return wait(reduceMotion() ? 160 : ms + 20);
    }

    // Fades the screen away. With `reopen`, the main window (hidden while the screen was black) zooms back in.
    async function closeScreen(el, returnTo, reopen) {
        const out = fade(el, false, 500);
        if (reopen) {
            await wait(reduceMotion() ? 0 : 150);
            win.style.visibility = '';
            if (!reduceMotion()) {
                win.animate([{ opacity: 0, transform: 'scale(0.9)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'ease-out' });
            }
        }
        await out;
        el.remove();
        screen = null;
        onWake = null;
        root.classList.remove('sys-dark', 'alert-open');
        root.style.removeProperty('--sys-bg');
        giveBack(returnTo);
    }

    // Resolves at the first tap, click or key after a short grace period. With `stir`, scrolling or moving
    // the mouse also counts (a screensaver wakes like that; a switched-off Mac doesn't).
    function untilWake(el, grace, stir) {
        return new Promise((resolve) => {
            const from = Date.now() + grace;
            let moved = 0, lastX = null, lastY = null;
            const done = () => {
                if (Date.now() < from) return;
                el.removeEventListener('pointerdown', done);
                el.removeEventListener('wheel', done);
                el.removeEventListener('pointermove', move);
                onWake = null;
                resolve();
            };
            const move = (e) => {
                if (e.pointerType !== 'mouse') return;
                if (lastX !== null) moved += Math.abs(e.clientX - lastX) + Math.abs(e.clientY - lastY);
                lastX = e.clientX;
                lastY = e.clientY;
                if (moved > 12) done();
            };
            el.addEventListener('pointerdown', done);
            if (stir) {
                el.addEventListener('wheel', done, { passive: true });
                el.addEventListener('pointermove', move);
            }
            onWake = done;
        });
    }

    // While a screen is up, keys go nowhere else (and wake it, where it can be woken)
    document.addEventListener('keydown', (e) => {
        if (!screen) return;
        e.preventDefault();
        e.stopPropagation();
        if (onWake && !e.repeat) onWake();
    }, true);

    // Pixel Alex: the page's headshot shrunk to n pixels across, with fewer colours, cut into a pixel circle.
    // Shown large with crisp pixels. Made from the photo already on the page, so it costs no download.
    // `ring` ([r, g, b]) adds a stepped border like the main headshot's, so the photo's dark background
    // doesn't vanish into a black screen.
    function pixelAlex(n, cls, ring) {
        const c = document.createElement('canvas');
        c.width = c.height = n;
        c.className = 'sys-px ' + cls;
        c.setAttribute('aria-hidden', 'true');
        const x = c.getContext('2d');
        try {
            x.imageSmoothingQuality = 'high';
            x.drawImage(document.querySelector('.headshot img'), 0, 0, n, n);
            const img = x.getImageData(0, 0, n, n), d = img.data, r = n / 2;
            for (let i = 0; i < n * n; i++) {
                const dx = (i % n) + 0.5 - r, dy = Math.floor(i / n) + 0.5 - r;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist > r) d[i * 4 + 3] = 0;
                else if (ring && dist > r - 1.5) d.set(ring, i * 4);
                else for (let j = 0; j < 3; j++) d[i * 4 + j] = Math.min(255, Math.round(d[i * 4 + j] / 16) * 16);
            }
            x.putImageData(img, 0, 0);
        } catch (e) { /* photo not ready: an empty square is fine */ }
        return c;
    }

    // Pixel Alex and a progress bar. A restart stalls at 99% for a while; starting up from shut down doesn't.
    // `upgrade` (a promise) means this restart installs AlexOS 26: the stall waits for it as well.
    async function boot(el, stall, upgrade) {
        // 64 pixels across, each shown 2× (Alex picked 64 from 40, 48, 64, 72 and 96). The ring matches the main
        // headshot's border: white at 80% on the light screen, white at 30% on the black one.
        const face = pixelAlex(64, 'sys-boot-face', document.body.className === 'dark' ? [77, 77, 77] : [249, 249, 249]);
        el.classList.add('is-boot');
        behind(getComputedStyle(el).backgroundColor);
        const bar = document.createElement('div');
        bar.className = 'sys-bar';
        const fill = document.createElement('div');
        fill.className = 'sys-fill';
        bar.appendChild(fill);
        const caption = document.createElement('p');
        caption.className = 'sys-caption';
        el.stage.replaceChildren(face, bar, caption);
        await wait(400);
        const to = (v, ms, easing) =>
            fill.animate({ transform: `scaleX(${v})` }, { duration: ms, easing: easing || 'ease-in-out', fill: 'forwards' }).finished;
        if (stall) {
            await to(0.7, 1600);
            await to(0.99, 900, 'ease-out');
            caption.textContent = 'Rebuilding Alex…';
            if (upgrade) {
                await wait(1300);
                caption.textContent = 'Installing AlexOS 26…';
                await Promise.all([wait(1700), upgrade]);
            } else {
                await wait(1800);
            }
            caption.textContent = '';
            await to(1, 250, 'ease-in');
        } else {
            await to(1, 1800);
        }
        await wait(350);
    }

    // Sleep: the desktop dims and Alex's headshot drifts slowly around the screen until something moves
    async function sleep(returnTo) {
        windowBack();
        const el = openScreen('Alex is asleep. Tap or press any key to wake.', 'is-sleep');
        const img = document.createElement('img');
        img.className = 'sys-drift';
        img.src = HEADSHOT;
        img.alt = '';
        const size = Math.round(Math.min(140, viewW() * 0.32));
        img.width = img.height = size;
        el.stage.appendChild(img);

        let x = Math.random() * Math.max(0, viewW() - size);
        let y = Math.random() * Math.max(0, viewH() - size);
        const place = () => { img.style.transform = `translate(${x}px, ${y}px)`; };
        let raf = 0;
        if (reduceMotion()) {
            x = (viewW() - size) / 2;
            y = (viewH() - size) / 2;
            place();
        } else {
            const angle = Math.PI / 6 + Math.random() * Math.PI / 6 + (Math.random() < 0.5 ? Math.PI / 2 : 0);
            let vx = Math.cos(angle) * 45, vy = Math.sin(angle) * 45, last = performance.now();
            const step = (now) => {
                const dt = Math.min(0.05, (now - last) / 1000);
                last = now;
                const maxX = Math.max(0, viewW() - size), maxY = Math.max(0, viewH() - size);
                x += vx * dt;
                y += vy * dt;
                if (x < 0 || x > maxX) { vx = -vx; x = Math.max(0, Math.min(maxX, x)); }
                if (y < 0 || y > maxY) { vy = -vy; y = Math.max(0, Math.min(maxY, y)); }
                place();
                raf = requestAnimationFrame(step);
            };
            place();
            raf = requestAnimationFrame(step);
        }
        await fade(el, true, 700);
        await untilWake(el, 800, true);
        cancelAnimationFrame(raf);
        await closeScreen(el, returnTo, false);
    }

    // AlexOS 26 (EASTER-EGGS.md #18): eggs/glass.js, loaded during the first restart. Resolves true once it's ready.
    let glassLoading = null;
    function loadGlass() {
        if (window.alexGlass) return Promise.resolve(true);
        return glassLoading || (glassLoading = new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'eggs/glass.js';
            script.onload = () => resolve(true);
            script.onerror = () => { glassLoading = null; resolve(false); };
            document.head.appendChild(script);
        }));
    }

    // Restart: the screen goes black, pixel Alex starts up (stalling at 99%), and the window comes back.
    // Each restart switches between the classic look and AlexOS 26's glass one.
    async function restart(returnTo) {
        const toGlass = !root.classList.contains('glass');
        const r = await ask(toGlass ? {
            title: 'Are you sure you want to restart Alex?',
            text: 'Alex will be back shortly. Probably.',
            ok: 'Restart'
        } : {
            title: 'Restart into AlexOS 2007?',
            text: 'Solid windows. Pinstripes. Peace.',
            ok: 'Restart'
        }, returnTo);
        if (r === 'cancel') return;
        windowBack();
        const ready = toGlass ? loadGlass() : null;
        const el = openScreen('Alex is restarting');
        await fade(el, true, 500);
        win.style.visibility = 'hidden';
        await wait(700);
        await boot(el, true, ready);
        if (!toGlass) window.alexGlass.set(false);
        else if (await ready) window.alexGlass.set(true);
        track(toGlass ? 'Restart: AlexOS 26' : 'Restart: AlexOS 2007');
        await closeScreen(el, returnTo, true);
    }

    // Shut Down: the screen fades to a classic grey desktop with a classic "switch off" alert, as on old Macs
    // that couldn't turn themselves off. A tap, click or key starts Alex up again; moving the mouse doesn't.
    async function shutDown(returnTo) {
        const r = await ask({
            title: 'Are you sure you want to shut down Alex?',
            text: 'Any unfinished side projects will stay unfinished.',
            ok: 'Shut Down'
        }, returnTo);
        if (r === 'cancel') return;
        windowBack();
        const el = openScreen('Alex is shut down. Tap, click or press any key to start up.', 'is-classic');
        behind('#9a9a9a');
        const safe = document.createElement('div');
        safe.className = 'sys-safe';
        safe.innerHTML = '<div class="sys-safe-inner"><p></p></div>';
        safe.querySelector('p').textContent = 'You may now switch off Alex safely.';
        safe.firstChild.prepend(pixelAlex(32, ''));
        const hint = document.createElement('p');
        hint.className = 'sys-hint';
        hint.textContent = matchMedia('(pointer: coarse)').matches
            ? 'Tap to start Alex up again.'
            : 'Click or press any key to start Alex up again.';
        el.stage.append(safe, hint);
        await fade(el, true, 1200);
        win.style.visibility = 'hidden';
        const t1 = setTimeout(() => safe.classList.add('is-on'), 800);
        const t2 = setTimeout(() => hint.classList.add('is-on'), 4500);
        await untilWake(el, 1200, false);
        clearTimeout(t1);
        clearTimeout(t2);
        el.style.transitionDuration = '0s';
        el.stage.replaceChildren();
        el.classList.remove('is-classic');
        await boot(el, false);
        await closeScreen(el, returnTo, true);
    }

    // Log Out: the classic 60-second countdown. Alex refuses either way.
    async function logOut(returnTo) {
        const r = await ask({
            title: 'Are you sure you want to log Alex out?',
            text: (n) => `If you do nothing, Alex will log out automatically in ${n} second${n === 1 ? '' : 's'}.`,
            ok: 'Log Out',
            seconds: 60
        }, returnTo);
        if (r === 'cancel') return;
        window.macAlert(['Alex refused to log out.', 'Someone\u2019s just got another round in.'], returnTo);
    }

    window.alexMenu = { forceQuit, sleep, restart, shutDown, logOut };
})();
