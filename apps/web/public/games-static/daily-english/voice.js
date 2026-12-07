// Shared English read-aloud for Daily English pages.
// Every text box gets a small 🔊 button, plus compact speed and volume buttons.
// Speech is cleaned for listening (no "dot" or "parenthesis"), read one sentence at a time,
// and the sentence and word being spoken are highlighted in the box.
(() => {
  'use strict';

  const KEY = 'medhaa-daily-english-voice-v1';
  const DEFAULTS = { rate: 0.9, volume: 1 };
  const SPEEDS = [0.7, 0.9, 1.1, 1.3];
  const VOLUMES = [0.5, 0.75, 1];
  const supported = typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  const canHighlight = typeof window.Highlight !== 'undefined' && typeof window.CSS !== 'undefined' && !!CSS.highlights;

  // Text boxes that get a read-aloud control. Nested boxes use the outer box.
  const BOX_SELECTOR = [
    '.hero', '.understand-detail-header', '.understand-field', '.understand-entry',
    '.understand-pronunciation-example', '.understand-practice', '.activity-card',
    '.question-card', '.feedback-card', '.coach-card',
  ].join(',');

  // Written forms that should be spoken as words. The first matching rule wins.
  const OVERRIDES = [
    [/\be\.g\.?/gi, 'for example'],
    [/\bi\.e\.?/gi, 'that is'],
    [/\betc\.?/gi, 'et cetera.'],
    [/\bvs\.?(?=\s)/gi, 'versus'],
    [/\(\s*[^\p{L}\p{N}()]{1,4}\s*\)/gu, ''],                       // (.) (?) (!) and similar
    [/_{2,}/g, 'blank'],
    [/&/g, ' and '],
    [/→|⇒|->/g, ', then, '],
    [/…|\.{3,}/g, '.'],
    [/[ऀ-෿]+/g, ''],                                       // Indic scripts an English voice cannot read
    [/[\p{Extended_Pictographic}✀-➿•·■-◿]/gu, ''], // emoji, decorations, bullets
    [/\s*[—–]\s*/g, ', '],
    [/\s*\/\s*/g, ' or '],
  ];
  const WORD = /[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/uy;

  function clamp(value, min, max) {
    if (Number.isNaN(value)) return DEFAULTS.rate;
    return Math.min(max, Math.max(min, value));
  }
  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(KEY)) || {};
      return {
        rate: clamp(Number(saved.rate ?? DEFAULTS.rate), 0.5, 1.5),
        volume: clamp(Number(saved.volume ?? DEFAULTS.volume), 0, 1),
      };
    } catch {
      return { ...DEFAULTS };
    }
  }
  function save(next) {
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* storage unavailable */ }
  }

  let settings = load();
  let cachedVoice = null;

  // Prefer a natural English voice; fall back to any English voice.
  function englishVoice() {
    if (cachedVoice) return cachedVoice;
    const voices = window.speechSynthesis.getVoices();
    const english = voices.filter((voice) => /^en/i.test(voice.lang));
    cachedVoice = english.find((v) => /^en-(US|GB)/i.test(v.lang) && /natural|google|samantha|daniel|zira/i.test(v.name))
      || english.find((v) => /^en-(US|GB|IN)/i.test(v.lang))
      || english[0] || null;
    return cachedVoice;
  }
  if (supported) {
    window.speechSynthesis.addEventListener?.('voiceschanged', () => { cachedVoice = null; });
  }

  // ---------- turning written text into speakable sentences ----------

  // Marks the characters covered by an override rule, so each rule's text is spoken once.
  function overrideMap(raw) {
    const taken = new Array(raw.length).fill(null);
    for (const [pattern, text] of OVERRIDES) {
      for (const match of raw.matchAll(pattern)) {
        const start = match.index;
        const end = start + match[0].length;
        if (end === start || taken.slice(start, end).some(Boolean)) continue;
        const item = { start, end, text };
        for (let i = start; i < end; i += 1) taken[i] = item;
      }
    }
    return taken;
  }

  function tokenize(raw) {
    const taken = overrideMap(raw);
    const tokens = [];
    let pos = 0;
    while (pos < raw.length) {
      const item = taken[pos];
      if (item) {
        tokens.push({ rawStart: item.start, rawEnd: item.end, text: item.text, word: item.text.length > 0 });
        pos = item.end;
        continue;
      }
      const ch = raw[pos];
      if (ch === '\n') {
        // A break between blocks (heading and paragraph, list items): end the sentence here.
        tokens.push({ rawStart: pos, rawEnd: pos, text: '.', stop: true });
        pos += 1;
        continue;
      }
      if (/\s/.test(ch)) {
        tokens.push({ rawStart: pos, rawEnd: pos + 1, text: ' ' });
        pos += 1;
        continue;
      }
      WORD.lastIndex = pos;
      const word = WORD.exec(raw);
      if (word) {
        tokens.push({ rawStart: pos, rawEnd: pos + word[0].length, text: word[0], word: true });
        pos += word[0].length;
        continue;
      }
      // Punctuation: keep the marks that shape the voice; drop quotes; turn other symbols into a pause.
      let text = ' ';
      if (/[.?!,;:]/.test(ch)) text = ch;
      else if (/['’"“”]/.test(ch)) text = '';
      tokens.push({ rawStart: pos, rawEnd: pos + 1, text, stop: /[.?!]/.test(ch) });
      pos += 1;
    }
    return tokens;
  }

  // Joins one sentence's tokens into clean speech and records where each spoken word sits in the raw text.
  function buildSentence(tokens) {
    let out = '';
    const words = [];
    for (const token of tokens) {
      if (token.text === ' ') {
        if (out && !out.endsWith(' ')) out += ' ';
        continue;
      }
      if (token.text === '') continue;
      if (token.word) {
        words.push({ cleanStart: out.length, rawStart: token.rawStart, rawEnd: token.rawEnd });
        out += token.text;
        continue;
      }
      if (out.endsWith(' ')) out = out.slice(0, -1);
      out += token.text;
    }
    out = out.replace(/\s+/g, ' ').trim();
    const first = tokens.find((t) => t.word);
    const last = [...tokens].reverse().find((t) => t.word);
    return {
      text: out,
      words,
      rawStart: first ? first.rawStart : 0,
      rawEnd: last ? last.rawEnd : 0,
    };
  }

  function toSentences(raw) {
    const sentences = [];
    let current = [];
    for (const token of tokenize(raw)) {
      current.push(token);
      if (token.stop) {
        sentences.push(current);
        current = [];
      }
    }
    if (current.length) sentences.push(current);
    return sentences.map(buildSentence).filter((sentence) => sentence.words.length > 0);
  }

  // ---------- reading boxes on the page ----------

  // The box's text, from its text nodes, skipping the controls. Each node's start offset is kept for highlighting.
  // The nearest ancestor that starts a new line (not an inline element such as <strong>).
  function blockOf(element) {
    let el = element;
    while (el && el !== box0 && getComputedStyle(el).display === 'inline') el = el.parentElement;
    return el;
  }
  let box0 = null;

  function domText(box) {
    box0 = box;
    const nodes = [];
    const starts = [];
    const parts = [];
    let total = 0;
    let previousBlock = null;
    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, {
      acceptNode: (node) => (node.parentElement?.closest('.vz') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    let node = walker.nextNode();
    while (node) {
      const block = blockOf(node.parentElement);
      if (previousBlock && block !== previousBlock) {
        parts.push('\n');
        total += 1;
      }
      previousBlock = block;
      nodes.push(node);
      starts.push(total);
      parts.push(node.data);
      total += node.data.length;
      node = walker.nextNode();
    }
    return { nodes, starts, text: parts.join('') };
  }

  function rangeFor(map, start, end) {
    const locate = (pos) => {
      for (let i = 0; i < map.nodes.length; i += 1) {
        const length = map.nodes[i].data.length;
        if (pos >= map.starts[i] && pos < map.starts[i] + length) return [map.nodes[i], pos - map.starts[i]];
      }
      return null;
    };
    const from = locate(start);
    const to = locate(end - 1);
    if (!from || !to) return null;
    const range = document.createRange();
    range.setStart(from[0], from[1]);
    range.setEnd(to[0], to[1] + 1);
    return range;
  }

  function paint(name, range) {
    if (!canHighlight) return;
    let highlight = CSS.highlights.get(name);
    if (!highlight) {
      highlight = new Highlight();
      CSS.highlights.set(name, highlight);
    }
    highlight.clear();
    if (range) highlight.add(range);
  }

  function clearPaint() {
    if (!canHighlight) return;
    CSS.highlights.delete('vz-sentence');
    CSS.highlights.delete('vz-word');
  }

  let active = null;
  let generation = 0;

  function setPlaying(box, on) {
    const button = box?.querySelector(':scope > .vz [data-vz-play]');
    if (!button) return;
    button.classList.toggle('vz-on', on);
    button.textContent = on ? '⏹' : '🔊';
    button.setAttribute('aria-label', on ? 'Stop reading' : 'Read this aloud');
  }

  function stop() {
    generation += 1;
    if (supported) window.speechSynthesis.cancel();
    if (active) {
      clearInterval(active.timer);
      setPlaying(active.box, false);
    }
    active = null;
    clearPaint();
  }

  function scrollIntoViewIfNeeded(range) {
    const rect = range.getBoundingClientRect();
    if (rect.top < 0 || rect.bottom > window.innerHeight) {
      range.startContainer.parentElement?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    }
  }

  function speakSentence(index, gen) {
    if (!active || active.gen !== gen) return;
    if (index >= active.sentences.length) {
      stop();
      return;
    }
    const sentence = active.sentences[index];
    const utterance = new SpeechSynthesisUtterance(sentence.text);
    const voice = englishVoice();
    utterance.lang = voice ? voice.lang : 'en-US';
    if (voice) utterance.voice = voice;
    utterance.rate = active.rate;
    utterance.volume = active.volume;
    utterance.pitch = 1;

    let timer = null;
    const stepWords = () => {
      // Fallback for voices that do not report word positions: move through the words at a steady pace.
      let k = 0;
      const msPerWord = 380 / active.rate;
      timer = setInterval(() => {
        if (!active || active.gen !== gen) return clearInterval(timer);
        if (k >= sentence.words.length) return clearInterval(timer);
        if (active.map) paint('vz-word', rangeFor(active.map, sentence.words[k].rawStart, sentence.words[k].rawEnd));
        k += 1;
      }, msPerWord);
    };

    utterance.onstart = () => {
      if (!active || active.gen !== gen) return;
      if (active.map) {
        paint('vz-sentence', rangeFor(active.map, sentence.rawStart, sentence.rawEnd));
        const range = rangeFor(active.map, sentence.rawStart, sentence.rawEnd);
        if (range) scrollIntoViewIfNeeded(range);
      }
      stepWords();
      active.timer = timer;
    };
    utterance.onboundary = (event) => {
      if (!active || active.gen !== gen) return;
      if (event.name && event.name !== 'word') return;
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
      let k = 0;
      sentence.words.forEach((word, i) => { if (word.cleanStart <= event.charIndex) k = i; });
      if (active.map) paint('vz-word', rangeFor(active.map, sentence.words[k].rawStart, sentence.words[k].rawEnd));
    };
    utterance.onend = () => {
      if (!active || active.gen !== gen) return;
      clearInterval(timer);
      speakSentence(index + 1, gen);
    };
    utterance.onerror = (event) => {
      if (!active || active.gen !== gen) return;
      clearInterval(timer);
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      speakSentence(index + 1, gen);
    };
    window.speechSynthesis.speak(utterance);
  }

  // Starts reading a list of sentences. With a box, the spoken words are also highlighted in it.
  function play(sentences, box, map, eff = settings) {
    stop();
    if (!supported || !sentences.length) return false;
    generation += 1;
    active = { sentences, box, map, gen: generation, timer: null, rate: eff.rate, volume: eff.volume };
    setPlaying(box, true);
    speakSentence(0, generation);
    return true;
  }

  function speakBox(box) {
    if (active && active.box === box) {
      stop();
      return;
    }
    const map = domText(box);
    play(toSentences(map.text), box, map, effective(keyOf(box)));
  }

  function speak(text) {
    return play(toSentences(String(text)), null, null);
  }

  // ---------- controls ----------

  // Each text box keeps its own speed and volume, saved by the box's text.
  // A new box starts from the default settings.
  const BOX_KEY = 'medhaa-daily-english-box-voice-v1';
  function loadBoxSettings() {
    try { return JSON.parse(localStorage.getItem(BOX_KEY)) || {}; } catch { return {}; }
  }
  let boxSettings = loadBoxSettings();
  function saveBoxSettings() {
    try { localStorage.setItem(BOX_KEY, JSON.stringify(boxSettings)); } catch { /* storage unavailable */ }
  }
  function hashText(text) {
    let hash = 5381;
    for (let i = 0; i < text.length; i += 1) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
    return String(hash >>> 0);
  }
  function keyOf(box) {
    return hashText(domText(box).text.replace(/\s+/g, ' ').trim().slice(0, 400));
  }
  function effective(key) {
    const own = boxSettings[key] || {};
    return {
      rate: clamp(Number(own.rate ?? settings.rate), 0.5, 1.5),
      volume: clamp(Number(own.volume ?? settings.volume), 0, 1),
    };
  }
  function speedLabel(eff) { return `${eff.rate.toFixed(1)}×`; }
  function volumeLabel(eff) { return `${Math.round(eff.volume * 100)}%`; }

  function nextIn(list, current) {
    const index = list.findIndex((value) => value > current + 0.001);
    return index === -1 ? list[0] : list[index];
  }


  function controlHTML(key) {
    const eff = effective(key);
    return `<div class="vz" role="group" aria-label="Read aloud">`
      + `<button type="button" class="vz-play" data-vz-play aria-label="Read this aloud" title="Read aloud">🔊</button>`
      + `<button type="button" class="vz-chip" data-vz-speed title="Change speed">${speedLabel(eff)}</button>`
      + `<button type="button" class="vz-chip" data-vz-volume title="Change volume">${volumeLabel(eff)}</button>`
      + `</div>`;
  }

  function decorate(root = document) {
    if (!supported) return;
    root.querySelectorAll(BOX_SELECTOR).forEach((box) => {
      if (box.querySelector(':scope > .vz')) return;
      if (box.parentElement && box.parentElement.closest(BOX_SELECTOR)) return;
      if (!box.textContent.trim()) return;
      box.insertAdjacentHTML('afterbegin', controlHTML(keyOf(box)));
    });
  }

  const style = document.createElement('style');
  style.textContent = `
    .vz { display: flex; gap: 6px; justify-content: flex-end; align-items: center; flex-wrap: wrap; margin: 0 0 6px; }
    .vz button { font: inherit; font-size: .75rem; line-height: 1.4; border: 1px solid #c9bff0; background: #fff; color: #4a3fa0; border-radius: 999px; padding: 2px 9px; cursor: pointer; }
    .vz button:hover { background: #f1edff; }
    .vz .vz-play { background: #4f46c8; border-color: #4f46c8; color: #fff; font-size: .85rem; padding: 2px 10px; }
    .vz .vz-play:hover { background: #3f38b0; }
    .vz .vz-play.vz-on { background: #c2410c; border-color: #c2410c; }
    .vz button:focus-visible { outline: 2px solid #4f46c8; outline-offset: 2px; }
    ::highlight(vz-sentence) { background-color: rgba(79, 70, 200, .12); }
    ::highlight(vz-word) { background-color: #ffd66b; color: #172554; text-decoration: underline; text-decoration-color: #4f46c8; }
  `;
  document.head.append(style);

  // One document-level listener serves every page, so nothing needs re-binding after renders.
  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('button');
    if (!button) return;
    if (button.hasAttribute('data-vz-play')) {
      const box = button.closest('.vz')?.parentElement;
      if (box) speakBox(box);
      return;
    }
    if (button.hasAttribute('data-vz-speed') || button.hasAttribute('data-vz-volume')) {
      const box = button.closest('.vz')?.parentElement;
      if (!box) return;
      const key = keyOf(box);
      const eff = effective(key);
      if (button.hasAttribute('data-vz-speed')) {
        boxSettings[key] = { ...boxSettings[key], rate: nextIn(SPEEDS, eff.rate) };
        button.textContent = speedLabel(effective(key));
      } else {
        boxSettings[key] = { ...boxSettings[key], volume: nextIn(VOLUMES, eff.volume) };
        button.textContent = volumeLabel(effective(key));
      }
      saveBoxSettings();
    }
  });

  // Add controls to boxes as pages render them.
  let scheduled = false;
  const observer = new MutationObserver(() => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { scheduled = false; decorate(); });
  });
  function start() {
    observer.observe(document.body, { childList: true, subtree: true });
    decorate();
  }
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });

  window.DailyVoice = {
    speak,
    stop,
    get settings() { return { ...settings }; },
    supported,
  };
})();
