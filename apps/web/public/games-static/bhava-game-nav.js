// ─────────────────────────────────────────────────────────────────────────────
// bhava-game-nav.js  — Universal Game Navigation Bar for Medhā
// Drop ONE <script src="bhava-game-nav.js"></script> before </body> in any game
// Provides: Back, Home, My Report (IPC-aware with live score modal)
// ─────────────────────────────────────────────────────────────────────────────

(function () {
  'use strict';

  var NAV_SCRIPT_SRC = (document.currentScript && document.currentScript.src) || '';

  const style = document.createElement('style');
  style.textContent = [
    '#bhava-game-nav{position:fixed;top:auto;bottom:0;left:0;right:0;z-index:9999;display:flex;',
    'align-items:center;gap:10px;padding:5px 12px calc(5px + env(safe-area-inset-bottom));',
    'height:calc(52px + env(safe-area-inset-bottom));box-sizing:border-box;',
    'background:rgba(10,29,36,.96);backdrop-filter:blur(14px);',
    '-webkit-backdrop-filter:blur(14px);',
    'border-top:1px solid rgba(165,221,220,.2);',
    "font-family:'Poppins','Inter',sans-serif;}",

    '#bhava-game-nav .bgnav-journey{display:inline-flex;align-items:stretch;flex-shrink:0;',
    'border:1px solid rgba(193,226,226,.22);border-radius:9px;overflow:hidden;}',
    '#bhava-game-nav .bgnav-btn{display:inline-flex;align-items:center;gap:5px;',
    'padding:5px 10px;border-radius:0;font-size:12px;font-weight:700;',
    'letter-spacing:0;border:0;cursor:pointer;min-height:32px;',
    'transition:background .18s,color .18s;',
    'white-space:nowrap;font-family:inherit;background:none;}',
    '#bhava-game-nav .bgnav-btn:focus-visible{outline:2px solid #8bf0da;outline-offset:-2px;}',

    '#bhava-game-nav .bgnav-back{color:#e0eff0;}',
    '#bhava-game-nav .bgnav-back:hover{background:rgba(255,255,255,.12);color:#fff;}',

    '#bhava-game-nav .bgnav-home{border-left:1px solid rgba(193,226,226,.22);color:#e0eff0;}',
    '#bhava-game-nav .bgnav-home:hover{background:rgba(255,255,255,.12);color:#fff;}',

    '#bhava-game-nav .bgnav-next{background:rgba(16,185,129,.15);',
    'border-color:rgba(52,211,153,.4);color:#6ee7b7;}',
    '#bhava-game-nav .bgnav-next:hover{background:rgba(16,185,129,.3);',
    'border-color:rgba(52,211,153,.7);color:#a7f3d0;}',
    '#bhava-game-nav .bgnav-next.bgnav-disabled{opacity:.35;cursor:not-allowed;',
    'pointer-events:none;}',

    '#bhava-game-nav .bgnav-title{font-size:11px;font-weight:600;',
    'color:rgba(227,245,245,.7);letter-spacing:0;',
    'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;',
    'text-align:left;}',

    '#bhava-game-nav .bgnav-report{border-radius:8px;background:rgba(111,224,204,.12);',
    'color:#8df2dc;margin-left:auto;}',
    '#bhava-game-nav .bgnav-report:hover{background:rgba(111,224,204,.22);color:#c6ffef;}',
    '#bhava-game-nav .bgnav-report.bgnav-hidden{display:none;}',
    '#bhava-game-nav .bgnav-next.bgnav-hidden{display:none;}',
    'body.bgnav-has-nav{padding-top:var(--bgnav-original-padding,0px) !important;',
    'padding-bottom:calc(var(--bgnav-original-bottom-padding,0px) + 52px + env(safe-area-inset-bottom)) !important;}',
    '#bhava-layout-toggle{left:auto !important;right:64px !important;',
    'bottom:calc(4px + env(safe-area-inset-bottom)) !important;',
    'background:#f6dc83 !important;color:#17323b !important;border-color:#f6dc83 !important;}',
    '#bhava-layout-controls{left:auto !important;right:12px !important;',
    'bottom:calc(56px + env(safe-area-inset-bottom)) !important;}',
    '#medhaa-music-control,.medhaa-site-music-toggle{right:12px !important;',
    'bottom:calc(4px + env(safe-area-inset-bottom)) !important;}',
    '#medhaa-music-toggle,.medhaa-site-music-toggle{background:#d7f5ef !important;',
    'border-color:#a4e4d9 !important;}',

    '@media(max-width:600px){#bhava-game-nav .bgnav-title{display:none;}',
    '#bhava-game-nav .bgnav-btn{font-size:12px;padding:5px 12px;}',
    '#bhava-game-nav .bgnav-back{background:#294454;color:#ffddd2;}',
    '#bhava-game-nav .bgnav-home{background:#1d574d;color:#e4fff3;}',
    '#bhava-game-nav .bgnav-report{margin-right:100px;padding:5px 8px;}',
    '#bhava-game-nav .bgnav-report-label{display:none;}}',

    // ── No spacer div — use body padding instead to avoid breaking game layouts
    // '#bhava-game-nav-spacer' intentionally removed

    '#bgnav-modal{display:none;position:fixed;inset:0;z-index:10000;',
    'background:rgba(5,5,15,.9);backdrop-filter:blur(18px);',
    '-webkit-backdrop-filter:blur(18px);align-items:center;justify-content:center;',
    "padding:20px;font-family:'Poppins','Inter',sans-serif;}",
    '#bgnav-modal.bgnav-open{display:flex;}',

    '#bgnav-modal-inner{background:linear-gradient(145deg,#0f0e1a,#1a1630);',
    'border:1px solid rgba(167,139,250,.25);border-radius:20px;',
    'padding:28px 24px;width:100%;max-width:460px;',
    'box-shadow:0 24px 64px rgba(0,0,0,.5);}',

    '#bgnav-modal-inner h3{font-size:18px;font-weight:800;color:#e2e8f0;',
    'margin:0 0 4px;display:flex;align-items:center;gap:8px;}',
    '.bgnav-msub{font-size:12px;color:#64748b;margin-bottom:20px;}',

    '.bgnav-srow{display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;margin-bottom:18px;}',
    '.bgnav-sc{background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);',
    'border-radius:14px;padding:14px 10px;text-align:center;}',
    '.bgnav-sc .sl{font-size:10px;font-weight:700;letter-spacing:.1em;',
    'text-transform:uppercase;color:#64748b;margin-bottom:6px;}',
    '.bgnav-sc .sv{font-size:24px;font-weight:800;font-variant-numeric:tabular-nums;',
    'line-height:1;}',
    '.bgnav-sc.iq .sv{color:#818cf8;}.bgnav-sc.eq .sv{color:#f472b6;}',
    '.bgnav-sc.sq .sv{color:#34d399;}',

    '.bgnav-slbl{font-size:10px;font-weight:700;letter-spacing:.08em;',
    'text-transform:uppercase;color:#475569;margin-bottom:8px;}',
    '.bgnav-si{display:flex;align-items:center;justify-content:space-between;',
    'padding:8px 12px;background:rgba(255,255,255,.03);border-radius:10px;',
    'margin-bottom:6px;font-size:12px;color:#94a3b8;',
    'border:1px solid rgba(255,255,255,.05);}',
    '.bgnav-si .sg{font-weight:600;color:#c4b5fd;}',
    '.bgnav-si .ss{color:#fde68a;font-weight:700;}',

    '.bgnav-actions{display:flex;gap:10px;margin-top:18px;}',
    '.bgnav-actions button{flex:1;padding:10px;border-radius:10px;font-size:13px;',
    'font-weight:700;cursor:pointer;font-family:inherit;border:none;',
    'transition:opacity .2s;}',
    '.bgnav-actions button:hover{opacity:.85;}',
    '.bgnav-btn-close{background:rgba(255,255,255,.08)!important;',
    'color:#94a3b8!important;border:1px solid rgba(255,255,255,.1)!important;}',
    '.bgnav-btn-home-m{background:linear-gradient(135deg,#6d28d9,#06b6d4);color:#fff;}',

    '.bgnav-info{text-align:center;color:#475569;font-size:13px;',
    'padding:18px;border:1px dashed rgba(255,255,255,.08);border-radius:12px;}',
    '.bgnav-loading{text-align:center;color:#475569;font-size:13px;padding:18px 0;}',

    // ── Help ("How to play") button + card  (added 2026-11-25) ──────────────
    '#bhava-game-nav .bgnav-help{border-radius:8px;background:#f6dc83;color:#17323b;',
    'font-size:13px;padding:5px 12px;}',
    '#bhava-game-nav .bgnav-help:hover{background:#ffe9a3;}',
    '#bhava-game-nav .bgnav-help.bgnav-hidden{display:none;}',
    '#bhava-help{display:none;position:fixed;inset:0;z-index:10002;align-items:center;',
    'justify-content:safe center;padding:16px;overflow-y:auto;',
    'background:rgba(6,14,24,.78);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);',
    "font-family:'Poppins','Inter',system-ui,sans-serif;}",
    '#bhava-help.bhelp-open{display:flex;flex-direction:column;}',
    '#bhava-help .bhelp-card{width:100%;max-width:480px;margin:auto;background:#fffdf6;color:#17323b;',
    'border-radius:22px;padding:22px 22px 18px;box-shadow:0 24px 64px rgba(0,0,0,.45);}',
    '#bhava-help .bhelp-kicker{font-size:12px;font-weight:800;letter-spacing:.08em;',
    'text-transform:uppercase;color:#0a6e72;margin:0 0 4px;}',
    '#bhava-help h2.bhelp-title{font-size:22px !important;line-height:1.2 !important;margin:0 0 6px !important;color:#17323b;}',
    '#bhava-help .bhelp-goal{font-size:16px;line-height:1.45;margin:0 0 14px;color:#1d3a44;}',
    '#bhava-help ol{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px;}',
    '#bhava-help li{display:flex;align-items:center;gap:12px;padding:10px 12px;',
    'border-radius:14px;background:#eef8f6;font-size:15px;line-height:1.35;}',
    '#bhava-help li .bhelp-n{flex:0 0 30px;height:30px;border-radius:50%;display:grid;',
    'place-items:center;background:#0a6e72;color:#fff;font-weight:800;font-size:14px;}',
    '#bhava-help li .bhelp-i{font-size:24px;flex:0 0 auto;}',
    '#bhava-help .bhelp-tip{font-size:13px;color:#5b6b70;margin:0 0 14px;}',
    '#bhava-help .bhelp-go{width:100%;min-height:50px;border:0;border-radius:14px;cursor:pointer;',
    'font-family:inherit;font-weight:800;font-size:17px;line-height:1;color:#fff;background:linear-gradient(135deg,#0a6e72,#08a8b0);}',
    '#bhava-help .bhelp-go:focus-visible{outline:3px solid #f6dc83;outline-offset:2px;}',
    '#bhava-help[lang=hi] .bhelp-card{font-family:\'Noto Sans Devanagari\',\'Nirmala UI\',Mangal,system-ui,sans-serif;}',
    '#bhava-help[lang=te] .bhelp-card{font-family:\'Noto Sans Telugu\',\'Nirmala UI\',Gautami,\'Telugu Sangam MN\',system-ui,sans-serif;}',
    '#bhava-help .bhelp-bar{display:flex;align-items:center;justify-content:space-between;gap:8px;}',
    '#bhava-help .bhelp-langs{display:flex;gap:4px;background:#eef4f2;border-radius:999px;padding:3px;}',
    '#bhava-help .bhelp-lang{min-width:40px;min-height:32px;border:0;border-radius:999px;background:transparent;color:#2c4a52;font:700 14px/1 system-ui,sans-serif;cursor:pointer;padding:0 8px;}',
    '#bhava-help .bhelp-lang.bhelp-on{background:#0f766e;color:#fff;}',
    '#bhava-help .bhelp-hear{display:inline-flex;align-items:center;gap:6px;min-height:40px;margin:0 0 12px;padding:0 16px;border-radius:999px;border:2px solid #0f766e;background:#fff;color:#0f766e;font:800 15px/1 system-ui,sans-serif;cursor:pointer;}',
    '#bhava-help .bhelp-hear.bhelp-speaking{background:#0f766e;color:#fff;}',
    '#bhava-help .bhelp-lang:focus-visible,#bhava-help .bhelp-hear:focus-visible{outline:3px solid #f6b400;outline-offset:2px;}',
    'html.bhava-short #bhava-help .bhelp-hear{min-height:34px;margin-bottom:6px;}',
    /* "Start here" badge on hub screens (2026-11-26) */
    '.bgnav-start{position:relative !important;outline:3px solid #f6b400 !important;outline-offset:3px;animation:bgnavPulse 1.6s ease-in-out infinite;}',
    '.bgnav-start-badge{position:absolute;top:-12px;right:-6px;z-index:5;background:#f6b400;color:#17323b;font:800 12px/1 system-ui,sans-serif;padding:5px 9px;border-radius:999px;box-shadow:0 2px 6px rgba(0,0,0,.25);pointer-events:none;white-space:nowrap;}',
    '@keyframes bgnavPulse{0%,100%{outline-color:#f6b400}50%{outline-color:rgba(246,180,0,.35)}}',
    '@media (prefers-reduced-motion:reduce){.bgnav-start{animation:none;}}',
    // Landscape phones: two-column card so it fits the short screen
    'html.bhava-short #bhava-help{padding:8px;}',
    'html.bhava-short #bhava-help .bhelp-card{max-width:760px;padding:14px 16px;display:grid;',
    'grid-template-columns:1fr 1.25fr;gap:4px 18px;align-items:start;}',
    'html.bhava-short #bhava-help .bhelp-head{grid-column:1;}',
    'html.bhava-short #bhava-help ol{grid-column:2;grid-row:1 / span 2;margin:0;gap:6px;}',
    'html.bhava-short #bhava-help li{padding:7px 10px;font-size:14px;}',
    'html.bhava-short #bhava-help .bhelp-foot{grid-column:1;}',
    'html.bhava-short #bhava-help .bhelp-goal{font-size:15px;margin-bottom:8px;}',
    'html.bhava-short:not(.bhava-landscape) #bhava-help .bhelp-card{display:block;}',

    // ── Landscape phones: the nav becomes a slim rail on the right, so the
    //    game keeps its full height (added 2026-11-25) ───────────────────────
    'html.bhava-short.bhava-landscape #bhava-game-nav{top:0;bottom:0;left:auto;right:0;',
    'width:calc(64px + env(safe-area-inset-right));height:auto;flex-direction:column;',
    'align-items:stretch;justify-content:flex-start;gap:6px;',
    'padding:calc(6px + env(safe-area-inset-top)) calc(5px + env(safe-area-inset-right)) 6px 5px;',
    'border-top:0;border-left:1px solid rgba(165,221,220,.2);}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-journey{flex-direction:column;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-home{border-left:0;border-top:1px solid rgba(193,226,226,.22);}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-btn{justify-content:center;',
    'font-size:12px;padding:8px 2px;min-height:40px;height:auto;max-height:52px;min-width:0;width:100%;flex:0 0 auto;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-title{display:none;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-report{margin:0 !important;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-report-label{display:none;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-help-label{display:none;}',
    'html.bhava-short.bhava-landscape #bhava-game-nav .bgnav-help{font-size:18px;}',
    'html.bhava-short.bhava-landscape body.bgnav-has-nav{',
    'padding-bottom:var(--bgnav-original-bottom-padding,0px) !important;',
    'padding-right:calc(64px + env(safe-area-inset-right)) !important;}',
    'html.bhava-short.bhava-landscape #medhaa-music-control,',
    'html.bhava-short.bhava-landscape .medhaa-site-music-toggle{right:10px !important;',
    'bottom:10px !important;}',
    // Full-screen fixed layers in games must stop where the nav starts
    '.bgnav-fit-b{bottom:calc(52px + env(safe-area-inset-bottom)) !important;height:auto !important;max-height:none !important;}',
    'html.bhava-short.bhava-landscape .bgnav-fit-b{bottom:0 !important;}',
    'html.bhava-short.bhava-landscape .bgnav-fit-b,.bgnav-fit-r{right:calc(64px + env(safe-area-inset-right)) !important;width:auto !important;}',
    '.bgnav-scroll{overflow-y:auto !important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;}',
    'html.bhava-short.bhava-landscape .bgnav-shift-l{translate:calc(-64px - env(safe-area-inset-right)) 0 !important;}',
  ].join('');
  document.head.appendChild(style);

  // ── Nav bar ────────────────────────────────────────────────────────────────
  const gameTitle = (document.title || 'Game').replace(/bhava|tech/gi, '').trim().slice(0, 32);
  const nav = document.createElement('div');
  nav.id = 'bhava-game-nav';
  nav.setAttribute('role', 'navigation');
  nav.setAttribute('aria-label', 'Game navigation');
  nav.innerHTML =
    '<div class="bgnav-journey" role="group" aria-label="Game and site navigation">' +
      '<button class="bgnav-btn bgnav-back" id="bgnav-back" aria-label="Go back">Back</button>' +
      '<button class="bgnav-btn bgnav-home" id="bgnav-home" aria-label="Go home">Home</button>' +
    '</div>' +
    '<button class="bgnav-btn bgnav-next bgnav-hidden" id="bgnav-next" aria-label="Next">Next &#8594;</button>' +
    '<span class="bgnav-title">' + gameTitle + '</span>' +
    '<button class="bgnav-btn bgnav-help bgnav-hidden" id="bgnav-help" aria-label="How to play">? <span class="bgnav-help-label">How to play</span></button>' +
    '<button class="bgnav-btn bgnav-report bgnav-hidden" id="bgnav-report" aria-label="My report">&#128202;<span class="bgnav-report-label"> My Report</span></button>';

  // Insert nav at top — use body padding instead of a spacer div so game
  // layouts using position:fixed / height:100vh are not broken
  var existingPadding = parseFloat(getComputedStyle(document.body).paddingTop) || 0;
  var existingBottomPadding = parseFloat(getComputedStyle(document.body).paddingBottom) || 0;
  document.body.insertBefore(nav, document.body.firstChild);
  document.body.style.setProperty('--bgnav-original-padding', existingPadding + 'px');
  document.body.style.setProperty('--bgnav-original-bottom-padding', existingBottomPadding + 'px');
  document.body.classList.add('bgnav-has-nav');

  // ── Report modal ───────────────────────────────────────────────────────────
  const modal = document.createElement('div');
  modal.id = 'bgnav-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.innerHTML =
    '<div id="bgnav-modal-inner">' +
      '<h3>&#128202; My Report</h3>' +
      '<div class="bgnav-msub" id="bgnav-msub">Your cognitive scores</div>' +
      '<div id="bgnav-mbody"><div class="bgnav-loading">Fetching scores…</div></div>' +
      '<div class="bgnav-actions">' +
        '<button class="bgnav-btn-close" id="bgnav-mclose">&#10005; Close</button>' +
        '<button class="bgnav-btn-home-m" id="bgnav-mhome">&#127968; Go Home</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(modal);

  // ── In-game screen history ──────────────────────────────────────────────────
  // Many games swap full-screen "pages" in place (e.g. `.screen.active`,
  // `.level-section.active-level`) without ever touching browser history, so a
  // real `history.back()` skips straight past all of them to the previous SITE
  // page. We watch for these class-toggle conventions and let Back step
  // through them one at a time first, only leaving the game once there are no
  // more internal screens left to go back to.
  var _screenStack = [];
  var _trackedGroups = [];
  var _restoring = false;

  function trackScreens(selector, activeClass) {
    _trackedGroups.push({ selector: selector, activeClass: activeClass, lastEl: document.querySelector(selector + '.' + activeClass) });
  }

  function syncScreenGroups() {
    if (_restoring) return;
    _trackedGroups.forEach(function (g) {
      var current = document.querySelector(g.selector + '.' + g.activeClass);
      if (current !== g.lastEl) {
        if (g.lastEl) _screenStack.push({ selector: g.selector, activeClass: g.activeClass, el: g.lastEl });
        g.lastEl = current;
      }
    });
  }

  // Built-in conventions used across most Medhā/Bhava games — opt-in extra
  // conventions via `window.BhavaNav.trackScreens(selector, activeClass)`.
  trackScreens('.screen', 'active');
  trackScreens('.level-section', 'active-level');

  new MutationObserver(syncScreenGroups).observe(document.body, { attributes: true, attributeFilter: ['class'], subtree: true });

  function internalBack() {
    syncScreenGroups();
    if (_screenStack.length === 0) return false;
    var entry = _screenStack.pop();
    _restoring = true;
    document.querySelectorAll(entry.selector + '.' + entry.activeClass).forEach(function (el) { el.classList.remove(entry.activeClass); });
    entry.el.classList.add(entry.activeClass);
    _trackedGroups.forEach(function (g) { if (g.selector === entry.selector && g.activeClass === entry.activeClass) g.lastEl = entry.el; });
    entry.el.dispatchEvent(new CustomEvent('bhava:screen-restored', { bubbles: true, detail: { selector: entry.selector, activeClass: entry.activeClass } }));
    setTimeout(function () { _restoring = false; }, 0);
    return true;
  }

  function clearScreenHistory() {
    _screenStack.length = 0;
    _trackedGroups.forEach(function (g) {
      g.lastEl = document.querySelector(g.selector + '.' + g.activeClass);
    });
  }

  // ── Actions ────────────────────────────────────────────────────────────────
  function goHome() { window.location.href = '/student'; }
  function goBack() { if (internalBack()) return; window.history.length > 1 ? window.history.back() : goHome(); }

  // ── Opt-in Next button (hidden until a game wires it up) ────────────────────
  // Deliberately does nothing on its own: a game must call `BhavaNav.setNext(fn)`
  // to show it, and `BhavaNav.setNextEnabled(bool)` to gate it — so any existing
  // in-game "Next Level"/completion logic is never bypassed or duplicated.
  var nextHandler = null;
  document.getElementById('bgnav-next').addEventListener('click', function () { if (nextHandler) nextHandler(); });

  document.getElementById('bgnav-back').addEventListener('click', goBack);
  document.getElementById('bgnav-home').addEventListener('click', goHome);
  document.getElementById('bgnav-mclose').addEventListener('click', function () { modal.classList.remove('bgnav-open'); });
  document.getElementById('bgnav-mhome').addEventListener('click', goHome);
  modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('bgnav-open'); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') modal.classList.remove('bgnav-open'); });

  // ── Student ID resolution (checks all possible sources) ───────────────────
  function resolveStudentId() {
    // 1. Direct window variable (set by BhavaNav.setStudent or bhava-session bridge)
    if (window._bhavaStudentId) return String(window._bhavaStudentId);

    // 2. sessionStorage key written by bhava-session.js bridge
    try {
      var ss = sessionStorage.getItem('bhavaStudentId');
      if (ss) return ss;
    } catch (e) {}

    // 3. BhavaSession public API (most reliable — reads currentStudent directly)
    if (window.BhavaSession && typeof window.BhavaSession.getStudent === 'function') {
      var st = window.BhavaSession.getStudent();
      if (st && st.id) return String(st.id);
    }

    return null;
  }

  // ── Report fetch ───────────────────────────────────────────────────────────
  var MEDHAA_API_URL = 'https://medhaa-tni1.onrender.com/api';

  function medhaaToken() {
    try { return localStorage.getItem('accessToken'); } catch (e) { return null; }
  }

  async function openReportFromMedhaa(body, sub) {
    sub.textContent = 'Your Medhā activity';
    try {
      var res = await fetch(MEDHAA_API_URL + '/games/history?limit=5', {
        headers: { 'Authorization': 'Bearer ' + medhaaToken() }
      });
      if (!res.ok) throw new Error('Request failed (' + res.status + ')');
      var data = await res.json();
      var s = data.summary || {};

      var sessH = !data.sessions || data.sessions.length === 0
        ? '<div class="bgnav-info">No sessions yet. Start playing!</div>'
        : data.sessions.map(function (sess) {
            var d = sess.startedAt
              ? new Date(sess.startedAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
              : '';
            return '<div class="bgnav-si">'
              + '<span class="sg">' + (sess.gameName || 'Game') + '</span>'
              + '<span class="ss">' + (sess.score ?? '—') + ' pts</span>'
              + '<span>' + d + '</span>'
              + '</div>';
          }).join('');

      body.innerHTML =
        '<div class="bgnav-srow">'
          + '<div class="bgnav-sc iq"><div class="sl">Played</div><div class="sv">' + (s.gamesCompleted ?? 0) + '</div></div>'
          + '<div class="bgnav-sc eq"><div class="sl">Avg Score</div><div class="sv">' + (s.averageScore ?? '—') + '</div></div>'
          + '<div class="bgnav-sc sq"><div class="sl">Best Score</div><div class="sv">' + (s.bestScore ?? '—') + '</div></div>'
        + '</div>'
        + '<div class="bgnav-slbl">Recent Sessions</div>'
        + sessH;
    } catch (err) {
      body.innerHTML = '<div class="bgnav-info">Error: ' + err.message + '</div>';
    }
  }

  async function openReport() {
    modal.classList.add('bgnav-open');
    var body = document.getElementById('bgnav-mbody');
    var sub  = document.getElementById('bgnav-msub');
    body.innerHTML = '<div class="bgnav-loading">Fetching scores from Medhā…</div>';

    // Prefer the current Medhā login (web + Android) over the legacy Electron IPC path.
    if (medhaaToken()) {
      await openReportFromMedhaa(body, sub);
      return;
    }

    if (!window.bhava) {
      body.innerHTML = '<div class="bgnav-info">Not logged in.<br>Please log in from Home first.</div>';
      return;
    }

    var sid = resolveStudentId();
    if (!sid) {
      body.innerHTML = '<div class="bgnav-info">Not logged in.<br>Please log in from Home first.</div>';
      return;
    }

    sub.textContent = 'Student ID: ' + sid;
    try {
      var res = await Promise.allSettled([
        window.bhava.getIQScores(sid),
        window.bhava.getEQScores(sid),
        window.bhava.getSQScores(sid),
        window.bhava.getGameSessions(sid)
      ]);

      function fmtScore(r) {
        if (r.status !== 'fulfilled' || !r.value) return '—';
        var v = r.value;
        var s = v.iq_score ?? v.eq_score ?? v.sq_score ?? v.score ?? v;
        return typeof s === 'number' ? Math.round(s) : '—';
      }

      var list = res[3].status === 'fulfilled' && Array.isArray(res[3].value)
        ? res[3].value.slice(0, 5) : [];

      var sessH = list.length === 0
        ? '<div class="bgnav-info">No sessions yet. Start playing!</div>'
        : list.map(function (s) {
            var d = s.played_at
              ? new Date(s.played_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
              : '';
            return '<div class="bgnav-si">'
              + '<span class="sg">' + (s.game_name || s.gameName || 'Game') + '</span>'
              + '<span class="ss">' + (s.raw_score ?? s.score ?? '—') + ' pts</span>'
              + '<span>' + d + '</span>'
              + '</div>';
          }).join('');

      body.innerHTML =
        '<div class="bgnav-srow">'
          + '<div class="bgnav-sc iq"><div class="sl">IQ</div><div class="sv">' + fmtScore(res[0]) + '</div></div>'
          + '<div class="bgnav-sc eq"><div class="sl">EQ</div><div class="sv">' + fmtScore(res[1]) + '</div></div>'
          + '<div class="bgnav-sc sq"><div class="sl">SQ</div><div class="sv">' + fmtScore(res[2]) + '</div></div>'
        + '</div>'
        + '<div class="bgnav-slbl">Recent Sessions</div>'
        + sessH;
    } catch (err) {
      body.innerHTML = '<div class="bgnav-info">Error: ' + err.message + '</div>';
    }
  }

  document.getElementById('bgnav-report').addEventListener('click', openReport);

  // ── Show Report button once logged in (Medhā web/Android, or Electron IPC) ──
  function checkReady() {
    if (medhaaToken()) {
      document.getElementById('bgnav-report').classList.remove('bgnav-hidden');
      return true;
    }
    if (!window.bhava) return false;
    var sid = resolveStudentId();
    if (sid) {
      document.getElementById('bgnav-report').classList.remove('bgnav-hidden');
      return true;
    }
    return false;
  }

  var checks = 0;
  var poll = setInterval(function () {
    if (checkReady() || ++checks > 40) clearInterval(poll);
  }, 250);

  // ── Touch drag bridge ──────────────────────────────────────────────────────
  // Mobile WebViews don't fire HTML5 drag events for finger drags, so translate
  // touch gestures on [draggable="true"] into dragstart/dragover/drop/dragend.
  // Games with their own touch drag opt out with data-touch-drag="custom".
  (function initTouchDragBridge() {
    if (window.__medhaaTouchDragBridge) return;
    window.__medhaaTouchDragBridge = true;

    var drag = null;
    var EDGE = 70;

    // Without this the browser may claim the gesture as a scroll and cancel the drag.
    var touchStyle = document.createElement('style');
    touchStyle.textContent = '[draggable="true"]:not([data-touch-drag="custom"]){touch-action:none;}';
    document.head.appendChild(touchStyle);

    function makeTransfer() {
      var store = {};
      return {
        dropEffect: 'move', effectAllowed: 'all', files: [], items: [],
        get types() { return Object.keys(store); },
        setData: function (type, value) { store[String(type)] = String(value); },
        getData: function (type) { return store[String(type)] || ''; },
        clearData: function (type) { if (type) delete store[type]; else store = {}; },
        setDragImage: function () {},
      };
    }

    function fire(target, type, x, y, related) {
      if (!target) return false;
      var event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperties(event, {
        dataTransfer: { value: drag.transfer },
        clientX: { value: x }, clientY: { value: y },
        pageX: { value: x + window.scrollX }, pageY: { value: y + window.scrollY },
        relatedTarget: { value: related || null },
      });
      return !target.dispatchEvent(event);
    }

    function elementAt(x, y) {
      return document.elementFromPoint(x, y) || document.body;
    }

    function spawnGhost(source, x, y) {
      var rect = source.getBoundingClientRect();
      var ghost = source.cloneNode(true);
      ghost.removeAttribute('id');
      ghost.querySelectorAll('[id]').forEach(function (n) { n.removeAttribute('id'); });
      ghost.setAttribute('aria-hidden', 'true');
      ghost.style.cssText += ';position:fixed;margin:0;z-index:2147483647;pointer-events:none;' +
        'opacity:.85;transform:scale(1.04);box-shadow:0 10px 26px rgba(0,0,0,.45);' +
        'width:' + rect.width + 'px;height:' + rect.height + 'px;box-sizing:border-box;';
      drag.offsetX = x - rect.left;
      drag.offsetY = y - rect.top;
      document.body.appendChild(ghost);
      drag.ghost = ghost;
      moveGhost(x, y);
    }

    function moveGhost(x, y) {
      if (!drag.ghost) return;
      drag.ghost.style.left = (x - drag.offsetX) + 'px';
      drag.ghost.style.top = (y - drag.offsetY) + 'px';
    }

    function autoScroll() {
      if (!drag || !drag.active) return;
      var step = 0;
      var bottomEdge = window.innerHeight - EDGE - 52;
      // Only scroll toward an edge the finger has moved toward, not one it started in.
      if (drag.y < EDGE && drag.y < drag.startY - 10) step = -Math.ceil((EDGE - drag.y) / 5);
      else if (drag.y > bottomEdge && drag.y > drag.startY + 10) step = Math.ceil((drag.y - bottomEdge) / 5);
      if (step) {
        window.scrollBy(0, step);
        updateTarget(drag.x, drag.y);
      }
      drag.raf = requestAnimationFrame(autoScroll);
    }

    function updateTarget(x, y) {
      var under = elementAt(x, y);
      if (under !== drag.over) {
        if (drag.over) fire(drag.over, 'dragleave', x, y, under);
        fire(under, 'dragenter', x, y, drag.over);
        drag.over = under;
      }
      drag.accepted = fire(under, 'dragover', x, y);
    }

    function finish(dropped) {
      if (!drag) return;
      var state = drag;
      if (state.active) {
        cancelAnimationFrame(state.raf);
        if (state.ghost) state.ghost.remove();
        if (dropped) {
          updateTarget(state.x, state.y);
          if (state.accepted) fire(state.over, 'drop', state.x, state.y);
          else fire(state.over, 'dragleave', state.x, state.y);
        } else if (state.over) {
          fire(state.over, 'dragleave', state.x, state.y);
        }
        fire(state.source, 'dragend', state.x, state.y);
      }
      drag = null;
    }

    document.addEventListener('touchstart', function (event) {
      if (drag) finish(false);
      if (event.touches.length !== 1) return;
      var source = event.target.closest && event.target.closest('[draggable="true"]');
      if (!source || source.closest('[data-touch-drag="custom"], #bhava-game-nav')) return;
      if (event.target.closest('input, textarea, select, [contenteditable="true"]')) return;
      var touch = event.touches[0];
      drag = { source: source, startX: touch.clientX, startY: touch.clientY, x: touch.clientX, y: touch.clientY, active: false };
    }, { capture: true, passive: true });

    document.addEventListener('touchmove', function (event) {
      if (!drag) return;
      var touch = event.touches[0];
      drag.x = touch.clientX;
      drag.y = touch.clientY;
      if (!drag.active) {
        var dx = drag.x - drag.startX;
        var dy = drag.y - drag.startY;
        if (Math.abs(dx) < 4 && Math.abs(dy) < 4) return;
        drag.transfer = makeTransfer();
        if (fire(drag.source, 'dragstart', drag.startX, drag.startY)) {
          drag = null;
          return;
        }
        drag.active = true;
        spawnGhost(drag.source, drag.x, drag.y);
        drag.raf = requestAnimationFrame(autoScroll);
      }
      if (event.cancelable) event.preventDefault();
      moveGhost(drag.x, drag.y);
      updateTarget(drag.x, drag.y);
    }, { capture: true, passive: false });

    document.addEventListener('touchend', function (event) {
      if (!drag) return;
      if (drag.active) event.preventDefault();
      finish(true);
    }, { capture: true, passive: false });

    document.addEventListener('touchcancel', function () { finish(false); }, { capture: true, passive: true });

    // Browser-native touch drag (e.g. long-press on newer Chrome) wins if it starts first.
    document.addEventListener('dragstart', function (event) {
      if (event.isTrusted && drag && !drag.active) drag = null;
    }, true);
  })();

  // ── How-to-play card (added 2026-11-25) ────────────────────────────────────
  // Content lives in bhava-game-help.js (one entry per game, keyed by file
  // name). The card opens automatically the first time a child opens a game,
  // and any time from the "? How to play" button.
  var helpEl = null;
  var helpData = null;
  var helpReturnFocus = null;
  function gameKey() {
    var path = (location.pathname || '').replace(/\/index\.html?$/i, '').replace(/\/$/, '');
    var last = path.split('/').pop() || '';
    return decodeURIComponent(last).replace(/\.html?$/i, '').toLowerCase();
  }
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
  // Languages for the card (2026-11-26). An entry may carry hi:{…} and te:{…}
  // with the same fields (title, goal, steps: [text…], tip); missing ones fall
  // back to English. "🔊 Hear it" reads the card aloud with the device's voice.
  var HELP_UI = {
    en: { name: 'English', short: 'EN', kicker: 'How to play', go: "Got it — let's play!", hear: 'Hear it', stop: 'Stop', voice: 'en-IN' },
    hi: { name: 'हिंदी', short: 'हिं', kicker: 'कैसे खेलें', go: 'समझ गया — चलो खेलें!', hear: 'सुनें', stop: 'रोकें', voice: 'hi-IN' },
    te: { name: 'తెలుగు', short: 'తె', kicker: 'ఎలా ఆడాలి', go: 'అర్థమైంది — ఆడదాం!', hear: 'వినండి', stop: 'ఆపండి', voice: 'te-IN' }
  };
  var helpLang = 'en';
  try { var savedLang = localStorage.getItem('bhava-help-lang'); if (HELP_UI[savedLang]) helpLang = savedLang; } catch (e) {}
  var canSpeak = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  function helpFor(h, lang) {
    var t = (lang !== 'en' && h[lang]) || {};
    var steps = (h.steps || []).map(function (st, i) {
      var icon = Array.isArray(st) ? st[0] : '';
      var text = Array.isArray(st) ? st[1] : st;
      return [icon, (t.steps && t.steps[i]) || text];
    });
    return { title: t.title || h.title || gameTitle, goal: t.goal || h.goal, steps: steps, tip: t.tip || h.tip };
  }
  function stopSpeaking() {
    if (!canSpeak) return;
    try { window.speechSynthesis.cancel(); } catch (e) {}
    var b = document.getElementById('bhelp-hear');
    if (b) { b.classList.remove('bhelp-speaking'); b.querySelector('.bhelp-hear-t').textContent = HELP_UI[helpLang].hear; }
  }
  function speakHelp(c) {
    if (!canSpeak) return;
    var synth = window.speechSynthesis;
    if (synth.speaking) { stopSpeaking(); return; }
    var ui = HELP_UI[helpLang];
    var parts = [c.title + '.', c.goal].concat(c.steps.map(function (s, i) { return (i + 1) + '. ' + s[1]; }));
    if (c.tip) parts.push(c.tip);
    var voices = synth.getVoices() || [];
    var want = ui.voice.toLowerCase(), base = want.split('-')[0];
    var voice = voices.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-') === want; })[0] ||
                voices.filter(function (v) { return (v.lang || '').toLowerCase().indexOf(base) === 0; })[0] || null;
    var b = document.getElementById('bhelp-hear');
    parts.forEach(function (text, i) {
      var u = new SpeechSynthesisUtterance(text);
      u.lang = ui.voice; if (voice) u.voice = voice;
      u.rate = 0.92; u.pitch = 1.05;
      if (i === parts.length - 1) u.onend = u.onerror = function () { stopSpeaking(); };
      synth.speak(u);
    });
    if (b) { b.classList.add('bhelp-speaking'); b.querySelector('.bhelp-hear-t').textContent = ui.stop; }
  }
  function renderHelp(h) {
    var c = helpFor(h, helpLang), ui = HELP_UI[helpLang];
    var langs = ['en'].concat(['hi', 'te'].filter(function (l) { return !!h[l]; }));
    var steps = c.steps.map(function (st, i) {
      return '<li><span class="bhelp-n">' + (i + 1) + '</span>' +
        (st[0] ? '<span class="bhelp-i" aria-hidden="true">' + esc(st[0]) + '</span>' : '') +
        '<span>' + esc(st[1]) + '</span></li>';
    }).join('');
    helpEl.setAttribute('lang', helpLang);
    helpEl.innerHTML =
      '<div class="bhelp-card">' +
        '<div class="bhelp-head">' +
          '<div class="bhelp-bar">' +
            '<p class="bhelp-kicker">' + esc(ui.kicker) + '</p>' +
            (langs.length > 1 ? '<div class="bhelp-langs" role="group" aria-label="Language">' + langs.map(function (l) {
              return '<button type="button" class="bhelp-lang' + (l === helpLang ? ' bhelp-on' : '') + '" data-lang="' + l + '" aria-pressed="' + (l === helpLang) + '" title="' + esc(HELP_UI[l].name) + '">' + esc(HELP_UI[l].short) + '</button>';
            }).join('') + '</div>' : '') +
          '</div>' +
          '<h2 class="bhelp-title" id="bhelp-title">' + esc(c.title) + '</h2>' +
          '<p class="bhelp-goal">' + esc(c.goal) + '</p>' +
          (canSpeak ? '<button type="button" class="bhelp-hear" id="bhelp-hear"><span aria-hidden="true">🔊</span> <span class="bhelp-hear-t">' + esc(ui.hear) + '</span></button>' : '') +
        '</div>' +
        '<ol>' + steps + '</ol>' +
        '<div class="bhelp-foot">' +
          (c.tip ? '<p class="bhelp-tip">💡 ' + esc(c.tip) + '</p>' : '') +
          '<button type="button" class="bhelp-go" id="bhelp-go">' + esc(ui.go) + '</button>' +
        '</div>' +
      '</div>';
    document.getElementById('bhelp-go').addEventListener('click', closeHelp);
    var hear = document.getElementById('bhelp-hear');
    if (hear) hear.addEventListener('click', function () { speakHelp(c); });
    Array.prototype.forEach.call(helpEl.querySelectorAll('.bhelp-lang'), function (btn) {
      btn.addEventListener('click', function () {
        stopSpeaking();
        helpLang = btn.getAttribute('data-lang');
        try { localStorage.setItem('bhava-help-lang', helpLang); } catch (e) {}
        renderHelp(h);
        var again = helpEl.querySelector('.bhelp-lang[data-lang="' + helpLang + '"]');
        if (again) again.focus({ preventScroll: true });
      });
    });
  }
  function buildHelp(h) {
    helpEl = document.createElement('div');
    helpEl.id = 'bhava-help';
    helpEl.setAttribute('role', 'dialog');
    helpEl.setAttribute('aria-modal', 'true');
    helpEl.setAttribute('aria-labelledby', 'bhelp-title');
    document.body.appendChild(helpEl);
    renderHelp(h);
    helpEl.addEventListener('click', function (e) { if (e.target === helpEl) closeHelp(); });
    if (canSpeak) { try { window.speechSynthesis.getVoices(); } catch (e) {} }
  }
  function openHelp() {
    if (!helpData) return;
    if (!helpEl) buildHelp(helpData);
    helpReturnFocus = document.activeElement;
    helpEl.classList.add('bhelp-open');
    var go = document.getElementById('bhelp-go');
    if (go) go.focus({ preventScroll: true });
  }
  function closeHelp() {
    if (!helpEl) return;
    stopSpeaking();
    helpEl.classList.remove('bhelp-open');
    try { localStorage.setItem('bhava-help-seen:' + gameKey(), '1'); } catch (e) {}
    if (helpReturnFocus && helpReturnFocus.focus) helpReturnFocus.focus({ preventScroll: true });
    markStart();
  }

  // Hub screens with many equal buttons: highlight the one to try first
  // (help entry field "start" = text on that button) until the child taps it.
  function markStart() {
    if (!helpData || !helpData.start) return;
    var key = 'bhava-started:' + gameKey();
    try { if (localStorage.getItem(key) === '1') return; } catch (e) {}
    var want = String(helpData.start).toLowerCase();
    var tries = 0;
    (function find() {
      var best = null, bestLen = 1e9;
      var els = document.querySelectorAll('button,a,[role="button"],[onclick],[data-screen],[data-action],[data-target],[class*="card"],[class*="-item"],.tile,.menu-btn,li');
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (el.closest('#bhava-game-nav,#bhava-help')) continue;
        var t = (el.innerText || '').trim().toLowerCase();
        if (!t || t.indexOf(want) === -1) continue;
        var r = el.getBoundingClientRect();
        if (r.width < 20 || r.height < 20) continue;
        if (t.length < bestLen) { best = el; bestLen = t.length; }
      }
      if (!best) { if (++tries < 12) setTimeout(find, 400); return; }
      if (best.classList.contains('bgnav-start')) return;
      best.classList.add('bgnav-start');
      var badge = document.createElement('span');
      badge.className = 'bgnav-start-badge';
      badge.textContent = '★ Start here';
      best.appendChild(badge);
      var cs = getComputedStyle(best);
      if (cs.overflow !== 'visible' || cs.overflowY !== 'visible') { badge.style.top = '4px'; badge.style.right = '6px'; }
      best.addEventListener('click', function () {
        try { localStorage.setItem(key, '1'); } catch (e) {}
        best.classList.remove('bgnav-start');
        if (badge.parentNode) badge.parentNode.removeChild(badge);
      }, { once: true });
    })();
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && helpEl && helpEl.classList.contains('bhelp-open')) closeHelp();
  });
  document.getElementById('bgnav-help').addEventListener('click', openHelp);
  function initHelp() {
    var all = window.BHAVA_GAME_HELP || {};
    helpData = all[gameKey()] || null;
    if (!helpData) return;
    document.getElementById('bgnav-help').classList.remove('bgnav-hidden');
    var seen = false;
    try { seen = localStorage.getItem('bhava-help-seen:' + gameKey()) === '1'; } catch (e) {}
    if (!seen && helpData.auto !== false && document.documentElement.getAttribute('data-bhava-help') !== 'manual') openHelp();
    else markStart();
  }
  if (window.BHAVA_GAME_HELP) {
    initHelp();
  } else if (NAV_SCRIPT_SRC) {
    var helpScript = document.createElement('script');
    helpScript.src = NAV_SCRIPT_SRC.replace(/bhava-game-nav\.js(\?.*)?$/, 'bhava-game-help.js');
    helpScript.onload = initHelp;
    // Games in their own sub-folder share the one help file in the folder above.
    helpScript.onerror = function () {
      var up = document.createElement('script');
      up.src = helpScript.src.replace(/[^\/]+\/bhava-game-help\.js$/, 'bhava-game-help.js');
      up.onload = initHelp;
      if (up.src !== helpScript.src) document.head.appendChild(up);
    };
    document.head.appendChild(helpScript);
  }

  // ── Keep full-screen game layers clear of the nav bar (added 2026-11-25) ──
  // Some games put each screen in a position:fixed; inset:0 layer, which
  // ignores body padding, so the nav covered their bottom buttons.
  var fitTimer = null;
  function fitFixedLayers() {
    var vw = window.innerWidth, vh = window.innerHeight;
    var els = document.body.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id === 'bhava-game-nav' || el.id === 'bhava-help' || el.id === 'bgnav-modal' ||
          el.id === 'bhava-rotate-block' || el.closest('#bhava-game-nav,#bhava-help,#bgnav-modal')) continue;
      if (el.classList.contains('bgnav-fit-b')) continue;
      var cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.pointerEvents === 'none') continue;
      var r = el.getBoundingClientRect();
      if (r.top <= 1 && r.width >= vw * 0.9 && r.height >= vh * 0.9) el.classList.add('bgnav-fit-b');
    }
    // A full-screen layer whose content is taller than the screen can't be
    // scrolled (its buttons were simply cut off) — let it scroll.
    document.querySelectorAll('.bgnav-fit-b').forEach(function (layer) {
      if (layer.classList.contains('bgnav-scroll')) return;
      var oy = getComputedStyle(layer).overflowY;
      if ((oy === 'visible' || oy === 'hidden') && layer.scrollHeight > layer.clientHeight + 2) layer.classList.add('bgnav-scroll');
    });
  }
  // Mark short / landscape screens here too, so the rail works even in the
  // few games that don't load bhava-responsive.js.
  function markShort() {
    var h = (window.visualViewport && window.visualViewport.height) || window.innerHeight;
    document.documentElement.classList.toggle('bhava-short', h < 560);
    document.documentElement.classList.toggle('bhava-landscape', window.innerWidth > window.innerHeight);
  }
  markShort();
  window.addEventListener('resize', markShort);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', markShort);

  // In rail mode, small floating buttons pinned to the right edge (sound,
  // settings…) would sit under the rail — nudge them left.
  function shiftRightEdgeButtons() {
    var root = document.documentElement;
    var prev = Array.prototype.slice.call(document.querySelectorAll('.bgnav-shift-l'));
    prev.forEach(function (el) { el.classList.remove('bgnav-shift-l'); });
    var want = [];
    if (!(root.classList.contains('bhava-short') && root.classList.contains('bhava-landscape'))) return;
    var vw = window.innerWidth;
    var els = document.body.querySelectorAll('*');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.closest('#bhava-game-nav,#bhava-help,#bgnav-modal')) continue;
      var cs = getComputedStyle(el);
      if (cs.position !== 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') continue;
      if (el.parentElement && el.parentElement.closest('.bgnav-shift-l')) continue;
      var r = el.getBoundingClientRect();
      if (r.width > 0 && r.width < vw * 0.4 && r.right > vw - 70) want.push(el);
    }
    want.forEach(function (el) { el.classList.add('bgnav-shift-l'); });
  }
  function queueFit() { clearTimeout(fitTimer); fitTimer = setTimeout(function () { fitFixedLayers(); shiftRightEdgeButtons(); if (fitObserver) fitObserver.takeRecords(); }, 150); }
  queueFit();
  window.addEventListener('load', queueFit);
  window.addEventListener('resize', queueFit);
  var fitObserver = new MutationObserver(queueFit);
  fitObserver.observe(document.body, { attributes: true, attributeFilter: ['class', 'style', 'hidden'], subtree: true, childList: true });

  // ── Public API ─────────────────────────────────────────────────────────────
  window.BhavaNav = {
    setStudent: function (id) {
      window._bhavaStudentId = String(id);
      try { sessionStorage.setItem('bhavaStudentId', String(id)); } catch (e) {}
      document.getElementById('bgnav-report').classList.remove('bgnav-hidden');
    },
    openReport: openReport,
    openHelp:   openHelp,
    goHome:     goHome,
    goBack:     goBack,
    clearScreenHistory: clearScreenHistory,
    // Register an extra screen-toggle convention for the in-game Back stack
    // (built-in: '.screen'/'active' and '.level-section'/'active-level').
    trackScreens: trackScreens,
    // Opt-in Next button — games own the handler AND the enabled/disabled state,
    // so their existing next-level/completion gating logic stays in full control.
    setNext: function (handler) {
      nextHandler = typeof handler === 'function' ? handler : null;
      document.getElementById('bgnav-next').classList.toggle('bgnav-hidden', !nextHandler);
    },
    setNextEnabled: function (enabled) {
      document.getElementById('bgnav-next').classList.toggle('bgnav-disabled', !enabled);
    },
    clearNext: function () {
      nextHandler = null;
      document.getElementById('bgnav-next').classList.add('bgnav-hidden');
    },
  };

})();

