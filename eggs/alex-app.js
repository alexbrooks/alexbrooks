// Easter egg: Alex.app (see EASTER-EGGS.md #1).
// Loaded by index.html only when the main window's close button is pressed. Closing the window leaves an
// Alex.app icon on the desktop. Leave it alone and an Alex.app window zooms open with a brick game: the
// site's links are the bricks and a pixel Alex is the ball. Nothing here is in the page's HTML, so search
// engines and AI crawlers never see it.
(function () {
    const style = document.createElement('style');
    style.textContent = `
        .mac-alert img.is-pixel {
            width: 64px;
            height: 64px;
            border-radius: 0;
            image-rendering: crisp-edges;
            image-rendering: pixelated;
        }

        .window.is-opening {
            animation: window-open 0.25s ease-out;
        }

        @keyframes window-open {
            from {
                transform: scale(0.9);
                opacity: 0;
            }
        }

        .win-closed .container {
            display: none;
        }

        html.win-closed {
            overflow: hidden;
            overscroll-behavior: none;
        }

        .px-face {
            display: block;
            image-rendering: crisp-edges;
            image-rendering: pixelated;
        }

        /* The Alex.app icon on the empty desktop */
        .desk-icon {
            position: absolute;
            z-index: 10;
            top: 40px;
            right: 16px;
            width: 96px;
            padding: 6px 4px;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 5px;
            border: none;
            background: none;
            color: inherit;
            font: inherit;
            cursor: pointer;
            -webkit-tap-highlight-color: transparent;
            transition: opacity 0.3s;
        }

        @media (pointer: coarse) {
            .desk-icon {
                top: 44px;
            }
        }

        .desk-icon canvas {
            width: 64px;
            height: 64px;
            filter: drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35));
        }

        .desk-icon span {
            padding: 1px 6px;
            border-radius: 4px;
            font-size: 12px;
            font-weight: 500;
        }

        .light .desk-icon span {
            color: #222;
            text-shadow: 0 1px 1px rgba(255, 255, 255, 0.7);
        }

        .dark .desk-icon span {
            color: #fff;
            text-shadow: 0 1px 2px rgba(0, 0, 0, 0.8);
        }

        .desk-icon:focus {
            outline: none;
        }

        .desk-icon:focus-visible span,
        .desk-icon:active span {
            background: rgb(0, 122, 255);
            color: #fff;
            text-shadow: none;
        }

        .desk-icon.is-bouncing {
            animation: desk-bounce 0.5s ease-in-out 2;
        }

        @keyframes desk-bounce {

            0%,
            100% {
                transform: none;
            }

            40% {
                transform: translateY(-18px);
            }

            70% {
                transform: none;
            }

            85% {
                transform: translateY(-4px);
            }
        }

        /* While its window is open, the icon is greyed out, like an open app on the classic Mac */
        .desk-icon.is-open {
            pointer-events: none;
        }

        .desk-icon.is-open canvas {
            opacity: 0.45;
        }

        /* The classic Mac "zoom" outlines between the icon and the game window */
        .zoom-rect {
            position: fixed;
            z-index: 950;
            box-sizing: border-box;
            border: 1px solid;
            border-radius: 4px;
            opacity: 0;
            pointer-events: none;
            animation: zoom-rect 0.16s linear forwards;
        }

        .light .zoom-rect {
            border-color: rgba(0, 0, 0, 0.55);
        }

        .dark .zoom-rect {
            border-color: rgba(255, 255, 255, 0.7);
        }

        @keyframes zoom-rect {
            30% {
                opacity: 1;
            }
        }

        /* The game: an Alex.app window centred on the desktop.
           Positioned absolute, not fixed: iOS Safari tints its toolbar from big fixed elements,
           which paints a grey band. The page can't scroll while the main window is closed. */
        .game-window {
            --gw-top: 22px;
            --gw-pad: 24px;
            --gw-h: min(620px, calc(100vh - var(--gw-top) - 2 * var(--gw-pad)));
            --gw-h: min(620px, calc(100dvh - var(--gw-top) - 2 * var(--gw-pad)));
            position: absolute;
            z-index: 900;
            left: 0;
            right: 0;
            top: calc(var(--gw-top) + (100vh - var(--gw-top) - var(--gw-h)) / 2);
            top: calc(var(--gw-top) + (100dvh - var(--gw-top) - var(--gw-h)) / 2);
            width: min(720px, calc(100vw - 2 * var(--gw-pad)));
            height: var(--gw-h);
            margin: 0 auto;
            display: flex;
            flex-direction: column;
            touch-action: none;
            -webkit-user-select: none;
            user-select: none;
            -webkit-touch-callout: none;
        }

        .game-window.is-hidden {
            visibility: hidden;
        }

        /* Minimise and zoom do nothing, as on the About panel */
        .game-window .control-btn.is-disabled {
            background: rgba(0, 0, 0, 0.12);
            border-color: rgba(0, 0, 0, 0.15);
            pointer-events: none;
        }

        .dark .game-window .control-btn.is-disabled {
            background: rgba(255, 255, 255, 0.15);
            border-color: rgba(255, 255, 255, 0.2);
        }

        @media (pointer: coarse) {
            .game-window {
                --gw-top: 26px;
            }
        }

        @media (max-width: 480px) {
            .game-window {
                --gw-pad: 8px;
            }
        }

        /* While playing, a finger on the page steers rather than zooms */
        html.game-on,
        html.game-on body {
            touch-action: none;
        }

        /* Confetti faces when every brick is gone */
        .face-confetti {
            position: absolute;
            z-index: 1001;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            height: 100dvh;
            overflow: hidden;
            pointer-events: none;
        }

        .face-confetti img {
            position: absolute;
            top: 0;
            left: 0;
            image-rendering: crisp-edges;
            image-rendering: pixelated;
            will-change: transform;
        }

        .game-hud {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 4px 12px;
            min-height: 28px;
            padding: 3px 12px;
            font-size: 12px;
        }

        .light .game-hud {
            background: #f6f6f6;
            border-bottom: 1px solid rgba(0, 0, 0, 0.1);
        }

        .dark .game-hud {
            background: #3a404c;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .game-lives {
            display: flex;
            gap: 4px;
        }

        .game-lives canvas {
            width: 16px;
            height: 16px;
            transition: opacity 0.3s;
        }

        .game-lives canvas.is-lost {
            opacity: 0.2;
        }

        .game-score {
            flex: 1;
            text-align: center;
            font-variant-numeric: tabular-nums;
        }

        .game-quit {
            padding: 2px 12px;
            border-radius: 5px;
            font: inherit;
            font-size: 12px;
            cursor: pointer;
        }

        .light .game-quit {
            background: linear-gradient(180deg, #fff, #e9e9e9);
            border: 1px solid rgba(0, 0, 0, 0.2);
            color: #333;
        }

        .dark .game-quit {
            background: linear-gradient(180deg, #5a5a5a, #4a4a4a);
            border: 1px solid rgba(255, 255, 255, 0.15);
            color: #eee;
        }

        .game-field {
            position: relative;
            flex: 1;
            min-height: 0;
            overflow: hidden;
            outline: none;
        }

        .light .game-field {
            background: #fff;
        }

        .dark .game-field {
            background: #2d3748;
        }

        .game-brick,
        .game-paddle,
        .game-ball {
            position: absolute;
            top: 0;
            left: 0;
            will-change: transform;
        }

        .game-brick {
            box-sizing: border-box;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 0 12px;
            border-radius: 10px;
            font-size: 15px;
            white-space: nowrap;
            overflow: hidden;
        }

        .light .game-brick {
            background: rgba(255, 255, 255, 0.92);
            border: 1px solid rgba(0, 0, 0, 0.15);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
            color: #333;
        }

        .dark .game-brick {
            background: #3a4558;
            border: 1px solid rgba(255, 255, 255, 0.15);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.35);
            color: #e0e0e0;
        }

        .game-brick i {
            font-style: normal;
            font-size: 18px;
        }

        .game-brick b {
            font-weight: 400;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .game-brick.is-flying {
            transition: transform 0.55s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.3s;
        }

        .game-brick.is-hit {
            opacity: 0;
            transition: transform 0.18s ease-out, opacity 0.18s ease-out;
        }

        .game-paddle {
            height: 12px;
            border-radius: 6px;
            background: linear-gradient(180deg, #8ec9ff 0%, #2a8cff 50%, #0a6fe0 51%, #3d9bff 100%);
            box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3), inset 0 0 0 1px rgba(0, 60, 140, 0.4);
        }

        /* The ball is the pixel head itself, with a soft shadow */
        .game-ball {
            width: 48px;
            height: 48px;
            filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
        }

        .game-ball canvas {
            width: 48px;
            height: 48px;
        }

        .game-hint {
            position: absolute;
            left: 0;
            right: 0;
            margin: 0;
            text-align: center;
            font-size: 13px;
            opacity: 0.75;
            pointer-events: none;
        }

        @media (prefers-reduced-motion: reduce) {
            .window.is-opening,
            .desk-icon.is-bouncing {
                animation: none;
            }

            .game-brick.is-flying {
                transition: none;
            }
        }
    `;
    document.head.appendChild(style);

    const root = document.documentElement;
    const win = document.querySelector('.container > .window');
    const closeBtn = win.querySelector('.close-btn');
    const clamp = (v, min, max) => Math.min(Math.max(v, min), max);
    const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = () => matchMedia('(pointer: coarse)').matches;
    const blocked = () => document.hidden || root.classList.contains('menu-open') ||
        root.classList.contains('alert-open') || !!document.querySelector('.about-panel[open]');
    const track = (name) => { try { _gs('event', name); } catch (e) { /* analytics unavailable */ } };
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
    };

    // Leave the empty desktop alone this long and the game starts
    const START_DELAY = 3000;

    // ----- Pixel face -----

    // Pixel Alex: made once from a photo (background cut out, head only, 15 colours), then tidied by hand.
    // One character per pixel: "." is transparent, otherwise a hex index into FACE.palette.
    const FACE = {
        palette: ['030203', '221717', '49271e', '6e3223', '594e4f', '844035', '7f514b', '9b4b42', '925a55', '92646d', 'ab6058', 'a17074', 'b57164', 'b18888', 'dea493'],
        64: [
            '................................................................',
            '................................................................',
            '...............................9114..1024.......................',
            '...........................201100000000129......................',
            '......................421000000000000000001.....................',
            '....................b2100000000000000000001.....................',
            '...................4100000000000000000000001....................',
            '..................410000000000000000001000114...................',
            '..................100000000000001122211010024...................',
            '..................0000001011222244666662220124..................',
            '.................41000124466699999999999896224..................',
            '.................1000146999999999999999999bb229.................',
            '.................100149999998999999999999bbdd12.................',
            '................2100299999999899999bbb9999bdd64.................',
            '................010149999999999999bbaa8aabbddd42................',
            '................101249999999999999bbaaaaaccdbd92................',
            '................111249988999b99999baaaaaaccbbdd4................',
            '................1124699889989bb99baaaaaaa9bbbddb4...............',
            '................12249b888898869999baaaaaabbbbbdd4...............',
            '................4449b99989888999999aa8aab9bbbbdd4...............',
            '................4449bb998999999b99baaaaaaabbbdde9...............',
            '................469ddb998999bbaaabaaaaaaaaabbbdeb...............',
            '................46dddb999bbbbbcccccaacaacccbbddee...............',
            '..............6999ddddbb999bbbccccaaaaaaccbbbddee9..............',
            '..............a549ddddb88686688caaaaaaaa75568bdeec..............',
            '.............e3a99dddd8886863355a7aaaa753378aceeec..............',
            '.............a378dddd8aa832123577aaaaa7331027ceee7..............',
            '.............7aabdddcaa312122225388aa751201523dcea..............',
            '.............aa73ddd9868866655366589a755577acdcdec..............',
            '.............c835ddb9888988866666688aa75688acdbdee..............',
            '.............d53dddb88669988866666888c8888899bdbe...............',
            '..............33bbdd99998986888666988db99999bbdde...............',
            '..............5318ddb9989999999988989bccaaabbbdde...............',
            '..............6349bccb999999aaa5698989d77aaaccdee...............',
            '..............83639ccb998abaa736996888db37aaccdee...............',
            '..............7b666ccbbaaaaa5559bb887acd757aaccee...............',
            '...............7666cccaaaaa55557aaaa77e75557aacee...............',
            '.................83bcccaaa77733322aa7a2333537adee...............',
            '.................46bccaaca55332212275233533327eee...............',
            '.................44bcacca553353333335357c7752aede...............',
            '.................848cccca23557777777557522555aeed...............',
            '..................36bccca5552026b8d6dbdd0555aceee...............',
            '..................359ab8a757731121e6d1025a777ccc................',
            '..................333668ca57785322233357ca77aac8................',
            '..................9336688a577888755557accc75aa5a................',
            '..................b236688a3778988a777aaccc755ac.................',
            '..................d6425568357aa83555555acc75c7e.................',
            '..................d92222355668888532335aaa8aa5..................',
            '..................b962236533688865332378aa88a...................',
            '.................9b9642233355868553555566aaa8...................',
            '.................6b988226333586655577577755cb...................',
            '.................698866323325553557775557758de..................',
            '..................9886662222332555737755588cbd..................',
            '..................d6686565222233557a7757758c6e..................',
            '...................66666666122233357733588eb3...................',
            '....................656666663223332333333deb....................',
            '.....................6568655865222353335dee.....................',
            '......................56688666666322668acd......................',
            '.......................5577888888888888ac.......................',
            '........................5577aaaaaaa88aac........................',
            '..........................777aaaaaaaaa..........................',
            '............................e7aaaaae............................',
            '................................................................',
            '................................................................'
        ],
        48: [
            '................................................',
            '................................................',
            '.....................11000000114................',
            '................2200000000000011................',
            '...............010000000000000012...............',
            '..............1000000000000100001...............',
            '.............900000000001122211024..............',
            '.............200012244669999984314..............',
            '.............1002699999999999999914.............',
            '............10019999988999999b99dd2.............',
            '............00049999999999ba89bbdd42............',
            '............0014999999999bbaaaacddd2............',
            '............112699899b9999aaaaacbbd4............',
            '............1246988889b99baaaaabbbdd4...........',
            '............44699889889999aaaa9bb9dd4...........',
            '............44bdb98999999baaaaaabbde9...........',
            '............49dd99899bbabbaaaacccbdeb...........',
            '...........d9bddbb99bbcccaaaacacbbded...........',
            '..........584dddd6966558aaaca75368ced...........',
            '..........3a6dddb9888757aaaaa758aaeee...........',
            '..........3abddca520162368aa3114217ce...........',
            '..........373dd968885555668a7577acdce...........',
            '..........33ddb986889866688ac868abdde...........',
            '..........539dd999996886668bb8889bbde...........',
            '..........8369dbb99999898899baaaccdde...........',
            '..........a66bccb99baa758988b95aaccee...........',
            '...........646cc9aaaa558b977ad55aacee...........',
            '...........756cccaaa75577aa7a5557acee...........',
            '.............3bcaaa7753212a7323337cee...........',
            '.............3bacaa33333223335a553ccd...........',
            '.............46acca355777575770557cde...........',
            '.............63bbca55516bddd61377adc............',
            '..............3368a77783222335ca7ac8............',
            '..............236887778875577cca5a78............',
            '..............3366755788587778ca578.............',
            '..............923335688a73233aa8a7a.............',
            '.............b96235336886333588a78..............',
            '.............99842335586557757777d..............',
            '.............698622225555777558a8d..............',
            '.............d88663222355557735cdbe.............',
            '..............666665222355775558d3..............',
            '...............6666663233353355eb...............',
            '................66866663223336cd................',
            '.................576888866588cd.................',
            '..................577aaaaa88ac..................',
            '....................77aaaaaa....................',
            '................................................',
            '................................................'
        ],
        32: [
            '................................',
            '...............101114...........',
            '..........910000000014..........',
            '.........4000000000001..........',
            '.........00001112442104.........',
            '.........00469999999991.........',
            '........1049998999999bb4........',
            '........016999999baaadd1........',
            '........129989999aaaabbd........',
            '........449988999aa8bbbd........',
            '........49d999baaaaaabbe9.......',
            '........9dd999bccaaacbbe9.......',
            '.......a6dd86523aaa7238e9.......',
            '.......abdba302378c3007ed.......',
            '.......79d88887568a57accd.......',
            '.......b9d98896868b889bde.......',
            '........9db99988688aaccde.......',
            '.......86cd9aa76987d5aade.......',
            '........6bcaa7533a7353aee.......',
            '.........8aaa5322333757d........',
            '.........3bc7533757805ac........',
            '.........288a5721123a7a5........',
            '.........458a57a777cc5a8........',
            '.........b2666883337c7a.........',
            '.........b625366633785c.........',
            '.........9623256577577d.........',
            '.........686322357755cb.........',
            '..........66562335356d..........',
            '...........666662238c...........',
            '............57aaa88a............',
            '..............7aaae.............',
            '................................'
        ],
        16: [
            '................',
            '.....100000.....',
            '....2024993.....',
            '....099998b4....',
            '....2989babd....',
            '....999bbaad....',
            '...5db75aa5e....',
            '...5d8868a8b....',
            '...d89978bac....',
            '....6a73333c....',
            '....8b51d47c....',
            '.....55877a8....',
            '....9336557.....',
            '.....632538.....',
            '......7858......',
            '................'
        ]
    };

    const RGB = FACE.palette.map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
    const faceURLs = {};

    // A canvas of the face at one of its sizes (64, 48, 32 or 16px), drawn 1:1 so the pixels stay crisp
    function makeFace(n) {
        const c = document.createElement('canvas');
        c.className = 'px-face';
        c.width = c.height = n;
        c.setAttribute('aria-hidden', 'true');
        const x = c.getContext('2d'), img = x.createImageData(n, n);
        FACE[n].join('').split('').forEach((ch, i) => {
            if (ch !== '.') img.data.set([...RGB[parseInt(ch, 16)], 255], i * 4);
        });
        x.putImageData(img, 0, 0);
        return c;
    }

    // The face as an image URL, for the alert and the confetti
    const faceURL = (n) => faceURLs[n] || (faceURLs[n] = makeFace(n).toDataURL());

    // ----- Closing and reopening the window -----

    let icon, timer, closing = false;

    function closeWindow() {
        if (closing || root.classList.contains('win-closed')) return;
        closing = true;
        track('Window closed');
        const done = () => {
            closing = false;
            win.classList.remove('is-closing');
            root.classList.add('win-closed');
            window.scrollTo(0, 0);
            showIcon();
            startTimer();
        };
        if (reduceMotion()) done();
        else {
            win.classList.add('is-closing');
            setTimeout(done, 230);
        }
    }

    function showIcon() {
        icon = document.createElement('button');
        icon.type = 'button';
        icon.className = 'desk-icon';
        const label = document.createElement('span');
        label.textContent = 'Alex.app';
        icon.append(makeFace(64), label);
        icon.addEventListener('click', showWindow);
        document.body.appendChild(icon);
        icon.focus({ preventScroll: true });
    }

    // Leave the desktop alone for a while and the icon bounces, then the game starts
    function startTimer() {
        clearTimeout(timer);
        timer = setTimeout(function warn() {
            if (blocked()) {
                timer = setTimeout(warn, 1000);
                return;
            }
            if (reduceMotion()) {
                startGame();
                return;
            }
            icon.classList.add('is-bouncing');
            timer = setTimeout(startGame, 1000);
        }, START_DELAY - 1000);
    }

    function showWindow() {
        clearTimeout(timer);
        if (game) endGame();
        if (icon) {
            icon.remove();
            icon = null;
        }
        if (!root.classList.contains('win-closed')) return;
        root.classList.remove('win-closed');
        if (!reduceMotion()) {
            win.classList.add('is-opening');
            win.addEventListener('animationend', () => win.classList.remove('is-opening'), { once: true });
        }
        closeBtn.focus({ preventScroll: true });
    }

    // The face is shared with the Restart egg (eggs/alex-menu.js)
    window.alexApp = { close: closeWindow, face: makeFace };
    document.addEventListener('alex:show-window', showWindow);

    // ----- The game -----

    let game = null;

    function startGame() {
        if (game || !root.classList.contains('win-closed')) return;
        if (blocked()) {
            timer = setTimeout(startGame, 1000);
            return;
        }
        track('Game started');
        const el = document.createElement('div');
        el.className = 'window game-window is-hidden';
        el.setAttribute('role', 'group');
        el.setAttribute('aria-label', 'Alex.app');
        el.innerHTML = `
                <div class="title-bar">
                    <div class="window-controls">
                        <button type="button" class="control-btn close-btn" aria-label="Quit game"></button>
                        <span class="control-btn minimize-btn is-disabled" aria-hidden="true"></span>
                        <span class="control-btn maximize-btn is-disabled" aria-hidden="true"></span>
                    </div>
                    <div class="window-title">Alex.app</div>
                </div>
                <div class="game-hud">
                    <div class="game-lives"></div>
                    <div class="game-score" aria-live="polite"></div>
                    <button type="button" class="game-quit">Quit</button>
                </div>
                <div class="game-field" tabindex="0" role="application"
                    aria-label="Game. Move the paddle with the arrow keys, mouse or finger. Space launches the ball. Escape quits.">
                    <div class="game-paddle"></div>
                    <div class="game-ball"></div>
                    <p class="game-hint"></p>
                </div>`;

        const field = el.querySelector('.game-field');
        const g = game = {
            win: el, field, opening: true,
            paddle: el.querySelector('.game-paddle'),
            ball: el.querySelector('.game-ball'),
            hint: el.querySelector('.game-hint'),
            livesEl: el.querySelector('.game-lives'),
            scoreEl: el.querySelector('.game-score'),
            bricks: [], keys: {}, state: 'ready',
            lives: 3, score: 0, combo: 1, mult: 1,
            best: Number(store.get('alex-game-best')) || 0,
            r: 18, spin: 0, still: reduceMotion(), vx: 0, vy: 0, px: null, last: 0
        };

        // The bricks are the site's own links (shown, not clickable)
        document.querySelectorAll('.stacked-menu a.menu-item').forEach((a) => {
            const b = document.createElement('div');
            b.className = 'game-brick';
            b.setAttribute('aria-hidden', 'true');
            const emoji = document.createElement('i');
            emoji.textContent = a.querySelector('.menu-icon').textContent.trim();
            const label = document.createElement('b');
            label.textContent = a.querySelector('.menu-text').textContent.trim().replace(/^Alex Brooks for /, '');
            b.append(emoji, label);
            field.insertBefore(b, g.paddle);
            g.bricks.push({ el: b, alive: true });
        });

        g.face = makeFace(48);
        g.ball.append(g.face);
        for (let i = 0; i < 3; i++) g.livesEl.append(makeFace(16));

        el.querySelectorAll('.game-quit, .game-window .close-btn').forEach((b) => {
            b.addEventListener('click', () => quitGame('Game quit'));
        });

        // The paddle follows the mouse anywhere on the page, or a finger on the window.
        // Presses on the window's title bar and score bar don't count.
        const follow = (e) => {
            g.px = clamp(e.clientX - g.left - g.pw / 2, 0, g.W - g.pw);
        };
        const inBars = (e) => e.target.closest && e.target.closest('.title-bar, .game-hud');
        g.onMove = (e) => {
            if (!blocked() && !g.opening && !inBars(e)) follow(e);
        };
        document.addEventListener('pointermove', g.onMove);
        listen(true);
        el.addEventListener('pointerdown', (e) => {
            if (blocked() || g.opening || inBars(e)) return;
            follow(e);
            field.focus({ preventScroll: true });
            if (g.state === 'ready') launch();
        });

        root.classList.add('game-on');
        document.body.appendChild(el);
        layout();
        updateHud();
        showHint();
        if (icon) icon.classList.add('is-open');
        g.raf = requestAnimationFrame(tick);

        // The window zooms open from the Alex.app icon, then the bricks pop in
        zoom(icon && icon.querySelector('canvas').getBoundingClientRect(), g.win.getBoundingClientRect(), () => {
            if (game !== g) return;
            g.win.classList.remove('is-hidden');
            g.opening = false;
            popIn();
            field.focus({ preventScroll: true });
        });
    }

    // Classic Mac zoom: a quick trail of outlines from one rectangle to another
    function zoom(from, to, done) {
        if (reduceMotion() || !from || !to) {
            done();
            return;
        }
        const N = 8, gap = 22;
        for (let i = 1; i <= N; i++) {
            const t = 1 - (1 - i / N) ** 2;
            const z = document.createElement('div');
            z.className = 'zoom-rect';
            z.style.left = from.left + (to.left - from.left) * t + 'px';
            z.style.top = from.top + (to.top - from.top) * t + 'px';
            z.style.width = from.width + (to.width - from.width) * t + 'px';
            z.style.height = from.height + (to.height - from.height) * t + 'px';
            z.style.animationDelay = i * gap + 'ms';
            document.body.appendChild(z);
            setTimeout(() => z.remove(), i * gap + 200);
        }
        setTimeout(done, N * gap + 60);
    }

    // Closing the game window zooms it back into the icon, then the site's window returns.
    // Quitting mid-game (close button, Quit or Escape) first shows a classic "unexpectedly quit" alert.
    function quitGame(event) {
        const g = game;
        if (!g || g.closing) return;
        g.closing = true;
        if (event) track(event);
        const from = g.win.getBoundingClientRect();
        const to = icon && icon.querySelector('canvas').getBoundingClientRect();
        endGame();
        if (icon) icon.classList.remove('is-open');
        zoom(from, to, event !== 'Game quit' ? showWindow : () => {
            window.macAlert(['Alex.app unexpectedly quit.', 'You did that, to be fair.'], null, {
                icon: faceURL(64),
                onClose: showWindow
            });
        });
    }

    function layout() {
        const g = game;
        const rect = g.field.getBoundingClientRect();
        g.W = rect.width;
        g.H = rect.height;
        g.left = rect.left;
        g.top = rect.top;
        const cols = g.W >= 560 ? 3 : 2, gap = 8;
        const maxW = Math.min(g.W - 32, 660);
        const bw = (maxW - gap * (cols - 1)) / cols, bh = g.W < 480 ? 40 : 44;
        const n = g.bricks.length, rows = Math.ceil(n / cols);
        g.bricks.forEach((b, i) => {
            const row = Math.floor(i / cols), col = i % cols;
            const inRow = row === rows - 1 ? n - row * cols : cols;
            b.x = (g.W - maxW) / 2 + (cols - inRow) * (bw + gap) / 2 + col * (bw + gap);
            b.y = 16 + row * (bh + gap);
            b.w = bw;
            b.h = bh;
            b.el.style.width = bw + 'px';
            b.el.style.height = bh + 'px';
            if (b.alive) b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
        });
        g.pw = clamp(g.W * 0.22, 72, 120);
        g.py = g.H - 44;
        g.px = clamp(g.px === null ? (g.W - g.pw) / 2 : g.px, 0, g.W - g.pw);
        g.paddle.style.width = g.pw + 'px';
        g.hint.style.top = (g.py - 80) + 'px';
        g.base = clamp(Math.min(g.W, g.H) * 0.75, 300, 520);
        g.bx = clamp(g.bx || 0, g.r, g.W - g.r);
    }

    // The bricks pop in one after another
    function popIn() {
        const g = game;
        if (reduceMotion()) return;
        g.bricks.forEach((b) => {
            b.el.style.opacity = '0';
            b.el.style.transform = `translate(${b.x}px, ${b.y}px) scale(0.2)`;
        });
        void g.field.offsetWidth;
        g.bricks.forEach((b, i) => {
            b.el.classList.add('is-flying');
            b.el.style.transitionDelay = i * 60 + 'ms';
            b.el.style.opacity = '';
            b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
        });
        setTimeout(() => g.bricks.forEach((b) => {
            b.el.classList.remove('is-flying');
            b.el.style.transitionDelay = '';
        }), 600 + g.bricks.length * 60);
    }

    function updateHud() {
        const g = game;
        [...g.livesEl.children].forEach((c, i) => c.classList.toggle('is-lost', i >= g.lives));
        g.livesEl.setAttribute('aria-label', g.lives + (g.lives === 1 ? ' life left' : ' lives left'));
        g.scoreEl.textContent = 'Score ' + g.score + (g.best ? ' · Best ' + g.best : '');
    }

    function showHint() {
        game.hint.textContent = touch() ? 'Tap to launch' : 'Click or press Space to launch';
        game.hint.hidden = false;
    }

    function launch() {
        const g = game;
        const a = (Math.random() - 0.5) * 0.6, s = g.base * g.mult;
        g.vx = s * Math.sin(a);
        g.vy = -s * Math.cos(a);
        g.state = 'play';
        g.hint.hidden = true;
    }

    function tick(t) {
        const g = game;
        if (!g) return;
        g.raf = requestAnimationFrame(tick);
        const dt = Math.min((t - (g.last || t)) / 1000, 1 / 30);
        g.last = t;
        if (blocked() || g.state === 'over') return;
        const dir = (g.keys.ArrowRight ? 1 : 0) - (g.keys.ArrowLeft ? 1 : 0);
        if (dir) g.px = clamp(g.px + dir * Math.max(420, g.W * 0.9) * dt, 0, g.W - g.pw);
        if (g.state === 'ready') {
            g.bx = g.px + g.pw / 2;
            g.by = g.py - 23; // the chin sits on the paddle
            g.spin = 0;
        } else {
            step(dt);
            // The head spins with its speed, turning the way it's heading sideways,
            // slowly enough to keep the face readable (about half a turn a second at the start)
            if (!g.still) g.spin += Math.sign(g.vx) * Math.hypot(g.vx, g.vy) * dt * 0.01;
        }
        if (!game) return;
        g.paddle.style.transform = `translate(${g.px}px, ${g.py}px)`;
        // The ball element is 48px square, so its centre is 24px in. The head inside is
        // about 27 x 44px, so the bounce radius of 18px splits the difference as it spins.
        g.ball.style.transform = `translate(${g.bx - 24}px, ${g.by - 24}px)`;
        g.face.style.transform = `rotate(${g.spin}rad)`;
    }

    // Moves the ball in small steps, so it can't pass through a brick at speed
    function step(dt) {
        const g = game, r = g.r;
        const n = Math.max(1, Math.ceil(Math.hypot(g.vx, g.vy) * dt / 4)), h = dt / n;
        for (let i = 0; i < n; i++) {
            g.bx += g.vx * h;
            g.by += g.vy * h;
            if (g.bx < r) { g.bx = r; g.vx = Math.abs(g.vx); }
            else if (g.bx > g.W - r) { g.bx = g.W - r; g.vx = -Math.abs(g.vx); }
            if (g.by < r) { g.by = r; g.vy = Math.abs(g.vy); }

            // Where the ball lands on the paddle sets its angle, up to 60° either way, plus a
            // nudge of up to 3° so a dead-centre hit can't bounce straight up and down forever
            if (g.vy > 0 && g.by + r >= g.py && g.by - r <= g.py + 12 &&
                g.bx >= g.px - r && g.bx <= g.px + g.pw + r) {
                const a = clamp((g.bx - g.px - g.pw / 2) / (g.pw / 2), -1, 1) * Math.PI / 3 +
                    (Math.random() - 0.5) * 0.1;
                const s = g.base * g.mult;
                g.vx = s * Math.sin(a);
                g.vy = -s * Math.cos(a);
                g.by = g.py - r;
                g.combo = 1;
            }

            for (const b of g.bricks) {
                if (!b.alive) continue;
                const dx = g.bx - clamp(g.bx, b.x, b.x + b.w), dy = g.by - clamp(g.by, b.y, b.y + b.h);
                if (dx * dx + dy * dy > r * r) continue;
                // Bounce off whichever side the ball has gone into least
                const ox = Math.min(g.bx + r - b.x, b.x + b.w - g.bx + r);
                const oy = Math.min(g.by + r - b.y, b.y + b.h - g.by + r);
                if (ox < oy) g.vx = g.bx < b.x + b.w / 2 ? -Math.abs(g.vx) : Math.abs(g.vx);
                else g.vy = g.by < b.y + b.h / 2 ? -Math.abs(g.vy) : Math.abs(g.vy);
                hit(b);
                break;
            }
            if (!game || g.state !== 'play') return;

            if (g.by - r > g.H) {
                lose();
                return;
            }
        }
    }

    function hit(b) {
        const g = game;
        b.alive = false;
        g.lastHit = b;
        b.el.classList.add('is-hit');
        b.el.style.transform += ' scale(0.6)';
        g.score += 100 * g.combo;
        g.combo++;
        // A little faster with every brick
        g.mult = Math.min(1.5, g.mult * 1.05);
        const k = g.base * g.mult / Math.hypot(g.vx, g.vy);
        g.vx *= k;
        g.vy *= k;
        updateHud();
        if (g.bricks.every((x) => !x.alive)) over(true);
    }

    function lose() {
        const g = game;
        g.lives--;
        g.combo = 1;
        updateHud();
        if (g.lives <= 0) {
            over(false);
            return;
        }
        g.state = 'ready';
        showHint();
    }

    function over(won) {
        const g = game;
        g.state = 'over';
        const newBest = g.score > g.best;
        if (newBest) store.set('alex-game-best', g.score);
        track(won ? 'Game won' : 'Game lost');
        const score = 'Score ' + g.score + '.', best = newBest ? ' Best ever. Screenshot it.' : '';
        const lines = won
            ? ['Digital detox complete.', 'No LinkedIn, no Threads, no Instagram. Just Alex. ' + score + best]
            : ['Game over.', score + ' The links live to fight another day.' + best];
        if (won) {
            g.ball.hidden = true;
            const b = g.lastHit;
            faceConfetti(g.left + b.x + b.w / 2, g.top + b.y + b.h / 2);
        }
        setTimeout(() => {
            if (game !== g) return;
            window.macAlert(lines, null, {
                icon: faceURL(64),
                within: g.win.getBoundingClientRect(),
                onClose: () => quitGame()
            });
        }, won && !reduceMotion() ? 1800 : 250);
    }

    // Every brick gone: pixel Alexes burst from the last brick, then fire up from both bottom
    // corners of the window, and rain down across the screen. Big and barely spinning, so the
    // faces stay easy to see.
    function faceConfetti(x0, y0) {
        if (reduceMotion()) return;
        const w = game.win.getBoundingClientRect();
        const layer = document.createElement('div');
        layer.className = 'face-confetti';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
        const bits = [];
        // x, y, direction, spread, count, delay (ms)
        const bursts = [
            [x0, y0, -Math.PI / 2, Math.PI * 1.6, 50, 0],
            [w.left + 20, w.bottom - 20, -Math.PI / 3, 0.7, 45, 250],
            [w.right - 20, w.bottom - 20, -Math.PI * 2 / 3, 0.7, 45, 250],
            [x0, y0, -Math.PI / 2, Math.PI * 2, 40, 600]
        ];
        bursts.forEach(([x, y, dir, spread, count, delay]) => {
            for (let i = 0; i < count; i++) {
                const img = document.createElement('img');
                const size = [32, 48, 64][Math.floor(Math.random() * 3)];
                img.src = faceURL(size);
                img.width = img.height = size;
                img.alt = '';
                img.style.opacity = '0';
                layer.appendChild(img);
                const a = dir + (Math.random() - 0.5) * spread;
                const v = 600 + Math.random() * 900;
                bits.push({
                    img, size, x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, delay,
                    rot: (Math.random() - 0.5) * 40, vr: (Math.random() - 0.5) * 120
                });
            }
        });
        const start = performance.now();
        let last = start;
        (function frame(t) {
            const dt = Math.min((t - last) / 1000, 1 / 30);
            last = t;
            bits.forEach((p) => {
                if (t - start < p.delay) return;
                p.img.style.opacity = '';
                p.vy += 1300 * dt;
                p.vx *= 1 - 0.5 * dt;
                p.x += p.vx * dt;
                p.y += p.vy * dt;
                p.rot += p.vr * dt;
                p.img.style.transform = `translate(${p.x - p.size / 2}px, ${p.y - p.size / 2}px) rotate(${p.rot}deg)`;
            });
            if (t - start < 3200) requestAnimationFrame(frame);
            else layer.remove();
        })(start);
    }

    function endGame() {
        cancelAnimationFrame(game.raf);
        document.removeEventListener('pointermove', game.onMove);
        listen(false);
        game.win.remove();
        game = null;
        root.classList.remove('game-on');
    }

    // Keys go to the game first, unless a menu, alert or the About panel is open
    function onKey(e) {
        if (!game) return;
        const arrow = e.key === 'ArrowLeft' || e.key === 'ArrowRight';
        if (e.type === 'keyup') {
            if (arrow) game.keys[e.key] = false;
            return;
        }
        if (blocked()) return;
        if (arrow) {
            game.keys[e.key] = true;
            e.preventDefault();
            return;
        }
        if (e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            quitGame('Game quit');
        } else if ((e.key === ' ' || e.key === 'Enter') && !(e.target.closest && e.target.closest('button'))) {
            e.preventDefault();
            if (game.state === 'ready') launch();
        }
    }

    // Phones resize the page as the toolbar shows and hides, and when turned
    const onResize = () => game && layout();
    // Switching away mid-press would otherwise leave an arrow key held down
    const onBlur = () => game && (game.keys = {});

    // Listeners are only added while a game is running, so the page does no extra work on load
    function listen(on) {
        const m = on ? 'addEventListener' : 'removeEventListener';
        window[m]('keydown', onKey, true);
        window[m]('keyup', onKey, true);
        window[m]('resize', onResize);
        window[m]('blur', onBlur);
    }
})();
