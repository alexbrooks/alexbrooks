// Easter egg: Search (see EASTER-EGGS.md #5).
// Loaded by index.html only when the 🔍 in the menu bar is pressed. Opens a search panel under
// the 🔍, as on Mac OS X. Real searches find the site's links, a few commands and lines of the bio; some planted
// searches give joke results. Nothing here is in the page's HTML, so search engines and AI crawlers never see it.
(function () {
    const style = document.createElement('style');
    style.textContent = `
        .spotlight {
            position: fixed;
            z-index: 1001;
            width: min(380px, calc(100vw - 16px));
            border-radius: 0 0 8px 8px;
            overflow: hidden;
            font-size: 13px;
            isolation: isolate;
            animation: spot-in 0.12s ease-out;
        }

        .spotlight[hidden] {
            display: none;
        }

        /* Slides only, never fades: iOS won't show the keyboard for a field that's invisible when it's focused */
        @keyframes spot-in {
            from {
                transform: translateY(-6px);
            }
        }

        @media (prefers-reduced-motion: reduce) {
            .spotlight {
                animation: none;
            }
        }

        .light .spotlight {
            background: #f6f6f6;
            border: 1px solid rgba(0, 0, 0, 0.15);
            border-top: none;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.22);
            color: #333;
        }

        .dark .spotlight {
            background: #323232;
            border: 1px solid rgba(255, 255, 255, 0.15);
            border-top: none;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.55);
            color: #e0e0e0;
        }

        .spot-head {
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 8px 10px;
        }

        .light .spot-head {
            background: linear-gradient(180deg, #fafafa 0%, #e6e6e6 100%);
            border-bottom: 1px solid rgba(0, 0, 0, 0.12);
        }

        .dark .spot-head {
            background: linear-gradient(180deg, #4a4a4a 0%, #3a3a3a 100%);
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .spot-title {
            font-weight: bold;
        }

        /* 16px text stops iOS Safari zooming in when the field is focused */
        .spot-input {
            flex: 1;
            min-width: 0;
            height: 26px;
            padding: 0 12px;
            border-radius: 13px;
            font: inherit;
            font-size: 16px;
            outline: none;
            -webkit-appearance: none;
            appearance: none;
        }

        .spot-input::-webkit-search-decoration {
            -webkit-appearance: none;
        }

        .light .spot-input {
            background: #ffffff;
            border: 1px solid rgba(0, 0, 0, 0.25);
            box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.12);
            color: #333;
        }

        .dark .spot-input {
            background: #1f1f1f;
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.4);
            color: #e0e0e0;
        }

        .spot-input:focus {
            border-color: rgb(0, 122, 255);
            box-shadow: 0 0 0 3px rgba(0, 122, 255, 0.3);
        }

        .spot-results {
            overflow-y: auto;
            overscroll-behavior: contain;
            padding: 4px 0;
        }

        .spot-results:empty {
            display: none;
        }

        .spot-row {
            display: grid;
            grid-template-columns: 76px 22px minmax(0, 1fr);
            align-items: center;
            gap: 8px;
            padding: 4px 10px 4px 0;
            cursor: default;
            -webkit-user-select: none;
            user-select: none;
            -webkit-tap-highlight-color: transparent;
        }

        .spot-row.is-first {
            margin-top: 4px;
            padding-top: 8px;
            border-top: 1px solid rgba(0, 0, 0, 0.08);
        }

        .dark .spot-row.is-first {
            border-top-color: rgba(255, 255, 255, 0.08);
        }

        .spot-row:first-child {
            margin-top: 0;
            padding-top: 4px;
            border-top: none;
        }

        .spot-cat {
            text-align: right;
            font-size: 11px;
            opacity: 0.55;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .spot-icon {
            text-align: center;
            font-size: 16px;
        }

        .spot-text {
            overflow: hidden;
        }

        .spot-name,
        .spot-detail {
            display: block;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .spot-detail {
            font-size: 11px;
            opacity: 0.65;
        }

        /* Jokes and dates are there to be read, not opened: full text, wrapped, no highlight */
        .spot-row.is-info,
        .spot-row.is-wrap {
            align-items: start;
        }

        .spot-row.is-info .spot-cat,
        .spot-row.is-wrap .spot-cat {
            padding-top: 2px;
        }

        /* A date that can be chosen (is-wrap) also shows in full */
        .spot-row.is-info .spot-name,
        .spot-row.is-info .spot-detail,
        .spot-row.is-wrap .spot-name,
        .spot-row.is-wrap .spot-detail {
            white-space: normal;
            overflow: visible;
            overflow-wrap: anywhere;
        }

        .spot-row.is-active {
            background: rgba(0, 122, 255, 0.9);
            color: white;
        }

        .spot-row.is-active .spot-cat,
        .spot-row.is-active .spot-detail {
            opacity: 0.85;
        }

        .spot-message {
            padding: 16px 14px;
            text-align: center;
        }

        .spot-message strong {
            display: block;
            margin-bottom: 4px;
        }

        .spot-message span {
            font-size: 12px;
            opacity: 0.75;
        }

        @media (pointer: coarse) {
            .spot-row {
                padding-top: 8px;
                padding-bottom: 8px;
            }
        }

        @media (max-width: 480px) {
            .spot-row {
                grid-template-columns: 62px 22px minmax(0, 1fr);
            }
        }

        .bio p.spot-flash {
            animation: spot-flash 1.6s ease-out;
            border-radius: 6px;
        }

        @keyframes spot-flash {
            0%,
            30% {
                background: rgba(0, 122, 255, 0.18);
            }
        }
    `;
    document.head.appendChild(style);

    const root = document.documentElement;
    const btn = document.querySelector('.spot-btn');
    const track = (name) => { try { _gs('event', name); } catch (e) { /* analytics unavailable */ } };

    // ----- What can be found -----

    // The joke results and messages live in eggs/search-results.js, loaded alongside this file
    const MAX_JOKES = 4;
    const data = () => window.alexSearchData || {};

    // Extra words each link answers to, on top of its own name
    const LINK_KEYS = {
        'LinkedIn': 'work cv job hire career contact consulting',
        'GitHub': 'code projects git',
        'Threads': 'social posts',
        'Mastodon': 'social toot fediverse',
        'BlueSky': 'social bsky',
        'Instagram': 'photos pictures social',
        'Flickr': 'photos photography pictures',
        'World of Apple': 'apple mac iphone news',
        'Alex Brooks for Crofton Park': 'election politics council lewisham vote local'
    };

    const links = [...document.querySelectorAll('.stacked-menu a.menu-item')].map((a) => {
        const title = a.querySelector('.menu-text').textContent.trim();
        return {
            cat: 'Web Pages', icon: a.querySelector('.menu-icon').textContent.trim(), title,
            detail: a.hostname === location.hostname ? 'alexbrooks.co.uk' + a.pathname : a.hostname.replace(/^www\./, ''),
            keys: LINK_KEYS[title] || '', run: () => a.target === '_blank' ? window.open(a.href, '_blank', 'noopener') : (location.href = a.href)
        };
    });

    const commands = () => [
        {
            cat: 'Actions', icon: '👤', title: 'About This Alex', detail: 'Specs and more', keys: 'about profile specs info',
            run: () => document.getElementById('about-trigger').click()
        },
        {
            cat: 'Actions', icon: document.body.className === 'dark' ? '☀️' : '🌙',
            title: document.body.className === 'dark' ? 'Light Mode' : 'Dark Mode', detail: 'Switch theme',
            keys: 'dark light mode theme night appearance', run: () => toggleTheme()
        },
        {
            cat: 'Actions', icon: '🔗', title: 'Copy Link', detail: 'alexbrooks.co.uk', keys: 'copy link share url',
            run: () => copy('https://alexbrooks.co.uk/')
        },
        {
            cat: 'Applications', icon: '🕹️', title: 'Alex.app', detail: 'Application', keys: 'game play bricks breakout',
            run: () => {
                if (!root.classList.contains('win-closed')) document.querySelector('.container > .window .close-btn').click();
            }
        }
    ];

    function copy(text) {
        const fallback = () => {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
            document.body.appendChild(ta);
            ta.select();
            try { document.execCommand('copy'); } catch (e) { /* nothing more to try */ }
            ta.remove();
        };
        if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).catch(fallback);
        else fallback();
    }

    // ----- Matching -----

    const norm = (s) => s.toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ').trim();

    // A word in the text starts with the query, or (from 3 letters) the query appears anywhere in it
    function hit(text, q) {
        text = norm(text);
        if (q.length >= 3 && text.includes(q)) return true;
        return text.split(/[\s.,/-]+/).some((w) => w.startsWith(q)) || text.startsWith(q);
    }

    // How well a search matches a list of keywords ("a, b, c"): 3 exact, 2 a keyword typed in full inside a longer
    // search, 1 a keyword still being typed (from 3 letters), 0 no match. Keywords under 5 letters only count as
    // whole words, so "rent" doesn't match "current". A keyword starting with "=" only counts when exact.
    function score(keys, q) {
        let best = 0;
        for (let k of keys.split(',')) {
            k = norm(k);
            if (!k) continue;
            if (k[0] === '=') {
                if (k.slice(1) === q) return 3;
                continue;
            }
            if (k === q) return 3;
            if (q.length > k.length && (k.length >= 5 ? q.includes(k) : ` ${q} `.includes(` ${k} `))) best = Math.max(best, 2);
            else if (q.length >= 3 && (k.startsWith(q) || k.includes(' ' + q))) best = Math.max(best, 1);
        }
        return best;
    }

    // Matching entries, best first (ties keep their order in the file). `keysAt` is where an entry keeps its keywords.
    const ranked = (list, q, keysAt = 0) => (list || []).map((e) => ({ e, s: score(e[keysAt], q) })).filter((x) => x.s)
        .sort((a, b) => b.s - a.s);

    // ----- Dates -----

    const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october',
        'november', 'december'];
    const MONTH_NAMES = MONTHS.map((m) => m[0].toUpperCase() + m.slice(1));
    const MAX_DATES = 4;

    // Dates from the data file as { y, m, d, ... }; m and d are missing for a whole-year entry like "1989"
    let datesCache = null;
    const dates = () => datesCache || (datesCache = (data().dates || []).map(([when, keys, icon, title, text, action]) => {
        const [y, m, d] = when.split('-').map(Number);
        return { y, m, d, keys, icon, title, text, action };
    }));

    // Dates that can be chosen. `alexos` switches to AlexOS 26's glass look (EASTER-EGGS.md #18), or back.
    const glassOn = () => root.classList.contains('glass');
    const DATE_ACTIONS = {
        alexos: () => {
            const flip = () => window.alexGlass.flip(!glassOn());
            if (window.alexGlass) return flip();
            const script = document.createElement('script');
            script.src = 'eggs/glass.js';
            script.onload = flip;
            document.head.appendChild(script);
        }
    };

    const fmtDate = (e) => (e.m ? `${e.d} ${MONTH_NAMES[e.m - 1]} ${e.y}` : String(e.y));

    // Reads a search as a date: "1 May 1997", "1st may", "may 1997", "1/5/1997", "1997-05-01", "1997", "today".
    // Returns { y, m, d } with whichever parts were given, { today: true }, or null if it isn't a date.
    function parseDate(q) {
        if (/^(today|on this day|this day|on this date)$/.test(q)) return { today: true };
        let m;
        if ((m = q.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/))) return valid({ y: +m[1], m: +m[2], d: +m[3] });
        if ((m = q.match(/^(\d{1,2})[/.](\d{1,2})(?:[/.](\d{2}|\d{4}))?$/))) {
            const y = m[3] && (m[3].length === 2 ? (+m[3] > 30 ? 1900 : 2000) + +m[3] : +m[3]);
            return valid({ y, m: +m[2], d: +m[1] });
        }
        if (/^(19|20)\d\d$/.test(q)) return { y: +q };
        // Words: a day, a month name (or its first 3+ letters) and a year, in any order
        const out = {};
        for (const w of q.replace(/,/g, ' ').split(' ').filter(Boolean)) {
            const day = w.match(/^(\d{1,2})(st|nd|rd|th)?$/);
            const month = w.length >= 3 && MONTHS.findIndex((name) => name.startsWith(w));
            if (day && !out.d) out.d = +day[1];
            else if (/^(19|20)\d\d$/.test(w) && !out.y) out.y = +w;
            else if (month >= 0 && month !== false && !out.m) out.m = month + 1;
            else return null;
        }
        return out.m ? valid(out) : null;
    }

    const valid = (x) => (x.m >= 1 && x.m <= 12 && (!x.d || (x.d >= 1 && x.d <= 31)) ? x : null);

    // Dates matching a parsed search, in date order. A whole-year entry only matches a search for that year.
    function datesFor(when) {
        const t = when.today ? new Date() : null;
        const want = t ? { m: t.getMonth() + 1, d: t.getDate() } : when;
        return dates().filter((e) => {
            if (!e.m) return !want.m && !want.d && want.y === e.y;
            return (!want.y || want.y === e.y) && (!want.m || want.m === e.m) && (!want.d || want.d === e.d);
        }).sort((a, b) => (a.y - b.y) || ((a.m || 0) - (b.m || 0)) || ((a.d || 0) - (b.d || 0)));
    }

    // The next date coming up after today, for "on this day" when nothing happened today
    function nextDate() {
        const t = new Date(), now = (t.getMonth() + 1) * 100 + t.getDate();
        const days = dates().filter((e) => e.m).map((e) => ({ e, k: e.m * 100 + e.d }));
        const later = days.filter((x) => x.k > now).sort((a, b) => a.k - b.k);
        return (later[0] || days.sort((a, b) => a.k - b.k)[0] || {}).e;
    }

    function dateRow(e, cat) {
        const when = fmtDate(e);
        // A date with an action can have a second line for glass mode, and says "Click" rather than "Tap" on computers
        let text = Array.isArray(e.text) ? e.text[glassOn() ? 1 : 0] : e.text;
        if (e.action && !matchMedia('(pointer: coarse)').matches) text = text.replace(/\bTap\b/, 'Click');
        const run = e.action && DATE_ACTIONS[e.action];
        return {
            cat, icon: e.icon, title: e.title, detail: `${when}. ${text}`, ...(run ? { run, wrap: true } : {})
        };
    }

    // ----- Searching -----

    function search(raw) {
        const q = norm(raw);
        if (!q) return null;
        const d = data();

        // A date, a year or "today"
        const when = parseDate(q);
        let dated = [];
        if (when) {
            const found = datesFor(when);
            if (when.today && !found.length) {
                const next = nextDate();
                return {
                    message: {
                        title: 'Nothing happened today. Alex checked.',
                        text: next ? `Next up: ${next.d} ${MONTH_NAMES[next.m - 1]}, ${next.title}.` : ''
                    }, id: 'today'
                };
            }
            if (!found.length && when.d) {
                return { message: { title: `Nothing happened on ${raw.trim()}.`, text: 'Alex checked.' }, id: 'no date' };
            }
            dated = found.slice(0, MAX_DATES).map((e) => dateRow(e, when.today ? 'On This Day' : 'Dates'));
        }

        // A planted message wins unless a joke result matches better
        const msg = ranked(d.messages, q)[0];
        const best = [
            ...ranked(d.results, q).map((x) => ({ ...x, row: jokeRow(x.e) })),
            ...(when ? [] : ranked(dates(), q, 'keys').map((x) => ({ ...x, row: dateRow(x.e, 'Dates') })))
        ].sort((a, b) => b.s - a.s);
        if (!dated.length && msg && (!best.length || msg.s >= best[0].s)) {
            const [, title, text] = msg.e;
            return { message: { title, text }, id: title };
        }

        const jokes = [...dated, ...best.slice(0, MAX_JOKES).map((x) => x.row)];
        const found = when ? [] : [...links, ...commands()].filter((r) => hit(r.title, q) || hit(r.keys, q));
        const bio = q.length < 3 ? [] : [...document.querySelectorAll('.bio p')].flatMap((p) => {
            const text = p.textContent.replace(/\s+/g, ' ').trim();
            const i = norm(text).indexOf(q);
            if (i < 0) return [];
            const start = Math.max(0, i - 24);
            const snippet = (start ? '…' : '') + text.slice(start, i + q.length + 40).trim() + '…';
            return [{ cat: 'Bio', icon: '📝', title: snippet, detail: 'Alex’s bio', run: () => showBio(p) }];
        });

        let all = [...jokes, ...found, ...bio];
        if (!all.length) {
            return { message: { title: `No results for “${raw.trim()}”.`, text: pick(d.nothing) } };
        }
        // Top Hit: a date or planted result first, then a name that starts with the query
        const top = jokes[0] || found.find((r) => norm(r.title).startsWith(q)) || all[0];
        all = all.filter((r) => r !== top);
        return { rows: [{ ...top, cat: when && when.today ? 'On This Day' : 'Top Hit' }, ...all] };
    }

    function jokeRow([, icon, title, text]) {
        return {
            cat: 'Documents', icon, title, detail: text
        };
    }

    const pick = (list) => (list && list.length ? list[Math.floor(Math.random() * list.length)] : '');

    function showBio(p) {
        p.scrollIntoView({ behavior: 'smooth', block: 'center' });
        p.classList.remove('spot-flash');
        void p.offsetWidth;
        p.classList.add('spot-flash');
        p.addEventListener('animationend', () => p.classList.remove('spot-flash'), { once: true });
    }

    // ----- Panel -----

    const panel = document.createElement('div');
    panel.className = 'spotlight';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Search');
    panel.hidden = true;
    panel.innerHTML = `
        <div class="spot-head">
            <span class="spot-title" aria-hidden="true">Search</span>
            <input class="spot-input" type="search" placeholder="Search Alex" aria-label="Search Alex"
                autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"
                role="combobox" aria-expanded="false" aria-controls="spot-results" aria-autocomplete="list">
        </div>
        <div class="spot-results" id="spot-results" role="listbox"></div>`;
    document.body.appendChild(panel);

    const input = panel.querySelector('.spot-input');
    const list = panel.querySelector('.spot-results');
    let rows = [], active = -1, lastMessage = null, lastNothing = null, lastShown = null;

    function render() {
        const res = search(input.value);
        list.replaceChildren();
        rows = [];
        active = -1;
        input.removeAttribute('aria-activedescendant');
        input.setAttribute('aria-expanded', String(!!res));
        if (!res) return;

        if (res.message) {
            // Keep the same "nothing found" line while the visitor keeps typing
            if (!res.id) {
                if (lastNothing) res.message.text = lastNothing;
                else lastNothing = res.message.text;
            } else {
                lastNothing = null;
                if (lastMessage !== res.id) track('Search: ' + res.id);
            }
            lastMessage = res.id || null;
            const box = document.createElement('div');
            box.className = 'spot-message';
            box.setAttribute('role', 'status');
            const strong = document.createElement('strong');
            const span = document.createElement('span');
            strong.textContent = res.message.title;
            span.textContent = res.message.text;
            box.append(strong, span);
            list.appendChild(box);
            return;
        }
        lastNothing = lastMessage = null;

        let cat = null;
        res.rows.forEach((r, i) => {
            const row = document.createElement('div');
            row.className = 'spot-row';
            row.id = 'spot-row-' + i;
            row.setAttribute('role', 'option');
            row.innerHTML = '<span class="spot-cat"></span><span class="spot-icon" aria-hidden="true"></span>' +
                '<span class="spot-text"><span class="spot-name"></span><span class="spot-detail"></span></span>';
            if (r.cat !== cat) {
                row.classList.add('is-first');
                row.querySelector('.spot-cat').textContent = r.cat;
                cat = r.cat;
            }
            row.querySelector('.spot-icon').textContent = r.icon;
            row.querySelector('.spot-name').textContent = r.title;
            row.querySelector('.spot-detail').textContent = r.detail;
            // Jokes and dates have nothing to open, so they can't be chosen or highlighted
            if (!r.run) {
                row.classList.add('is-info');
                row.setAttribute('aria-disabled', 'true');
            } else if (r.wrap) {
                row.classList.add('is-wrap');
            }
            row.result = r;
            rows.push(row);
            list.appendChild(row);
        });
        setActive(rows.findIndex(canChoose));

        // Jokes can't be chosen, so count the one at the top when it first shows
        const top = res.rows[0];
        if (!top.run && lastShown !== top.title) track('Search: ' + top.title);
        lastShown = top.run ? null : top.title;
    }

    const canChoose = (row) => !!row.result.run;

    // The next row that can be chosen, going down (1) or up (-1), wrapping round
    function step(d) {
        const n = rows.length;
        for (let k = 1; k <= n; k++) {
            const i = ((active < 0 ? (d > 0 ? -1 : 0) : active) + d * k + n * k) % n;
            if (canChoose(rows[i])) return setActive(i);
        }
    }

    function setActive(i) {
        rows.forEach((r, n) => {
            r.classList.toggle('is-active', n === i);
            r.setAttribute('aria-selected', String(n === i));
        });
        active = i;
        if (rows[i]) {
            input.setAttribute('aria-activedescendant', rows[i].id);
            rows[i].scrollIntoView({ block: 'nearest' });
        }
    }

    function choose(i) {
        const row = rows[i];
        if (!row || !canChoose(row)) return;
        const r = row.result;
        track('Search: ' + (r.cat === 'Bio' ? 'bio' : r.title));
        close();
        r.run();
    }

    // Under the 🔍, as on Mac OS X, but never off the edge of the screen
    function place() {
        const b = btn.getBoundingClientRect();
        const top = document.querySelector('.menu-bar').getBoundingClientRect().bottom;
        panel.style.top = top + 'px';
        panel.style.left = Math.max(8, Math.min(b.right - panel.offsetWidth, innerWidth - panel.offsetWidth - 8)) + 'px';
        // Keep the results above the iPhone keyboard
        const viewH = window.visualViewport ? visualViewport.height : innerHeight;
        list.style.maxHeight = Math.max(120, viewH - top - panel.querySelector('.spot-head').offsetHeight - 16) + 'px';
    }

    function open() {
        if (!panel.hidden) return;
        panel.hidden = false;
        btn.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
        root.classList.add('spot-open');
        place();
        input.focus({ preventScroll: true });
        input.select();
        track('Search opened');
    }

    function close() {
        if (panel.hidden) return;
        panel.hidden = true;
        btn.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
        root.classList.remove('spot-open');
        if (panel.contains(document.activeElement)) input.blur();
    }

    input.addEventListener('input', render);

    input.addEventListener('keydown', (e) => {
        const n = rows.length;
        switch (e.key) {
            case 'ArrowDown': if (n) step(1); break;
            case 'ArrowUp': if (n) step(-1); break;
            case 'Enter': choose(active); break;
            // Stop here, so Esc doesn't also close the About panel
            case 'Escape':
                e.stopPropagation();
                close();
                btn.focus({ preventScroll: true });
                break;
            case 'Tab': close(); return;
            default: return;
        }
        e.preventDefault();
    });

    // Rows don't take focus, so the field keeps it (and the iPhone keyboard stays up)
    list.addEventListener('pointerdown', (e) => {
        if (e.target.closest('.spot-row')) e.preventDefault();
    });
    list.addEventListener('pointermove', (e) => {
        const row = e.target.closest('.spot-row');
        if (row && e.pointerType === 'mouse' && canChoose(row)) setActive(rows.indexOf(row));
    });
    list.addEventListener('click', (e) => {
        const row = e.target.closest('.spot-row');
        if (row) choose(rows.indexOf(row));
    });

    // A click outside closes the search panel. Outside the menu bar, that's all the click does.
    document.addEventListener('click', (e) => {
        if (panel.hidden || panel.contains(e.target) || e.target.closest('.spot-btn')) return;
        close();
        if (!e.target.closest('.menu-bar')) {
            e.preventDefault();
            e.stopPropagation();
        }
    }, true);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !panel.hidden && !root.classList.contains('alert-open')) {
            e.preventDefault();
            close();
        }
    });

    window.addEventListener('resize', () => { if (!panel.hidden) place(); });
    if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (!panel.hidden) place(); });

    window.alexSearch = { open, close, toggle: () => (panel.hidden ? open() : close()) };
})();