// Phones held sideways: load bhava-fit.js from the same folder as this file (5 Dec 2026).
(function () {
  try {
    if (window.__bhavaFit || document.querySelector('script[data-bhava-fit]')) return;
    var me = (document.currentScript && document.currentScript.src) || '';
    if (!me) return;
    var s = document.createElement('script');
    s.src = me.replace(/bhava-game-nav\.js(\?.*)?$/, 'bhava-fit.js');
    s.setAttribute('data-bhava-fit', '1');
    (document.head || document.documentElement).appendChild(s);
  } catch (e) {}
})();

// Readable minimum text on phones (5 Dec 2026).
(function(){try{if(document.querySelector('link[data-bhava-readable]'))return;
var me=(document.currentScript&&document.currentScript.src)||'';if(!me)return;
var l=document.createElement('link');l.rel='stylesheet';l.href=me.replace(/bhava-game-nav\.js(\?.*)?$/,'bhava-readable.css');
l.setAttribute('data-bhava-readable','1');(document.head||document.documentElement).appendChild(l);}catch(e){}})();

// Readable laptop sizes (5 Dec 2026).
(function(){try{if(document.querySelector('link[data-bhava-laptop]'))return;
var me=(document.currentScript&&document.currentScript.src)||'';if(!me)return;
var l=document.createElement('link');l.rel='stylesheet';l.href=me.replace(/bhava-game-nav\.js(\?.*)?$/,'bhava-laptop.css');
l.setAttribute('data-bhava-laptop','1');(document.head||document.documentElement).appendChild(l);}catch(e){}})();
