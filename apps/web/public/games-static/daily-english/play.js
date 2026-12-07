(() => {
  'use strict';

  const DATA_URL = 'daily_english_immersion_multilingual_hi_te.json';
  const SAVE_KEY = 'medhaa-daily-english-play-v1';
  const ROUND_SIZE = 5;
  const HEARTS = 3;
  const XP_CORRECT = 10;
  const REVIEW_FLAGS = /\b(trap|error|mistake|wrong|incorrect|ungrammatical|never|say|does not exist|no plural)\b/i;
  const ICONS = ['🌱', '🌿', '🌸', '🌞', '🌊', '🏔️', '🦋', '🚀', '🎨', '📚', '🌍', '⭐', '🎯', '🧭', '🏅', '🪐'];

  const app = document.getElementById('play-app');
  let worlds = [];
  let save = loadSave();
  let round = null;

  // ---------- storage ----------
  function loadSave() {
    const empty = { xp: 0, stars: {}, badges: [], rounds: 0, perfect: 0 };
    try { return Object.assign(empty, JSON.parse(localStorage.getItem(SAVE_KEY)) || {}); } catch { return empty; }
  }
  function persist() {
    try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch { /* storage unavailable: play on */ }
  }

// Citation fields and book names are removed from everything the game shows.
// The explanation text around them is kept.
const BOOK_KEYS = new Set([
  'sources', 'source_references', 'book_reference', 'source_title', 'grammar_standard',
  'pedagogical_standard', 'global_academic_references', 'master_academic_references',
  'master_academic_bibliography', 'wren_and_martin', 'wren_martin_reference',
  'pedagogical_framework', 'vocabulary_standards', 'phonetics_and_orthography',
  'cambridge_vocabulary_in_use', 'dk_english_for_everyone',
]);
const hasBookName = (text) => /wren|martin/i.test(text);
function bookFreeText(text) {
  const cleaned = text
    .replace(/\s*\(\s*(?:see\s+|per\s+)?(?:Wren\s*(?:&|and)\s*Martin|W&M)[^)]*\)/gi, '')
    .replace(/\/?\s*Wren\s*(?:&|and)\s*Martin\b/gi, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/^\s*[:\-–]\s*/, '')
    .replace(/\s+([:,.;])/g, '$1')
    .trim();
  return cleaned.replace(/^[a-z]/, (letter) => letter.toUpperCase());
}
function bookFreeData(value) {
  if (Array.isArray(value)) return value.map(bookFreeData);
  if (value && typeof value === 'object') {
    const out = {};
    Object.entries(value).forEach(([key, item]) => {
      if (BOOK_KEYS.has(key) || /wren|martin|cambridge|dk_english/i.test(key)) return;
      out[key] = bookFreeData(item);
    });
    return out;
  }
  if (typeof value === 'string' && hasBookName(value)) return bookFreeText(value);
  return value;
}

  // ---------- content ----------
  const localised = (value) => (value && typeof value === 'object' ? String(value.en ?? '') : String(value ?? ''));
  const clean = (value) => String(value ?? '').replace(/\s*\|\s*$/, '').trim();

  function gapOf(example) {
    if (REVIEW_FLAGS.test(localised(example.pedagogical_note))) return null;
    const text = clean(localised(example.sentence));
    const matches = text.match(/\[[^\[\]]+\]/g) ?? [];
    if (matches.length !== 1) return null;
    const answer = matches[0].slice(1, -1).trim();
    if (!answer || answer.length > 60) return null;
    if (text.includes(':') || (text.match(/\(/g) ?? []).length !== (text.match(/\)/g) ?? []).length) return null;
    const context = text.replace(matches[0], ' ').trim().split(/\s+/).filter(Boolean);
    return context.length >= 3 ? { answer, sentence: text, note: localised(example.pedagogical_note) } : null;
  }

  function buildWorlds(data) {
    const built = [];
    (data.modules ?? []).forEach((mod, moduleIndex) => {
      const gaps = (mod.examples ?? []).map(gapOf).filter(Boolean);
      if (gaps.length < 4) return;
      const items = [];
      gaps.forEach((gap, i) => {
        const seen = new Set([gap.answer.toLowerCase()]);
        const distractors = [];
        for (let step = 1; step < gaps.length && distractors.length < 3; step += 1) {
          const candidate = gaps[(i + step) % gaps.length].answer;
          const lower = candidate.toLowerCase();
          const answerLower = gap.answer.toLowerCase();
          if (seen.has(lower) || gap.sentence.toLowerCase().includes(lower) || lower.includes(answerLower) || answerLower.includes(lower)) continue;
          seen.add(lower);
          distractors.push(candidate);
        }
        if (distractors.length < 3) return;
        const choices = [gap.answer, ...distractors];
        const shift = i % choices.length;
        items.push({
          question: gap.sentence.replace(/\[[^\[\]]+\]/, '_____'),
          options: choices.map((_, p) => choices[(p - shift + choices.length) % choices.length]),
          answer: gap.answer,
          note: gap.note,
        });
      });
      if (items.length < 3) return;
      const levels = [];
      for (let k = 0; k < items.length; k += ROUND_SIZE) levels.push(items.slice(k, k + ROUND_SIZE));
      if (levels.length > 1 && levels[levels.length - 1].length < 3) levels[levels.length - 2].push(...levels.pop());
      const worldId = `w${moduleIndex}`;
      built.push({
        id: worldId,
        title: localised(mod.topic_name) || `World ${built.length + 1}`,
        icon: ICONS[built.length % ICONS.length],
        levels: levels.map((items, li) => ({ id: `${worldId}-${li}`, number: li + 1, items })),
      });
    });
    return built;
  }

  // ---------- progress helpers ----------
  const starsOf = (levelId) => save.stars[levelId] ?? 0;
  const allLevels = () => worlds.flatMap((w) => w.levels.map((l) => ({ ...l, world: w })));
  const totalStars = () => Object.values(save.stars).reduce((sum, v) => sum + v, 0);
  function isUnlocked(world, index) {
    return index === 0 || starsOf(world.levels[index - 1].id) >= 1;
  }
  function worldDone(world) {
    return world.levels.filter((l) => starsOf(l.id) > 0).length;
  }

  const BADGES = [
    { id: 'first', icon: '🎉', name: 'First Win', ok: () => save.rounds >= 1 },
    { id: 'perfect', icon: '💎', name: 'Perfect Round', ok: () => save.perfect >= 1 },
    { id: 'xp100', icon: '⚡', name: '100 XP', ok: () => save.xp >= 100 },
    { id: 'xp500', icon: '🔥', name: '500 XP', ok: () => save.xp >= 500 },
    { id: 'stars30', icon: '🌟', name: '30 Stars', ok: () => totalStars() >= 30 },
    { id: 'world', icon: '🏆', name: 'World Cleared', ok: () => worlds.some((w) => w.levels.every((l) => starsOf(l.id) > 0)) },
  ];

  function checkBadges() {
    const won = BADGES.filter((b) => !save.badges.includes(b.id) && b.ok());
    won.forEach((b) => save.badges.push(b.id));
    return won;
  }

  // ---------- small helpers ----------
  const esc = (value) => String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function toast(message) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = message;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2600);
  }
  function confettiBurst() {
    const colours = ['#6d4fd6', '#e0479a', '#ffb830', '#22a06b', '#4fc3f7'];
    for (let i = 0; i < 26; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti';
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.background = colours[i % colours.length];
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      document.body.appendChild(piece);
      setTimeout(() => piece.remove(), 2200);
    }
  }

  // ---------- screens ----------
  function header(backLabel, backAction) {
    return `
      <div class="topbar">
        ${backAction ? `<button class="back" data-action="${backAction}">← ${esc(backLabel)}</button>` : '<span></span>'}
        <div class="stats">
          <span class="chip xp">⚡ ${save.xp} XP</span>
          <span class="chip star">⭐ ${totalStars()} stars</span>
        </div>
      </div>`;
  }

  function renderHome() {
    const badgeMarkup = BADGES.map((b) => {
      const earned = save.badges.includes(b.id);
      return `<div class="badge ${earned ? '' : 'locked'}"><b>${b.icon}</b>${esc(b.name)}</div>`;
    }).join('');
    const worldMarkup = worlds.map((w, i) => {
      const done = worldDone(w);
      const pct = Math.round((done / w.levels.length) * 100);
      return `
        <button class="world" style="animation-delay:${Math.min(i, 12) * 40}ms" data-world="${w.id}">
          <span class="icon">${w.icon}</span>
          <h3>${esc(w.title)}</h3>
          <div class="meta">${done} of ${w.levels.length} levels</div>
          <div class="bar"><span data-fill="${pct}"></span></div>
        </button>`;
    }).join('');
    app.innerHTML = `
      ${header('', null)}
      <section class="hero">
        <div class="mascot" aria-hidden="true">🦉</div>
        <p class="kicker">Play · Earn · Level up</p>
        <h1>Daily English Quest</h1>
        <p>Fill the gap, earn stars and unlock the next level. Pick a world to start.</p>
      </section>
      <h2 class="section-title">Worlds</h2>
      <div class="grid">${worldMarkup}</div>
      <h2 class="section-title">Badges</h2>
      <div class="badges">${badgeMarkup}</div>
      <p class="section-title" style="font-weight:400;color:var(--muted)">Want the full lessons? <a href="grammar-pro.html">Open Daily English</a></p>`;
    animateFills();
  }

  function renderWorld(world) {
    const levels = world.levels.map((level, index) => {
      const unlocked = isUnlocked(world, index);
      const stars = starsOf(level.id);
      const isNext = unlocked && stars === 0;
      const starText = [0, 1, 2].map((s) => (s < stars ? '★' : '☆')).join('');
      return `
        <button class="level ${stars ? 'done' : ''} ${isNext ? 'next' : ''}" style="animation-delay:${index * 60}ms"
          data-level="${level.id}" ${unlocked ? '' : 'disabled'} aria-label="Level ${level.number}, ${stars} stars">
          ${unlocked ? level.number : '🔒'}
          <span class="s">${unlocked ? starText : ''}</span>
        </button>`;
    }).join('');
    app.innerHTML = `
      ${header('Worlds', 'home')}
      <section class="hero" style="padding-bottom:6px">
        <div class="mascot" aria-hidden="true">${world.icon}</div>
        <h1 style="font-size:clamp(1.4rem,4vw,2rem)">${esc(world.title)}</h1>
        <p>${worldDone(world)} of ${world.levels.length} levels cleared</p>
      </section>
      <div class="path">${levels}</div>`;
  }

  function renderRound() {
    const { level, index, hearts, picked, failed } = round;
    const item = level.items[index];
    const dots = level.items.map((_, i) => {
      const cls = i < index ? (round.results[i] ? 'ok' : 'bad') : i === index ? 'now' : '';
      return `<span class="dot ${cls}"></span>`;
    }).join('');
    const heartMarkup = [0, 1, 2].slice(0, HEARTS).map((h) => `<span class="heart ${h < hearts ? '' : 'lost'}">❤️</span>`).join('');
    const sentence = esc(item.question).replace('_____', '<span class="blank">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</span>');
    const options = item.options.map((option) => {
      let cls = '';
      if (picked !== null) {
        if (option === item.answer) cls = picked === item.answer ? 'glow' : 'reveal';
        if (option === picked && picked !== item.answer) cls = 'shake';
      }
      return `<button class="option ${cls}" data-option="${esc(option)}" ${picked !== null ? 'disabled' : ''}>${esc(option)}</button>`;
    }).join('');
    let feedback = '';
    if (picked !== null) {
      const ok = picked === item.answer;
      feedback = `
        <div class="feedback">
          ${ok ? '<span class="float-xp">+' + XP_CORRECT + ' XP</span>' : ''}
          <div class="verdict ${ok ? 'ok' : 'bad'}">${ok ? 'Brilliant!' : 'Not quite, the answer is ' + esc(item.answer)}</div>
          ${item.note ? `<p class="tip">${esc(item.note)}</p>` : ''}
          <button class="next-btn" data-action="next">${index + 1 < level.items.length && !failed ? 'Next' : 'See result'}</button>
        </div>`;
    } else {
      feedback = '<div class="feedback"></div>';
    }
    app.innerHTML = `
      ${header('Leave', 'world')}
      <div class="round">
        <div class="progress-dots">${dots}</div>
        <div class="hearts" aria-label="${hearts} hearts left">${heartMarkup}</div>
        <div class="question-card"><p class="sentence">${sentence}</p></div>
        <div class="options">${options}</div>
        ${feedback}
      </div>`;
  }

  function renderResult() {
    const { level, correct, xpGain, failed } = round;
    const total = level.items.length;
    const stars = failed ? 0 : correct === total ? 3 : correct >= Math.ceil(total * 0.6) ? 2 : correct >= 1 ? 1 : 0;
    const starMarkup = [0, 1, 2].map((s) => `<span class="${s < stars ? '' : 'off'}" style="animation-delay:${0.2 + s * 0.25}s">★</span>`).join('');
    const heading = failed ? 'Out of hearts' : stars === 3 ? 'Perfect!' : stars === 2 ? 'Great job!' : stars === 1 ? 'Level cleared' : 'Try again';
    const worldLevels = round.world.levels;
    const nextLevel = worldLevels[level.number] ?? null;
    const nextOpen = Boolean(nextLevel) && stars > 0;
    app.innerHTML = `
      ${header('Worlds', 'home')}
      <div class="result">
        <div class="stars">${starMarkup}</div>
        <h2>${heading}</h2>
        <p>${correct} of ${total} correct</p>
        <p class="xp-gain">+${xpGain + stars * 5} XP</p>
        <div class="actions">
          ${nextOpen ? '<button class="btn primary" data-action="nextLevel">Next level</button>' : ''}
          <button class="btn ghost" data-action="retry">Try again</button>
          <button class="btn ghost" data-action="world">Back to map</button>
        </div>
      </div>`;
    if (stars === 3) confettiBurst();
    round.stars = stars;
  }

  function animateFills() {
    requestAnimationFrame(() => {
      app.querySelectorAll('[data-fill]').forEach((el) => { el.style.width = `${el.dataset.fill}%`; });
    });
  }

  // ---------- actions ----------
  function startLevel(levelId) {
    const found = allLevels().find((l) => l.id === levelId);
    if (!found) return;
    const world = worlds.find((w) => w.id === found.world.id);
    round = { level: found, world, index: 0, correct: 0, hearts: HEARTS, picked: null, failed: false, xpGain: 0, results: [] };
    renderRound();
  }

  function choose(option) {
    if (round.picked !== null) return;
    const item = round.level.items[round.index];
    round.picked = option;
    const ok = option === item.answer;
    round.results[round.index] = ok;
    if (ok) {
      round.correct += 1;
      round.xpGain += XP_CORRECT;
    } else {
      round.hearts -= 1;
      if (round.hearts <= 0) round.failed = true;
    }
    renderRound();
  }

  function nextQuestion() {
    if (round.failed || round.index + 1 >= round.level.items.length) return finishRound();
    round.index += 1;
    round.picked = null;
    renderRound();
  }

  function finishRound() {
    const { level, correct, failed } = round;
    const stars = failed ? 0 : correct === level.items.length ? 3 : correct >= Math.ceil(level.items.length * 0.6) ? 2 : correct >= 1 ? 1 : 0;
    save.stars[level.id] = Math.max(starsOf(level.id), stars);
    save.xp += round.xpGain + stars * 5;
    save.rounds += 1;
    if (!failed && correct === level.items.length) save.perfect += 1;
    persist();
    const won = checkBadges();
    persist();
    renderResult();
    won.forEach((badge, i) => setTimeout(() => toast(`${badge.icon} Badge unlocked: ${badge.name}`), 900 + i * 1200));
  }

  function openWorld(worldId) {
    const world = worlds.find((w) => w.id === worldId);
    if (world) renderWorld(world);
  }

  // ---------- events ----------
  app.addEventListener('click', (event) => {
    const el = event.target.closest('button');
    if (!el || el.disabled) return;
    if (el.dataset.world) return openWorld(el.dataset.world);
    if (el.dataset.level) return startLevel(el.dataset.level);
    if (el.dataset.option) return choose(el.dataset.option);
    switch (el.dataset.action) {
      case 'home': return renderHome();
      case 'world': return round ? openWorld(round.world.id) : renderHome();
      case 'next': return nextQuestion();
      case 'retry': return round && startLevel(round.level.id);
      case 'nextLevel': {
        const nextId = round.world.levels[round.level.number]?.id;
        return nextId && startLevel(nextId);
      }
      default: return undefined;
    }
  });

  // ---------- boot ----------
  async function boot() {
    app.innerHTML = '<p class="loading">Loading your quest…</p>';
    try {
      const response = await fetch(DATA_URL);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      worlds = buildWorlds(bookFreeData(await response.json()));
      if (!worlds.length) throw new Error('no worlds');
      renderHome();
    } catch (error) {
      app.innerHTML = `<p class="error">Could not load the quest (${esc(error.message)}). Please refresh.</p>`;
    }
  }

  boot();
})();
