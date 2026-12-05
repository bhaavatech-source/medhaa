// ─────────────────────────────────────────────────────────────────────────────
// bhava-fit.js — makes games usable on phones held sideways (5 Dec 2026)
// Loaded automatically by bhava-game-nav.js, so every game gets it.
//
// On a short landscape screen (phone held sideways) it:
//   1. Shrinks the page a little (never below 80 %) when that is enough to bring
//      the main Start / Play button, or the answer buttons, into view.
//   2. If the Start / Play button is still below the screen, shows a floating
//      "▶ Play" button that presses it.
// A game can opt out with <html data-bhava-fit="off"> (games with their own
// landscape layout, e.g. Device Engineer, Rocket, Drone, Build Cycles).
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  'use strict';
  if (window.__bhavaFit) return;
  window.__bhavaFit = true;

  var root = document.documentElement;
  var MIN_ZOOM = 0.8;
  var EXCLUDE = '#bhava-game-nav,#bhava-help,#bgnav-modal,#bhava-fit-go,.bhava-rotate-banner,#bhava-layout-controls,#bhava-layout-toggle';
  var CTA = /^[^A-Za-zऀ-ൿ]*(start|play|begin|let'?s (go|play|start|begin)|let'?s go|enter quest|start quest|new game|start training|start mission|start adventure|start exploring|start the|walk the path|begin assessment|play now|play!)/i;
  var BAD = /(how to|settings|sound|music|theme|help|report|glossary|achievement|progress|share|login|sign|test)/i;   // "Start Test" in builder games is not the first step

  function isShortLandscape() {
    return window.innerHeight <= 500 && window.innerWidth > window.innerHeight;
  }
  function optedOut() { return root.getAttribute('data-bhava-fit') === 'off'; }

  function visible(el) {
    if (!el || el.closest(EXCLUDE)) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 24 || r.height < 18) return false;
    var cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) < 0.1) return false;
    // Ignore things inside a closed / hidden parent
    for (var p = el; p && p !== document.body; p = p.parentElement) {
      var ps = getComputedStyle(p);
      if (ps.display === 'none' || ps.visibility === 'hidden' || parseFloat(ps.opacity) < 0.05) return false;
    }
    return true;
  }
  function label(el) { return ((el.innerText || el.textContent || '') + '').replace(/\s+/g, ' ').trim(); }

  function clickables() {
    return Array.prototype.filter.call(
      document.querySelectorAll('button, a[href], [role="button"], input[type="button"], input[type="submit"]'),
      function (el) { return !el.disabled && visible(el); }
    );
  }

  // The main Start / Play button of the current screen, if there is one.
  function findCTA(list) {
    var best = null, bestArea = 0;
    list.forEach(function (el) {
      var t = label(el).slice(0, 40);
      if (!t || BAD.test(t) || !CTA.test(t)) return;
      var r = el.getBoundingClientRect(), area = r.width * r.height;
      if (area > bestArea) { best = el; bestArea = area; }
    });
    return best;
  }

  // ── floating Play button ──
  var go = null, goTarget = null;
  function showGo(target) {
    goTarget = target;
    if (!go) {
      go = document.createElement('button');
      go.id = 'bhava-fit-go';
      go.type = 'button';
      go.addEventListener('click', function () {
        if (goTarget && document.contains(goTarget)) {
          goTarget.scrollIntoView({ block: 'center' });
          goTarget.click();
        }
        hideGo();
      });
      var s = document.createElement('style');
      s.textContent = '#bhava-fit-go{position:fixed;left:50%;bottom:calc(10px + env(safe-area-inset-bottom));transform:translateX(-50%);' +
        'z-index:2147482000;min-height:46px;padding:10px 26px;border:0;border-radius:999px;font:800 16px/1.1 system-ui,sans-serif;' +
        'color:#06201a;background:linear-gradient(135deg,#6ee7b7,#34d399);box-shadow:0 8px 24px rgba(0,0,0,.35);cursor:pointer;' +
        'animation:bhavaFitPulse 1.6s ease-in-out infinite;}' +
        '@keyframes bhavaFitPulse{50%{box-shadow:0 0 0 8px rgba(52,211,153,.25),0 8px 24px rgba(0,0,0,.35);}}';
      document.head.appendChild(s);
    }
    var t = label(target).replace(/^[^A-Za-zऀ-ൿ]+/, '').slice(0, 22) || 'Play';
    go.textContent = '▶ ' + t;
    if (!go.parentNode) document.body.appendChild(go);
  }
  function hideGo() { if (go && go.parentNode) go.parentNode.removeChild(go); goTarget = null; }

  // Set on <body> itself: some games replace the class list of <html> while they run.
  var current = 1;
  function setZoom(z) {
    current = z;
    if (!document.body) return;
    if (z >= 0.995) document.body.style.removeProperty('zoom');
    else document.body.style.setProperty('zoom', z.toFixed(3));
  }

  var busy = false;
  function update() {
    if (busy) return;
    busy = true;
    try {
      if (optedOut() || !isShortLandscape()) { setZoom(1); hideGo(); return; }
      // Measure at full size, at the top of the page.
      var prevZoom = current;
      var keepScroll = window.scrollY;
      setZoom(1);
      var sy = window.scrollY;
      var vh = window.innerHeight - 8;
      var list = clickables();
      var cta = findCTA(list);
      var need = 0, ctaTop = 0;
      if (cta) {
        need = cta.getBoundingClientRect().bottom + sy;
        ctaTop = cta.getBoundingClientRect().top + sy;
      } else {
        // In-game: question + answers that nearly fit. Shrink so the answers show too.
        // Long pages (stories, lists, lessons) are left alone: they are meant to scroll.
        var pageH = document.documentElement.scrollHeight;
        if (pageH > vh && pageH <= vh * 1.6) {
          list.forEach(function (el) {
            var b = el.getBoundingClientRect().bottom + sy;
            if (b > need) need = b;
          });
        }
      }
      var z = 1;
      if (need > vh) z = Math.max(MIN_ZOOM, vh / need);
      if (Math.abs(z - prevZoom) < 0.03) z = prevZoom;   // no small back-and-forth
      setZoom(z);
      if (window.scrollY !== keepScroll) window.scrollTo(0, keepScroll);
      // Only when the button is really out of sight (a half-visible button can still be tapped)
      if (cta && ctaTop * z > vh - 34 && keepScroll < 40) showGo(cta); else hideGo();
    } catch (e) { /* never break a game */ }
    finally { busy = false; }
  }

  var timer = 0;
  // Runs at most every 400 ms, even while a game keeps changing the page (timers, animations).
  function schedule(delay) {
    if (timer) return;
    timer = setTimeout(function () { timer = 0; update(); }, delay == null ? 400 : delay);
  }

  function start() {
    schedule(600);
    window.addEventListener('resize', function () { schedule(250); });
    window.addEventListener('orientationchange', function () { schedule(400); });
    window.addEventListener('scroll', function () { if (go && window.scrollY > 60) hideGo(); }, { passive: true });
    // Screens change inside a game (start → question → result)
    try {
      new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var t = muts[i].target;
          var added = muts[i].addedNodes, removed = muts[i].removedNodes;
          var ours = (added.length === 1 && added[0].id === 'bhava-fit-go') || (removed.length === 1 && removed[0].id === 'bhava-fit-go');
          if (ours || (t && t.nodeType === 1 && (t.id === 'bhava-fit-go' || t === document.body && muts[i].attributeName === 'style' || (t.closest && t.closest(EXCLUDE))))) continue;
          schedule(); return;
        }
      }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'hidden'] });
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
