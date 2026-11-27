(() => {
  const app = document.getElementById('daily-english-app');
  const PROGRESS_KEY = 'medhaa-daily-english-progress-v1';

  const banks = [
    { id: 'phase1', file: 'daily_english_phase1_foundations.json', title: 'Sentence Garden', description: 'Make clear sentences and learn how words fit together.', coverage: 'Sentence types · Parts of speech · Nouns · Articles · Subject and predicate', count: 100, icon: '🌱', tint: '#e8f7e9' },
    { id: 'phase2', file: 'daily_english_phase2_building_blocks.json', title: 'Word Builders', description: 'Build with naming, doing and describing words.', coverage: 'Pronouns · Adjectives · Verbs · Prepositions', count: 100, icon: '🧩', tint: '#eee8ff' },
    { id: 'phase3', file: 'daily_english_phase3_verb_mechanics.json', title: 'Action Words', description: 'Pick action words that fit the moment.', coverage: 'Tenses · Modals · Active and passive voice · Verb agreement', count: 100, icon: '⚙️', tint: '#e4f3ff' },
    { id: 'phase4', file: 'daily_english_phase4_sentence_architecture.json', title: 'Sentence Puzzles', description: 'Put word groups together to make clear sentences.', coverage: 'Phrases and clauses · Direct and reported speech · Conditionals · Conjunctions', count: 100, icon: '🏗️', tint: '#fff1dc' },
    { id: 'phase5', file: 'daily_english_phase5_master_rules.json', title: 'English Quest', description: 'Use what you know to fix tricky sentences.', coverage: 'Nouns · Prepositions · Question tags · Punctuation · Idioms', count: 100, icon: '🏆', tint: '#ffe8ef' },
    { id: 'punctuation', file: 'daily_english_expansion_punctuation.json', title: 'Sentence Marks', description: 'Add full stops, commas and question marks.', coverage: 'Semicolons · Colons · Dialogue · Hyphens · Apostrophes', count: 50, icon: '✒️', tint: '#e7f7f5' },
    { id: 'vocabulary', file: 'daily_english_expansion_vocabulary.json', title: 'Word Treasure Hunt', description: 'Find the word that makes each sentence shine.', coverage: 'Phrasal verbs · Confused words · Idioms · Word roots', count: 100, icon: '💎', tint: '#f1eaff' },
    { id: 'proofreader', file: 'daily_english_expansion_proofreader.json', title: 'Story Bug Hunt', description: 'Find three mistakes and make the story right.', coverage: 'Articles · Pronouns · Verb agreement · Prepositions · Punctuation', count: 25, icon: '🕵️', tint: '#fff4cf' },
  ];

  const state = {
    bank: null,
    data: null,
    items: [],
    fullItems: [],
    selectedTopic: '',
    cursor: 0,
    dailyMode: false,
    mode: '',
    tiles: [],
    placedTileIds: [],
    phraseAnswer: null,
    proofAnswers: {},
    selectedProofId: null,
    answered: false,
    sessionScore: 0,
    statusMessage: '',
  };

  function readStorage(key, fallback) {
    try {
      return localStorage.getItem(key) ?? fallback;
    } catch (error) {
      console.warn(`Daily English could not read local storage key "${key}".`, error);
      return fallback;
    }
  }

  function writeStorage(key, value) {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.warn(`Daily English could not save local storage key "${key}".`, error);
      return false;
    }
  }

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    })[character]);
  }

  function loadProgress() {
    try {
      const progress = JSON.parse(readStorage(PROGRESS_KEY, '{}'));
      return progress && typeof progress === 'object' && !Array.isArray(progress) ? progress : {};
    } catch (error) {
      console.warn('Daily English progress data was invalid and has been ignored.', error);
      return {};
    }
  }

  function completedFor(bankId) {
    const saved = loadProgress()[bankId];
    return Array.isArray(saved) ? saved : [];
  }

  function itemKey(item) {
    return String(item.id ?? item.exercise_id ?? item.challenge_id ?? state.cursor);
  }

  function rememberCompletion() {
    const progress = loadProgress();
    const completed = completedFor(state.bank.id);
    const key = itemKey(state.items[state.cursor]);
    if (!completed.includes(key)) {
      progress[state.bank.id] = [...completed, key];
      writeStorage(PROGRESS_KEY, JSON.stringify(progress));
    }
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/`/g, '&#96;');
  }

  function renderHome() {
    state.statusMessage = '';
    const cardMarkup = banks.map((bank) => {
      const done = completedFor(bank.id).length;
      return `
        <button class="pack-card" type="button" data-pack="${bank.id}" style="--pack-tint:${bank.tint}">
          <span class="pack-icon" aria-hidden="true">${bank.icon}</span>
          <span class="pack-title">${escapeHtml(bank.title)}</span>
          <span class="pack-description">${escapeHtml(bank.description)}</span>
          <span class="pack-coverage"><strong>Topics:</strong> ${escapeHtml(bank.coverage)}</span>
          <span class="pack-meta"><span>${bank.count} games</span><span class="pack-progress">${done} finished</span></span>
        </button>`;
    }).join('');

    app.innerHTML = `
      <section class="hero">
        <div class="hero-sparkles" aria-hidden="true"><span class="sparkle">✦</span><span class="sparkle">✧</span><span class="sparkle">✦</span></div>
        <p class="hero-kicker">Let's play with words</p>
        <h1>Daily<br>English</h1>
        <p class="hero-copy">Tap words to build sentences and fix little mistakes in stories. Listen to a clue whenever you need help.</p>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-action="daily">✨ Play today's word game</button>
          <button class="button button-secondary" type="button" data-action="scroll-packs">See all games ↓</button>
        </div>
      </section>

      <section class="map-section" id="activity-map">
        <div class="section-heading">
          <div><p class="eyebrow">Choose what to play</p><h2>Pick a game</h2></div>
          <p>Tap a word to play. Tap Read aloud if you want to hear a question.</p>
        </div>
        <div class="pack-grid">${cardMarkup}</div>
      </section>
      ${state.statusMessage ? `<p role="status">${escapeHtml(state.statusMessage)}</p>` : ''}`;

    app.querySelectorAll('[data-pack]').forEach((button) => {
      button.addEventListener('click', () => startPack(button.dataset.pack));
    });
    app.querySelector('[data-action="daily"]').addEventListener('click', startDaily);
    app.querySelector('[data-action="scroll-packs"]').addEventListener('click', () => {
      document.getElementById('activity-map').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  async function fetchBank(bank) {
    const response = await fetch(`./daily-english/${bank.file}`);
    if (!response.ok) throw new Error(`Could not load ${bank.title}: HTTP ${response.status}`);
    const data = await response.json();
    const items = data.exercises ?? data.challenges;
    if (!Array.isArray(items) || items.length !== bank.count) {
      throw new Error(`${bank.title} should have ${bank.count} games, but its data file does not match.`);
    }
    return { data, items };
  }

  async function startPack(packId) {
    const bank = banks.find((candidate) => candidate.id === packId);
    if (!bank) {
      showError(new Error('This game could not be found.'));
      return;
    }

    app.querySelectorAll('[data-pack]').forEach((button) => { button.disabled = true; });
    try {
      const loaded = await fetchBank(bank);
      state.bank = bank;
      state.data = loaded.data;
      state.fullItems = loaded.items;
      state.dailyMode = false;
      state.sessionScore = 0;
      state.selectedTopic = '';
      renderTopicPicker();
    } catch (error) {
      console.error('Daily English could not open this game.', error);
      showError(error);
    }
  }

  function topicLabels(item) {
    if (item.topic) return [String(item.topic)];
    const moduleId = item.module_id ?? item.topic_id;
    if (moduleId) {
      const modules = [...(state.data?.modules ?? []), ...(state.data?.grammar_modules ?? [])];
      const module = modules.find((candidate) => String(candidate.module_id ?? candidate.id) === String(moduleId));
      const title = module?.module_name ?? module?.title ?? module?.name;
      if (title) return [String(title)];
    }
    if (Array.isArray(item.bugs)) {
      return [...new Set(item.bugs.map((bug) => bug.category).filter((category) => category && category !== 'placeholder'))];
    }
    if (item.theme) return [String(item.theme)];
    return [];
  }

  function topicGroups() {
    const groups = new Map();
    for (const item of state.fullItems) {
      const labels = state.bank.id === 'proofreader'
        ? [String(item.theme ?? 'Story practice')]
        : topicLabels(item);
      for (const label of labels.length ? labels : ['Mixed practice']) {
        if (!groups.has(label)) groups.set(label, []);
        groups.get(label).push(item);
      }
    }
    return [...groups.entries()]
      .map(([title, items]) => ({ title, items }))
      .sort((left, right) => left.title.localeCompare(right.title));
  }

  function renderTopicPicker() {
    const groups = topicGroups();
    const labeledGroups = groups.filter((group) => group.title !== 'Mixed practice');
    const moduleList = [...(state.data?.modules ?? []), ...(state.data?.grammar_modules ?? [])]
      .map((module) => module.module_name ?? module.title ?? module.name)
      .filter(Boolean);
    const topicList = labeledGroups.length
      ? labeledGroups.map((group) => group.title)
      : [...new Set(moduleList)];
    const topicMarkup = labeledGroups.map((group) => {
      const index = groups.indexOf(group);
      return `
        <button class="topic-card" type="button" data-topic-index="${index}">
          <span class="topic-card-title">${escapeHtml(group.title)}</span>
          <span class="topic-card-count">${group.items.length} activities</span>
        </button>`;
    }).join('');

    app.innerHTML = `
      <section class="topic-picker">
        <button class="back-button" type="button" data-action="home">← Back to games</button>
        <header class="topic-picker-header">
          <p class="eyebrow">Explore ${escapeHtml(state.bank.title)}</p>
          <h1>Choose a topic</h1>
          <p>${escapeHtml(state.bank.coverage)}</p>
        </header>
        ${labeledGroups.length ? `
          <h2 class="topic-section-title">Choose a topic</h2>
          <div class="topic-grid" aria-label="Choose a topic">${topicMarkup}</div>` : topicList.length ? `
          <section class="topic-index" aria-label="Topics in ${escapeAttr(state.bank.title)}">
            <h2>Topics in this game</h2>
            <div class="topic-tags">${topicList.map((topic) => `<span class="topic-tag">${escapeHtml(topic)}</span>`).join('')}</div>
          </section>
          <p class="topic-note">These questions are mixed together in the source file, so play the full set to practice each topic.</p>` : ''}
        <button class="button button-dark topic-all-button" type="button" data-action="all-topics">Play all ${state.fullItems.length} activities</button>
      </section>`;

    app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
    app.querySelector('[data-action="all-topics"]').addEventListener('click', () => startTopic(state.fullItems, 'All topics'));
    app.querySelectorAll('[data-topic-index]').forEach((button) => {
      button.addEventListener('click', () => {
        const group = groups[Number(button.dataset.topicIndex)];
        if (group) startTopic(group.items, group.title);
      });
    });
  }

  function startTopic(items, title) {
    state.items = items;
    state.cursor = 0;
    state.selectedTopic = title;
    state.dailyMode = false;
    state.sessionScore = 0;
    renderExercise(true);
  }

  function startDaily() {
    const day = Math.floor(Date.now() / 86400000);
    const bank = banks[day % banks.length];
    startDailyPack(bank, day);
  }

  async function startDailyPack(bank, day) {
    app.querySelector('[data-action="daily"]').disabled = true;
    try {
      const loaded = await fetchBank(bank);
      state.bank = bank;
      state.data = loaded.data;
      state.fullItems = loaded.items;
      state.cursor = day % loaded.items.length;
      state.items = [loaded.items[state.cursor]];
      state.cursor = 0;
      state.dailyMode = true;
      state.selectedTopic = '';
      state.sessionScore = 0;
      renderExercise(true);
    } catch (error) {
      console.error('Daily English could not open today’s game.', error);
      showError(error);
    }
  }

  function showError(error) {
    app.innerHTML = `
      <section class="error-card" role="alert">
        <p class="eyebrow">Adventure paused</p>
        <h1>We couldn't open this game.</h1>
        <p>${escapeHtml(error instanceof Error ? error.message : String(error))}</p>
        <p>Check that your game server is running, then try again.</p>
        <button class="button button-dark" type="button" data-action="home">Back to the games</button>
      </section>`;
    app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
  }

  function activityTitle(item) {
    if (item.story_with_bugs) return item.title;
    if (state.mode === 'sentence') return 'Build a sentence';
    if (item.type === 'error_correction') return 'Fix the mistake';
    if (item.type === 'fill_in_the_blank') return 'Fill the gap';
    return 'Find the right word';
  }

  function coachText(item) {
    const value = item.hint_tip ?? item.hint ?? '';
    if (Array.isArray(value)) return value.join(' ');
    if (typeof value === 'string') return value;
    return '';
  }

  function activityMode(item) {
    if (item.story_with_bugs && Array.isArray(item.bugs)) return 'proofreader';
    if (item.type === 'sentence_unscramble') return 'sentence';
    const answerWords = String(item.correct_answer ?? '').trim().split(/\s+/).filter(Boolean);
    if (item.type === 'multiple_choice' && answerWords.length >= 5 && String(item.correct_answer).length >= 30) return 'sentence';
    return 'phrase';
  }

  function activityLabel(item) {
    if (state.mode === 'proofreader') return 'Find the story mistakes';
    if (state.mode === 'sentence') return 'Put the words in order';
    if (item.type === 'error_correction') return 'Fix the mistake';
    if (item.type === 'fill_in_the_blank') return 'Fill the gap';
    return 'Find the right word';
  }

  function shuffle(items) {
    const shuffled = [...items];
    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
    }
    return shuffled;
  }

  function wordTokens(text) {
    return String(text ?? '').trim().split(/\s+/).filter(Boolean);
  }

  function dragAttribute() {
    return hasTouchPointer() ? '' : 'draggable="true"';
  }

  function hasTouchPointer() {
    return 'matchMedia' in window && window.matchMedia('(pointer: coarse)').matches;
  }

  function touchInstruction(touchText, computerText) {
    return hasTouchPointer() ? touchText : `${touchText} ${computerText}`;
  }

  function sentenceTiles(item) {
    const answer = String(item.correct_answer ?? '');
    const correctTokens = wordTokens(answer);
    const answerSet = new Set(correctTokens.map(normalizeToken));
    const extras = [];
    for (const option of item.options ?? []) {
      if (normalizeAnswer(option) === normalizeAnswer(answer)) continue;
      for (const token of wordTokens(option)) {
        const normalized = normalizeToken(token);
        if (normalized && !answerSet.has(normalized) && !extras.some((extra) => normalizeToken(extra) === normalized)) {
          extras.push(token);
        }
      }
      if (extras.length >= 3) break;
    }
    return shuffle([...correctTokens, ...extras.slice(0, 3)].map((text, index) => ({ id: `tile-${index}`, text })));
  }

  function phraseTiles(item) {
    const options = Array.isArray(item.options) ? item.options : [];
    const choices = options.length ? options : [item.correct_answer].filter(Boolean);
    return shuffle(choices.map((text, index) => ({ id: `tile-${index}`, text: String(text) })));
  }

  function normalizeToken(value) {
    return String(value ?? '').toLocaleLowerCase().replace(/^[("'“‘]+|[)"'”’,.!?;:]+$/g, '');
  }

  function normalizeAnswer(value) {
    return String(value ?? '')
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/[.!?]+$/, '')
      .toLocaleLowerCase();
  }

  function renderExercise(isNewActivity = false) {
    const item = state.items[state.cursor];
    if (!item) {
      renderPackComplete();
      return;
    }
    if (isNewActivity) {
      state.mode = activityMode(item);
      state.tiles = state.mode === 'proofreader'
        ? shuffle(item.bugs.map((bug, index) => ({ id: `tile-${index}`, text: bug.corrected_phrase })))
        : state.mode === 'sentence'
          ? sentenceTiles(item)
          : phraseTiles(item);
      state.placedTileIds = [];
      state.phraseAnswer = null;
      state.proofAnswers = {};
      state.selectedProofId = null;
      state.answered = false;
      state.statusMessage = '';
    }
    const activityName = activityTitle(item);
    const currentNumber = state.cursor + 1;
    const total = state.items.length;
    const completion = completedFor(state.bank.id).length;
    const progressPercent = Math.min(100, Math.round((currentNumber / total) * 100));
    const title = state.mode === 'proofreader' ? item.title : activityName;
    const itemTopics = topicLabels(item);
    const topicTitle = itemTopics.length
      ? itemTopics.join(' · ')
      : state.selectedTopic === 'All topics' ? 'Mixed topics' : state.selectedTopic || 'Mixed practice';
    const subtopic = item.subtopic ? ` · ${item.subtopic}` : '';
    const prompt = item.question ?? 'Read the story and find the three mistakes.';
    const instruction = state.mode === 'sentence'
      ? touchInstruction('Tap the words to build your sentence.', 'On a computer, you can drag them.')
      : state.mode === 'proofreader'
        ? touchInstruction('Tap a fix, then tap its gap in the story.', 'On a computer, you can drag each fix.')
        : item.type === 'error_correction'
          ? touchInstruction('Tap the part that looks wrong.', 'On a computer, you can drag it to the box.')
          : touchInstruction('Tap the word that fits.', 'On a computer, you can drag it to the box.');

    app.innerHTML = `
      <header class="game-header">
        <button class="back-button" type="button" data-action="home">← Back to the games</button>
        <div class="session-stats">
          <span class="stat-pill">✨ ${state.sessionScore} stars</span>
          <span class="stat-pill">${state.dailyMode ? 'Today’s game' : `${currentNumber} of ${total}`}</span>
          <button class="button button-quiet" type="button" data-action="speak">🔊 Read aloud</button>
        </div>
      </header>
      <div class="progress-track" role="progressbar" aria-label="Game progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${progressPercent}"><div class="progress-fill" style="width:${progressPercent}%"></div></div>
      <section class="activity-card">
        <header class="activity-banner">
          <div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(state.bank.title)} · ${state.dailyMode ? 'Today’s game' : `${completion} finished so far`}</p></div>
          <span class="mascot" role="img" aria-label="Lexi the language guide">🦊</span>
        </header>
        <div class="activity-body">
          <p class="topic-chip">${escapeHtml(`${topicTitle}${subtopic}`)}</p>
          <p class="question-label">${escapeHtml(activityLabel(item))}</p>
          <h2 class="question">${escapeHtml(prompt)}</h2>
          <p class="task-instruction">${escapeHtml(instruction)}</p>
          ${state.mode === 'proofreader' ? renderProofreader(item) : renderTileActivity(item)}
          ${coachText(item) ? `<details class="coach-card"><summary>Need a hint?</summary><p>${escapeHtml(coachText(item))}</p></details>` : ''}
          ${state.statusMessage ? `<p role="status" class="task-instruction">${escapeHtml(state.statusMessage)}</p>` : ''}
          <div id="feedback" aria-live="polite"></div>
          <footer class="activity-footer">
            <button class="text-button" type="button" data-action="hint">💡 ${item.hint_tip ? 'Show a hint' : 'Help me'}</button>
            <div class="button-row">
              <button class="button button-dark" type="button" data-action="check">Check my answer</button>
              <button class="button button-primary" type="button" data-action="next" hidden>Next one →</button>
            </div>
          </footer>
        </div>
      </section>`;

    bindCommonActions(item);
    if (state.mode === 'proofreader') bindProofreader(item);
    else bindTileActivity();
    bindDragDrop(item);
  }

  function renderTileActivity(item) {
    if (state.mode === 'sentence') {
      const placed = state.placedTileIds
        .map((id) => state.tiles.find((tile) => tile.id === id))
        .filter(Boolean);
      return `
        <div class="sentence-tray" data-drop-kind="sentence" aria-label="Sentence box">${placed.map((tile) => `
          <button class="placed-tile" type="button" data-tile-id="${escapeAttr(tile.id)}" aria-label="Remove ${escapeAttr(tile.text)}">${escapeHtml(tile.text)}</button>`).join('')}</div>
        <div class="tile-bank" aria-label="Words to use">${state.tiles.map((tile) => `
          <button class="word-tile ${state.placedTileIds.includes(tile.id) ? 'is-used' : ''}" type="button" ${dragAttribute()} data-tile-id="${escapeAttr(tile.id)}">${escapeHtml(tile.text)}</button>`).join('')}</div>`;
    }
    const label = item.type === 'error_correction' ? 'Answer box' : 'Word box';
    return `
      <button class="drop-zone" type="button" data-drop-kind="phrase" aria-label="${label}"><span class="answer-value">${state.phraseAnswer ? escapeHtml(state.phraseAnswer.text) : 'Put your word here'}</span></button>
      <div class="tile-bank" aria-label="Words to use">${state.tiles.map((tile) => `
        <button class="phrase-tile" type="button" ${dragAttribute()} data-tile-id="${escapeAttr(tile.id)}">${escapeHtml(tile.text)}</button>`).join('')}</div>`;
  }

  function renderProofreader(item) {
    const story = highlightErrors(item.story_with_bugs, item.bugs);
    const usedIds = new Set(Object.values(state.proofAnswers));
    return `
      <div class="proof-story">${story}</div>
      <div class="proof-slots" aria-label="Story gaps">${item.bugs.map((bug, index) => {
        const tileId = state.proofAnswers[String(bug.id)];
        const tile = state.tiles.find((candidate) => candidate.id === tileId);
        return `
          <div class="proof-slot">
            <span class="proof-slot-label">Fix ${index + 1}</span>
            <button class="drop-zone ${tile ? 'has-answer' : ''}" type="button" data-drop-kind="proof" data-slot-id="${escapeAttr(bug.id)}" aria-label="Fix this part of the story">
              <span class="answer-value">${tile ? escapeHtml(tile.text) : `Put the fix for “${escapeHtml(bug.error_phrase)}” here`}</span>
            </button>
          </div>`;
      }).join('')}</div>
      <div class="tile-bank" aria-label="Story fixes">${state.tiles.map((tile) => `
        <button class="phrase-tile ${usedIds.has(tile.id) ? 'is-used' : ''} ${state.selectedProofId === tile.id ? 'is-selected' : ''}" type="button" ${dragAttribute()} data-tile-id="${escapeAttr(tile.id)}">${escapeHtml(tile.text)}</button>`).join('')}</div>`;
  }

  function highlightErrors(story, bugs) {
    const matches = [];
    for (const bug of bugs) {
      const phrase = String(bug.error_phrase ?? '');
      const start = story.indexOf(phrase);
      if (phrase && start >= 0) matches.push({ start, end: start + phrase.length, phrase });
    }
    matches.sort((left, right) => left.start - right.start);
    let markup = '';
    let cursor = 0;
    for (const match of matches) {
      if (match.start < cursor) continue;
      markup += escapeHtml(story.slice(cursor, match.start));
      markup += `<mark class="proof-error">${escapeHtml(match.phrase)}</mark>`;
      cursor = match.end;
    }
    return markup + escapeHtml(story.slice(cursor));
  }

  function bindCommonActions(item) {
    app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
    app.querySelector('[data-action="speak"]').addEventListener('click', () => {
      const text = voicePrompt(item, item.title ?? activityTitle(item), item.question ?? item.story_with_bugs ?? '');
      if (!speakText(text)) {
        state.statusMessage = 'This browser cannot read aloud.';
        renderExercise();
      }
    });
    app.querySelector('[data-action="hint"]').addEventListener('click', () => {
      const hint = item.hint_tip ?? coachText(item);
      state.statusMessage = hint ? `Hint: ${hint}` : 'Read the question once more and try a word.';
      renderExercise();
    });
    app.querySelector('[data-action="check"]').addEventListener('click', () => checkAnswer(item));
    app.querySelector('[data-action="next"]').addEventListener('click', nextActivity);
  }

  function bindTileActivity() {
    app.querySelectorAll('.sentence-tray button').forEach((button) => {
      button.addEventListener('click', () => removeSentenceTile(button.dataset.tileId));
    });
    updateCheckButton();
  }

  function bindProofreader(item) {
    updateCheckButton();
    app.querySelectorAll('[data-slot-id]').forEach((slot) => {
      slot.addEventListener('click', () => {
        if (!state.selectedProofId) return;
        placeProofTile(slot.dataset.slotId, state.selectedProofId);
      });
    });
  }

  function bindDragDrop(item) {
    app.querySelectorAll('.tile-bank [data-tile-id]').forEach((tileButton) => {
      tileButton.addEventListener('click', () => {
        if (state.answered) return;
        if (state.mode === 'proofreader') {
          state.selectedProofId = tileButton.dataset.tileId;
          renderExercise();
          return;
        }
        placeTile(tileButton.dataset.tileId);
      });
      tileButton.addEventListener('dragstart', (event) => {
        event.dataTransfer.setData('text/plain', tileButton.dataset.tileId);
        event.dataTransfer.effectAllowed = 'move';
      });
    });

    app.querySelectorAll('[data-drop-kind]').forEach((dropTarget) => {
      dropTarget.addEventListener('dragover', (event) => {
        event.preventDefault();
        dropTarget.classList.add('is-over');
      });
      dropTarget.addEventListener('dragleave', () => dropTarget.classList.remove('is-over'));
      dropTarget.addEventListener('drop', (event) => {
        event.preventDefault();
        dropTarget.classList.remove('is-over');
        const tileId = event.dataTransfer.getData('text/plain');
        if (dropTarget.dataset.dropKind === 'proof') placeProofTile(dropTarget.dataset.slotId, tileId);
        else placeTile(tileId);
      });
    });
  }

  function placeTile(tileId) {
    if (state.answered) return;
    const tile = state.tiles.find((candidate) => candidate.id === tileId);
    if (!tile) return;
    if (state.mode === 'sentence') {
      if (state.placedTileIds.includes(tileId)) return;
      state.placedTileIds.push(tileId);
    } else {
      state.phraseAnswer = tile;
    }
    renderExercise();
  }

  function removeSentenceTile(tileId) {
    state.placedTileIds = state.placedTileIds.filter((id) => id !== tileId);
    renderExercise();
  }

  function placeProofTile(slotId, tileId) {
    if (state.answered) return;
    const bug = state.items[state.cursor].bugs.find((candidate) => String(candidate.id) === String(slotId));
    const tile = state.tiles.find((candidate) => candidate.id === tileId);
    if (!bug || !tile) return;
    const usedInAnotherSlot = Object.entries(state.proofAnswers).some(([id, selectedId]) => id !== String(slotId) && selectedId === tileId);
    if (usedInAnotherSlot) return;
    state.proofAnswers[String(slotId)] = tileId;
    state.selectedProofId = null;
    renderExercise();
  }

  function updateCheckButton() {
    const button = app.querySelector('[data-action="check"]');
    if (!button) return;
    if (state.mode === 'proofreader') {
      const item = state.items[state.cursor];
      button.disabled = item.bugs.some((bug) => !state.proofAnswers[String(bug.id)]);
    } else {
      button.disabled = state.mode === 'sentence' ? state.placedTileIds.length === 0 : !state.phraseAnswer;
    }
  }

  function answerForCheck() {
    if (state.mode === 'sentence') {
      const placed = state.placedTileIds.map((id) => state.tiles.find((tile) => tile.id === id)?.text ?? '');
      return placed.join(' ');
    }
    return state.phraseAnswer?.text ?? '';
  }

  function checkAnswer(item) {
    if (state.answered) return;
    let correct = false;
    let explanation = item.explanation ?? '';
    if (state.mode === 'proofreader') {
      correct = item.bugs.every((bug) => {
        const tile = state.tiles.find((candidate) => candidate.id === state.proofAnswers[String(bug.id)]);
        return normalizeAnswer(tile?.text) === normalizeAnswer(bug.corrected_phrase);
      });
      explanation = item.bugs.map((bug) => `${bug.category}: ${bug.rule}`).join(' ');
    } else {
      correct = normalizeAnswer(answerForCheck()) === normalizeAnswer(item.correct_answer);
    }

    const feedback = app.querySelector('#feedback');
    if (correct) {
      state.answered = true;
      state.sessionScore += 10;
      rememberCompletion();
      const completedCount = completedFor(state.bank.id).length;
      app.querySelector('.activity-banner p').textContent = `${state.bank.title} · ${state.dailyMode ? 'Today’s game' : `${completedCount} finished so far`}`;
      feedback.innerHTML = `
        <div class="feedback-card success">
          <strong>You got it! 🌟</strong>
          <p>${escapeHtml(explanation || 'You found the right words and made the sentence work.')}</p>
          ${state.mode === 'proofreader' ? `<p class="corrected-story"><strong>Fixed story</strong><br>${escapeHtml(item.corrected_story)}</p>` : ''}
        </div>`;
      app.querySelector('[data-action="check"]').hidden = true;
      app.querySelector('[data-action="next"]').hidden = false;
      app.querySelectorAll('[data-tile-id], [data-drop-kind]').forEach((element) => { element.disabled = true; });
      app.querySelector('.stat-pill').textContent = `✨ ${state.sessionScore} stars`;
      addSpeechButton(
        feedback,
        `You got it. ${explanation}${state.mode === 'proofreader' ? ` ${item.corrected_story}` : ''}`,
        '🔊 Hear why',
      );
    } else {
      feedback.innerHTML = `<div class="feedback-card try-again"><strong>Not quite. Try again. 💛</strong><p>${escapeHtml(item.hint_tip ?? 'Try another word and check the hints.')}</p></div>`;
      addSpeechButton(feedback, item.hint_tip ?? 'Not quite. Try another word and check the hints.', '🔊 Hear a hint');
    }
  }

  function nextActivity() {
    state.cursor += 1;
    renderExercise(true);
  }

  function renderPackComplete() {
    const bankProgress = completedFor(state.bank.id).length;
    app.innerHTML = `
      <section class="error-card" role="status">
        <p class="eyebrow">Great work</p>
        <h1>You finished this game! 🎉</h1>
        <p>You earned ${state.sessionScore} stars. You have finished ${bankProgress} games in ${escapeHtml(state.bank.title)}.</p>
        <div class="button-row">
          <button class="button button-dark" type="button" data-action="again">Play again</button>
          <button class="button button-quiet" type="button" data-action="home">Choose another game</button>
        </div>
      </section>`;
    app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
    app.querySelector('[data-action="again"]').addEventListener('click', () => {
      state.cursor = 0;
      state.sessionScore = 0;
      state.dailyMode = false;
      renderExercise(true);
    });
  }

  function speakText(text) {
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) return false;
    window.speechSynthesis.cancel();
    const spokenText = String(text)
      .replace(/<[^>]*>/g, ' ')
      .replace(/\([A-D]\)/gi, (part) => part.slice(1, -1))
      .replace(/_+/g, ' blank ')
      .replace(/(?:-{3,}|—{2,}|–{2,})/g, ' blank ')
      .replace(/([.!?])[.!?]+/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
    const utterance = new SpeechSynthesisUtterance(spokenText);
    utterance.lang = 'en-IN';
    utterance.rate = 0.9;
    utterance.pitch = 1.05;
    window.speechSynthesis.speak(utterance);
    return true;
  }

  function addSpeechButton(container, text, label) {
    const button = document.createElement('button');
    button.className = 'text-button';
    button.type = 'button';
    button.textContent = label;
    button.addEventListener('click', () => {
      if (speakText(text)) return;
      const notice = document.createElement('span');
      notice.setAttribute('role', 'status');
      notice.textContent = 'This browser cannot read aloud.';
      container.append(notice);
    });
    container.append(button);
  }

  function voicePrompt(item, title, prompt) {
    const choices = Array.isArray(item.options) && item.options.length
      ? `Words to use: ${item.options.join(', ')}.`
      : '';
    return `${title}. ${prompt}. ${choices}`;
  }

  renderHome();
})();
