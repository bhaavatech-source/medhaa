(() => {
  const app = document.getElementById('daily-english-app');
  const PROGRESS_KEY = 'medhaa-daily-english-progress-v1';
  // Hindi, Telugu and the reading scripts are paused until the content is reviewed. Set to true to bring them back.
  const HINDI_TELUGU_ENABLED = false;
  const READING_SCRIPT_KEY = 'medhaa-daily-english-reading-script-v1';
  // The quest page sits beside this script, so resolve its link from the script's own location.
  const PLAY_QUEST_URL = new URL('play.html', document.currentScript ? document.currentScript.src : location.href).href;
  const readingAid = window.DailyEnglishTransliteration;
  if (!readingAid) throw new Error('Daily English reading support did not load.');

  const allBanks = [
    { id: 'phase1', file: 'daily_english_phase1_foundations.json', category: 'grammar', title: 'Sentence Garden', description: 'Grow clear sentences, one word at a time.', coverage: 'Sentence types · Parts of speech · Nouns · Articles · Subject and predicate', count: 100, icon: '🌱', tint: '#e8f7e9' },
    { id: 'phase2', file: 'daily_english_phase2_building_blocks.json', category: 'grammar', title: 'Word Builders', description: 'Put naming, action and describing words to work.', coverage: 'Pronouns · Adjectives · Verbs · Prepositions', count: 100, icon: '🧩', tint: '#eee8ff' },
    { id: 'phase3', file: 'daily_english_phase3_verb_mechanics.json', category: 'grammar', title: 'Action Words', description: 'Choose the right verb for every moment.', coverage: 'Tenses · Modals · Active and passive voice · Verb agreement', count: 100, icon: '⚙️', tint: '#e4f3ff' },
    { id: 'phase4', file: 'daily_english_phase4_sentence_architecture.json', category: 'grammar', title: 'Sentence Puzzles', description: 'Fit phrases and clauses together to express your ideas.', coverage: 'Phrases and clauses · Direct and reported speech · Conditionals · Conjunctions', count: 100, icon: '🏗️', tint: '#fff1dc' },
    { id: 'phase5', file: 'daily_english_phase5_master_rules.json', category: 'grammar', title: 'English Quest', description: 'Use what you know to solve tricky language challenges.', coverage: 'Nouns · Prepositions · Question tags · Punctuation · Idioms', count: 100, icon: '🏆', tint: '#ffe8ef' },
    { id: 'punctuation', file: 'daily_english_expansion_punctuation.json', category: 'grammar', title: 'Sentence Marks', description: 'Make every comma, apostrophe and full stop count.', coverage: 'Semicolons · Colons · Dialogue · Hyphens · Apostrophes', count: 50, icon: '✒️', tint: '#e7f7f5' },
    { id: 'vocabulary', file: 'daily_english_expansion_vocabulary.json', category: 'vocabulary', title: 'Word Treasure Hunt', description: 'Find the word that makes each sentence shine.', coverage: 'Phrasal verbs · Confused words · Idioms · Word roots', count: 100, icon: '💎', tint: '#f1eaff' },
    { id: 'proofreader', file: 'daily_english_expansion_proofreader.json', category: 'grammar', title: 'Story Bug Hunt', description: 'Spot story mistakes and help each sentence make sense.', coverage: 'Articles · Pronouns · Verb agreement · Prepositions · Punctuation', count: 25, icon: '🕵️', tint: '#fff4cf' },
    { id: 'vocabulary-a1-a2', file: 'daily_english_vocab_phase1_a1_a2.json', category: 'vocabulary', contentType: 'vocabulary', title: 'Everyday Words', description: 'Build confidence with useful words, picture clues and mini-stories.', coverage: 'Everyday language · 10 themes', count: 101, icon: '🌱', tint: '#e8f7e9' },
    { id: 'vocabulary-b1', file: 'daily_english_vocab_phase2_b1.json', category: 'vocabulary', contentType: 'vocabulary', title: 'Growing Word Power', description: 'Stretch your vocabulary with collocations and story clues.', coverage: 'Fluent expression · 10 themes', count: 100, icon: '🧩', tint: '#eee8ff' },
    { id: 'vocabulary-master', file: 'daily_english_vocab_complete_master.json', category: 'vocabulary', contentType: 'master-vocabulary', title: 'The Word Journey', description: 'Travel from everyday words to precise, powerful expressions.', coverage: '40 themes · beginner to advanced', count: 401, icon: '🗺️', tint: '#e4f3ff' },
    { id: 'vocabulary-c1', file: 'daily_english_vocab_phase4_c1.json', category: 'vocabulary', contentType: 'vocabulary', title: 'Word Masters', description: 'Discover precise words for thoughtful, confident communication.', coverage: 'Nuanced vocabulary · 10 themes', count: 100, icon: '🏆', tint: '#fff1dc' },
    { id: 'spelling-phase1', file: 'daily_english_spelling_phase1.json', category: 'spelling', contentType: 'spelling', title: 'Spelling Patterns', description: 'Discover sound clues, silent letters and spelling rules.', coverage: 'Foundations · 8 spelling modules', count: 40, icon: '🔎', tint: '#fff4cf' },
    { id: 'spelling-phase2', file: 'daily_english_spelling_phase2.json', category: 'spelling', contentType: 'spelling', title: 'Tricky Word Twins', description: 'Solve confusing word pairs and tricky spelling puzzles.', coverage: 'Advanced spelling · 8 spelling modules', count: 40, icon: '🕵️', tint: '#ffe8ef' },
    { id: 'spelling-phase3', file: 'daily_english_spelling_phase3.json', contentType: 'spelling', title: 'Sound Scientists', description: 'Explore 44 phonemes, British vs American, syllables and the quiet schwa.', coverage: '44 phonemes · UK vs US · syllables · schwa · 8 spelling modules', count: 40, icon: '🔬', tint: '#e4f3ff' },
    { id: 'immersion-a', file: 'daily_english_immersion_bank_phase_a.json', category: 'grammar', contentType: 'immersion', title: 'Sentence Snapshots', description: 'Fill the gap in real sentences that show the basics at work.', coverage: '747 gap sentences · Levels 1–2 · 16 modules', count: 747, icon: '🧩', tint: '#eef7e9' },
    { id: 'immersion-b', file: 'daily_english_immersion_bank_phase_b.json', category: 'grammar', contentType: 'immersion', title: 'Verb Detectives', description: 'Pick the right verb form, agreement and clause in real sentences.', coverage: '523 gap sentences · Levels 3–4 · tenses · concord', count: 523, icon: '🕵️', tint: '#fff4e0' },
    { id: 'immersion-c', file: 'daily_english_immersion_bank_phase_c.json', category: 'grammar', contentType: 'immersion', title: 'Master Rules in Action', description: 'Use uncountable nouns, punctuation and tricky spellings in context.', coverage: '449 gap sentences · Level 5 · rules · homophones', count: 449, icon: '🎯', tint: '#f3eaff' },
    { id: 'immersion-d', file: 'daily_english_immersion_bank_phase_d.json', category: 'vocabulary', contentType: 'immersion', title: 'Words in Context', description: 'Use 400 words in sentences from everyday, school and story settings.', coverage: '383 gap sentences · story sentences · 400 words', count: 383, reviewed_domain: 'Narrative Story Context', icon: '📚', tint: '#e4f3ff' },
    { id: 'immersion-bilingual', file: 'daily_english_immersion_multilingual_hi_te.json', category: 'grammar', contentType: 'immersion', bilingual: true, title: 'Say It in Your Language', description: 'Practise English sentences with their Hindi and Telugu translations beside them.', coverage: '390 gap sentences · Hindi & Telugu translations · 48 modules', count: 390, icon: '🌏', tint: '#fff8e1' },
  ];
  const banks = allBanks.filter((bank) => HINDI_TELUGU_ENABLED || !bank.bilingual);

  const pathFilters = [
    { id: 'all', label: 'All paths' },
    { id: 'grammar', label: 'Grammar & writing' },
    { id: 'vocabulary', label: 'Vocabulary' },
    { id: 'spelling', label: 'Spelling' },
  ];
  const categoryLabels = {
    grammar: 'Grammar & writing',
    vocabulary: 'Vocabulary',
    spelling: 'Spelling',
    pronunciation: 'Phonetics & pronunciation',
  };
  const savedReadingScript = readStorage(READING_SCRIPT_KEY, 'deva');

  const state = {
    scriptPickerOpen: false,
    voiceOpen: false,
    packsOpen: false,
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
    pathFilter: 'all',
    readingScript: HINDI_TELUGU_ENABLED && ['off', 'deva', 'telu'].includes(savedReadingScript) ? savedReadingScript : 'off',
    understandTopics: null,
    understandCategory: 'all',
    understandSearch: '',
    selectedUnderstandTopic: null,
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

  const LANG_KEY = 'medhaa-daily-english-lang-v1';
  const LANGS = {
    en: { label: 'English',  native: 'English',  tts: 'en-IN', dir: 'ltr' },
    hi: { label: 'Hindi',    native: 'हिन्दी',    tts: 'hi-IN', dir: 'ltr' },
    te: { label: 'Telugu',   native: 'తెలుగు',  tts: 'te-IN', dir: 'ltr' },
  };
  // UI strings for Hindi / Telugu. If a key is missing, English is shown.
  const UI = {
    hi: {
      heroKicker: 'शब्दों से खेलें',
      heroCopy: 'वाक्य बनाएँ, A1 से C1 तक की शब्दावली सीखें, और स्पेलिंग के खेल खेलें। कोई विषय चुनें, खेल खेलें, और समझ के लिए कोच खोलें।',
      playToday: '✨ आज का शब्द-खेल',
      seeAll: 'सभी खेल देखें ↓',
      chooseWhat: 'क्या खेलना है, चुनें',
      pickGame: 'एक खेल चुनें',
      pickHint: 'खेलने के लिए खेल पर टैप करें। प्रश्न सुनने के लिए \"पढ़कर सुनाएँ\" दबाएँ।',
      games: 'खेल',
      finished: 'पूरे',
      topics: 'विषय',
      back: '← खेलों पर वापस',
      stars: 'सितारे',
      todaysGame: 'आज का खेल',
      of: 'में से',
      readAloud: '🔊 पढ़कर सुनाएँ',
      showScripts: '🌐 अपनी लिपि में देखें',
      scriptsTitle: 'अपनी लिपि में शब्द',
      scriptsHint: 'नीचे हर लिपि में अनुमानित उच्चारण दिखाया गया है।',
      closeScripts: 'बंद करें',
      showHint: '💡 संकेत दिखाएँ',
      helpMe: '💡 मदद चाहिए',
      checkAnswer: 'उत्तर जाँचें',
      next: 'अगला →',
      gotIt: 'सही है! 🌟',
      notQuite: 'अभी नहीं। फिर कोशिश करें। 💛',
      finishedSoFar: 'अब तक पूरे हुए',
      needHint: 'संकेत चाहिए?',
      findRight: 'सही शब्द चुनें',
      fillGap: 'खाली जगह भरें',
      fixMistake: 'गलती सुधारें',
      buildSentence: 'वाक्य बनाएँ',
      findBugs: 'कहानी की गलतियाँ ढूँढें',
      explorationComplete: 'आपने यह खेल पूरा किया! 🎉',
      playAgain: 'दोबारा खेलें',
      chooseAnother: 'कोई और खेल चुनें',
      langLabel: 'भाषा',
      coachOpen: 'स्पष्टीकरण खोलें',
    },
    te: {
      heroKicker: 'పదాలతో ఆడుకుందాం',
      heroCopy: 'వాక్యాలు నిర్మించండి, A1 నుండి C1 వరకు పదజాలం నేర్చుకోండి, స్పెల్లింగ్ ఆటలు పరిష్కరించండి. ఒక అంశం ఎంచుకోండి, ఆట ఆడండి, మరింత వివరణ కోసం కోచ్ తెరవండి.',
      playToday: '✨ నేటి పద ఆట',
      seeAll: 'అన్ని ఆటలు చూడండి ↓',
      chooseWhat: 'ఏమి ఆడాలో ఎంచుకోండి',
      pickGame: 'ఒక ఆట ఎంచుకోండి',
      pickHint: 'ఆడడానికి పదంపై నొక్కండి. ప్రశ్న వినడానికి \"చదవి వినిపించు\"ను నొక్కండి.',
      games: 'ఆటలు',
      finished: 'ముగించారు',
      topics: 'అంశాలు',
      back: '← ఆటలకు తిరిగి',
      stars: 'తారలు',
      todaysGame: 'నేటి ఆట',
      of: 'లో',
      readAloud: '🔊 చదివి వినిపించు',
      showScripts: '🌐 నా లిపిలో చూపండి',
      scriptsTitle: 'మీ లిపిలో పదం',
      scriptsHint: 'ప్రతి లిపిలో సుమారు ఉచ్చారణ క్రింద చూపబడింది.',
      closeScripts: 'మూసివేయి',
      showHint: '💡 సూచన చూపండి',
      helpMe: '💡 సహాయం కావాలి',
      checkAnswer: 'జవాబు తనిఖీ చేయి',
      next: 'తదుపరి →',
      gotIt: 'సరైనది! 🌟',
      notQuite: 'ఇంకా కాదు. మళ్ళీ ప్రయత్నించండి. 💛',
      finishedSoFar: 'ఇప్పటి వరకు ముగించినవి',
      needHint: 'సూచన కావాలా?',
      findRight: 'సరైన పదాన్ని ఎంచుకోండి',
      fillGap: 'ఖాళీని నింపండి',
      fixMistake: 'తప్పును సరిచేయండి',
      buildSentence: 'ఒక వాక్యం నిర్మించండి',
      findBugs: 'కథలోని తప్పులను కనుగొనండి',
      explorationComplete: 'మీరు ఈ ఆట పూర్తి చేశారు! 🎉',
      playAgain: 'మళ్ళీ ఆడండి',
      chooseAnother: 'మరో ఆట ఎంచుకోండి',
      langLabel: 'భాష',
      coachOpen: 'వివరణ తెరవండి',
    },
  };

  function currentLang() {
    if (!HINDI_TELUGU_ENABLED) return 'en';
    const saved = readStorage(LANG_KEY, 'en');
    return LANGS[saved] ? saved : 'en';
  }

  // The language chips are the one language control. Hindi and Telugu also set
  // the matching reading script; English turns off a Hindi/Telugu script only.
  const LANG_READING_SCRIPT = { hi: 'deva', te: 'telu' };
  const LANG_SCRIPTS = ['deva', 'telu'];
  function setLang(code) {
    if (!LANGS[code]) return;
    writeStorage(LANG_KEY, code);
    document.documentElement.setAttribute('lang', code);
    document.documentElement.setAttribute('dir', LANGS[code].dir);
    const script = LANG_READING_SCRIPT[code]
      ?? (LANG_SCRIPTS.includes(state.readingScript) ? 'off' : state.readingScript);
    if (script !== state.readingScript) {
      state.readingScript = script;
      writeStorage(READING_SCRIPT_KEY, script);
    }
  }

  // Translate a UI key. Falls back to the English source string.
  function t(key, englishFallback) {
    const lang = currentLang();
    if (lang === 'en' || !UI[lang]) return englishFallback;
    return UI[lang][key] || englishFallback;
  }

  function renderLangBar() {
    if (!HINDI_TELUGU_ENABLED) return '';
    const current = currentLang();
    const buttons = Object.entries(LANGS).map(([code, info]) => `
      <button type="button" class="lang-chip ${code === current ? 'is-active' : ''}" data-lang="${code}" aria-pressed="${code === current}">${escapeHtml(info.native)}</button>`).join('');
    return `<div class="lang-bar" role="group" aria-label="Select Language">
      <div class="lang-bar-row"><span class="lang-bar-label">🌐 Select Language</span>${buttons}</div>
    </div>`;
  }
  function bindLangBar() {
    app.querySelectorAll('.lang-bar [data-lang]').forEach((button) => {
      button.addEventListener('click', () => {
        if (button.dataset.lang === currentLang()) return;
        setLang(button.dataset.lang);
        // Re-render whatever view is open.
        if (state.items && state.items.length && state.bank) renderExercise();
        else renderHome();
      });
    });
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
    document.title = 'Daily English | Medhaa';
    state.statusMessage = '';
    const visibleBanks = state.pathFilter === 'all'
      ? banks
      : banks.filter((bank) => bank.category === state.pathFilter);
    const filterMarkup = pathFilters.map((filter) => {
      const count = filter.id === 'all' ? banks.length : banks.filter((bank) => bank.category === filter.id).length;
      return `
        <button class="path-filter ${state.pathFilter === filter.id ? 'is-active' : ''}" type="button" data-filter="${filter.id}" aria-pressed="${state.pathFilter === filter.id}">
          ${escapeHtml(filter.label)} <span>${count}</span>
        </button>`;
    }).join('');
    const cardMarkup = visibleBanks.map((bank, index) => {
      const done = completedFor(bank.id).length;
      return `
        <button class="pack-card pack-card-${bank.category}" type="button" data-pack="${bank.id}" style="--pack-tint:${bank.tint};--card-delay:${Math.min(index, 6) * 45}ms">
          <span class="pack-card-top">
            <span class="pack-icon" aria-hidden="true">${bank.icon}</span>
            <span class="pack-category">${escapeHtml(categoryLabels[bank.category])}</span>
          </span>
          <span class="pack-title">${escapeHtml(bank.title)}</span>
          <span class="pack-description">${escapeHtml(bank.description)}</span>
          <span class="pack-coverage"><strong>Practice:</strong> ${escapeHtml(bank.coverage)}</span>
          <span class="pack-meta"><span>${bank.count} challenges</span><span class="pack-progress">${done} completed</span></span>
        </button>`;
    }).join('');

    app.innerHTML = `
      <section class="hero">
        <div class="hero-sparkles" aria-hidden="true"><span class="sparkle">✦</span><span class="sparkle">✧</span><span class="sparkle">✦</span></div>
        <p class="hero-kicker">Your English adventure starts here</p>
        <h1>Daily English</h1>
        <p class="hero-copy">Grow your vocabulary, sharpen grammar and spelling, and practise at your own pace. Choose a quick challenge or follow a full level.</p>
        <div class="hero-actions">
          <button class="button button-secondary" type="button" data-action="understand">📘 Learn</button>
          <a class="button button-primary" href="${PLAY_QUEST_URL}">🎮 Play</a>
        </div>
      </section>

      <section class="map-section" id="activity-map">
        <div class="section-heading">
          <div><p class="eyebrow">Find your next step</p><h2>What would you like to practise?</h2></div>
          <p>Choose grammar, vocabulary or spelling. Then pick a topic and start playing.</p>
        </div>
        <div class="packs-toggle-row">
          <p>${banks.length} practice sets, grouped by topic.</p>
          <button class="script-toggle" type="button" data-packs-toggle aria-expanded="${state.packsOpen}">${state.packsOpen ? 'Hide games' : `Show all games (${banks.length})`}</button>
        </div>
        ${state.packsOpen ? `
          <div class="path-filters" role="group" aria-label="Filter learning paths">${filterMarkup}</div>
          <div class="pack-grid">${cardMarkup}</div>` : ''}
      </section>
      ${state.statusMessage ? `<p role="status">${escapeHtml(state.statusMessage)}</p>` : ''}`;

    bindReadingAid(renderHome);
    app.querySelector('[data-packs-toggle]').addEventListener('click', () => {
      state.packsOpen = !state.packsOpen;
      renderHome();
    });
    app.querySelectorAll('[data-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        state.pathFilter = button.dataset.filter;
        renderHome();
      });
    });
    app.querySelectorAll('[data-pack]').forEach((button) => {
      button.addEventListener('click', () => startPack(button.dataset.pack));
    });
    app.querySelector('[data-action="understand"]').addEventListener('click', openUnderstand);
  }

  // Hindi and Telugu meanings for every vocabulary word, keyed by lowercase word.
  let bilingualVocab = null;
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

  async function ensureBilingualVocab() {
    if (!HINDI_TELUGU_ENABLED) return {};
    if (bilingualVocab) return bilingualVocab;
    bilingualVocab = {};
    try {
      const response = await fetch('./daily-english/daily_english_vocab_multilingual_hi_te.json');
      if (!response.ok) return bilingualVocab;
      const data = bookFreeData(await response.json());
      Object.entries(data.quick_lookup_index ?? {}).forEach(([word, entry]) => {
        bilingualVocab[word.toLowerCase()] = entry;
      });
    } catch (error) {
      console.warn('Daily English: Hindi and Telugu word notes did not load.', error);
    }
    return bilingualVocab;
  }

  async function fetchBank(bank) {
    const response = await fetch(`./daily-english/${bank.file}`);
    if (!response.ok) throw new Error(`Could not load ${bank.title}: HTTP ${response.status}`);
    const data = bookFreeData(await response.json());
    if (bank.contentType === 'vocabulary' || bank.contentType === 'master-vocabulary') {
      await ensureBilingualVocab();
    }
    const items = bank.contentType
      ? normalizeAdditionalBank(data, bank)
      : data.exercises ?? data.challenges;
    if (!Array.isArray(items) || items.length !== bank.count) {
      throw new Error(`${bank.title} should have ${bank.count} games, but its data file does not match.`);
    }
    return { data, items };
  }

  async function openUnderstand() {
    state.understandCategory = 'all';
    state.understandSearch = '';
    state.selectedUnderstandTopic = null;
    if (state.understandTopics) {
      renderUnderstandPage();
      return;
    }

    app.innerHTML = `
      <section class="understand-page understand-loading" role="status">
        <span class="understand-icon" aria-hidden="true">📘</span>
        <h1>Understand</h1>
        <p>Gathering the lessons and examples from your learning paths…</p>
      </section>`;
    try {
      const loadedBanks = await Promise.all(banks.map(async (bank) => ({
        bank,
        ...(await fetchBank(bank)),
      })));
      state.understandTopics = collectUnderstandTopics(loadedBanks);
      renderUnderstandPage();
    } catch (error) {
      console.error('Daily English could not load the Understand library.', error);
      app.innerHTML = `
        <section class="error-card" role="alert">
          <p class="eyebrow">Understand</p>
          <h1>We couldn't open the topic library.</h1>
          <p>${escapeHtml(error instanceof Error ? error.message : String(error))}</p>
          <p>Check that your game server is running, then try again.</p>
          <button class="button button-dark" type="button" data-action="home"> ${t('back', 'Back to the games')}</button>
        </section>`;
      app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
    }
  }

  function collectUnderstandTopics(loadedBanks) {
    const topics = [];
    for (const { bank, data, items } of loadedBanks) {
      if (bank.contentType === 'master-vocabulary' || bank.contentType === 'vocabulary') {
        const clusters = bank.contentType === 'master-vocabulary'
          ? data.phases.flatMap((phase) => phase.thematic_clusters ?? [])
          : data.thematic_clusters ?? [];
        clusters.forEach((cluster, index) => {
          topics.push({
            id: understandTopicId(bank, cluster.cluster_name, index),
            bank,
            category: bank.category,
            title: cluster.cluster_name,
            summary: understandSummary(cluster, 'Explore the words, meanings, and stories in this theme.'),
            type: 'vocabulary',
            source: cluster,
            words: cluster.words ?? [],
          });
        });
        continue;
      }

      if (bank.contentType === 'spelling') {
        (data.modules ?? []).forEach((module, index) => {
          topics.push({
            id: understandTopicId(bank, module.module_name, index),
            bank,
            category: bank.category,
            title: module.module_name,
            summary: understandSummary(module, 'Explore the spelling pattern, memory tips, and examples.'),
            type: 'spelling',
            source: module,
            questions: module.challenges ?? [],
          });
        });
        continue;
      }

      if (bank.contentType === 'immersion') {
        const groups = new Map();
        items.forEach((item) => {
          const label = String(item.immersion_group ?? 'Examples');
          if (!groups.has(label)) groups.set(label, []);
          groups.get(label).push(item);
        });
        [...groups.entries()].forEach(([title, questions], index) => {
          topics.push({
            id: understandTopicId(bank, title, index),
            bank,
            category: bank.category,
            title,
            summary: `${questions.length} real ${questions.length === 1 ? 'sentence' : 'sentences'} to fill in and check.`,
            type: 'module',
            source: { module_name: title },
            questions,
          });
        });
        continue;
      }

      if (bank.id === 'proofreader') {
        const groups = new Map();
        items.forEach((item) => {
          const label = String(item.theme ?? 'Story practice');
          if (!groups.has(label)) groups.set(label, []);
          groups.get(label).push(item);
        });
        [...groups.entries()].forEach(([title, questions], index) => {
          topics.push({
            id: understandTopicId(bank, title, index),
            bank,
            category: bank.category,
            title,
            summary: `${questions.length} story ${questions.length === 1 ? 'challenge' : 'challenges'} with mistakes to find and fix.`,
            type: 'proofreader',
            questions,
          });
        });
        continue;
      }

      const modules = [...(data.grammar_modules ?? []), ...(data.modules ?? [])];
      const usedItems = new Set();
      modules.forEach((module, index) => {
        const title = module.module_name ?? module.title ?? module.name ?? `Topic ${index + 1}`;
        const matchingItems = items.filter((item) => understandItemMatchesModule(item, module, title));
        matchingItems.forEach((item) => usedItems.add(item));
        topics.push({
          id: understandTopicId(bank, title, index),
          bank,
          category: bank.category,
          title,
          summary: understandSummary(module, 'Explore the key ideas, examples, and tips for this topic.'),
          type: 'module',
          source: module,
          questions: matchingItems,
        });
      });

      const remainingQuestions = items.filter((item) => !usedItems.has(item) && (
        item.explanation || item.explanation_text || item.hint_tip || item.story_with_bugs
      ));
      const questionGroups = new Map();
      remainingQuestions.forEach((item) => {
        const label = String(item.topic ?? item.theme ?? 'Practice answer explanations');
        if (!questionGroups.has(label)) questionGroups.set(label, []);
        questionGroups.get(label).push(item);
      });
      [...questionGroups.entries()].forEach(([title, questions], index) => {
        topics.push({
          id: understandTopicId(bank, title, modules.length + index),
          bank,
          category: bank.category,
          title,
          summary: 'Review the question, answer, and explanation from the activities.',
          type: 'questions',
          questions,
        });
      });
    }
    topics.push(...collectPronunciationTopics(loadedBanks));
    return topics;
  }

  function collectPronunciationTopics(loadedBanks) {
    const words = [];
    const seenWords = new Set();
    for (const { bank, data } of loadedBanks) {
      if (bank.contentType !== 'vocabulary' && bank.contentType !== 'master-vocabulary') continue;
      const clusters = bank.contentType === 'master-vocabulary'
        ? data.phases.flatMap((phase) => phase.thematic_clusters ?? [])
        : data.thematic_clusters ?? [];
      for (const cluster of clusters) {
        for (const word of cluster.words ?? []) {
          if (!word.word || !word.phonetic) continue;
          const key = String(word.word).toLocaleLowerCase();
          if (seenWords.has(key)) continue;
          seenWords.add(key);
          words.push({
            word: word.word,
            phonetic: word.phonetic,
            meaning: word.kid_friendly_definition ?? word.kid_definition ?? '',
          });
        }
      }
    }

    const bank = { id: 'pronunciation-studio', title: 'Pronunciation Studio', category: 'pronunciation' };
    const topic = (title, summary, sections, examples, practice = false) => ({
      id: understandTopicId(bank, title, 0),
      bank,
      category: bank.category,
      title,
      summary,
      type: 'phonetics',
      sections,
      examples,
      practice,
    });
    // The full English sound set (Received Pronunciation): 20 vowel sounds and 24 consonant sounds.
    // Each sound has one everyday example word with its IPA.
    const englishSounds = [
      ['iː', 'green', '/ɡriːn/', 'The colour of grass and leaves.', 'vowel'],
      ['ɪ', 'big', '/bɪɡ/', 'Large in size.', 'vowel'],
      ['e', 'bed', '/bed/', 'A piece of furniture you sleep on.', 'vowel'],
      ['æ', 'cat', '/kæt/', 'A small furry animal kept as a pet.', 'vowel'],
      ['ɑː', 'car', '/kɑː/', 'A vehicle with four wheels.', 'vowel'],
      ['ɒ', 'hot', '/hɒt/', 'High in temperature.', 'vowel'],
      ['ɔː', 'door', '/dɔː/', 'The part you open to enter a room.', 'vowel'],
      ['ʊ', 'book', '/bʊk/', 'Pages bound together for reading.', 'vowel'],
      ['uː', 'blue', '/bluː/', 'The colour of a clear sky.', 'vowel'],
      ['ʌ', 'cup', '/kʌp/', 'A container for drinking tea or water.', 'vowel'],
      ['ɜː', 'bird', '/bɜːd/', 'An animal with feathers and wings.', 'vowel'],
      ['ə', 'about', '/əˈbaʊt/', 'On the subject of.', 'vowel'],
      ['eɪ', 'day', '/deɪ/', 'A period of 24 hours.', 'vowel'],
      ['əʊ', 'go', '/ɡəʊ/', 'To move from one place to another.', 'vowel'],
      ['aɪ', 'time', '/taɪm/', 'What a clock shows.', 'vowel'],
      ['aʊ', 'now', '/naʊ/', 'At this moment.', 'vowel'],
      ['ɔɪ', 'boy', '/bɔɪ/', 'A male child.', 'vowel'],
      ['ɪə', 'near', '/nɪə/', 'Close to.', 'vowel'],
      ['eə', 'hair', '/heə/', 'The strands that grow on your head.', 'vowel'],
      ['ʊə', 'tour', '/tʊə/', 'A trip to see interesting places.', 'vowel'],
      ['p', 'pen', '/pen/', 'Something you write with.', 'consonant'],
      ['b', 'bag', '/bæɡ/', 'Something you carry things in.', 'consonant'],
      ['t', 'top', '/tɒp/', 'The highest part of something.', 'consonant'],
      ['d', 'dog', '/dɒɡ/', 'A friendly animal that barks.', 'consonant'],
      ['k', 'key', '/kiː/', 'Opens a lock.', 'consonant'],
      ['ɡ', 'game', '/ɡeɪm/', 'Something you play for fun.', 'consonant'],
      ['f', 'fish', '/fɪʃ/', 'An animal that lives in water and swims.', 'consonant'],
      ['v', 'van', '/væn/', 'A vehicle used to carry things or people.', 'consonant'],
      ['θ', 'think', '/θɪŋk/', 'To use your mind to decide or believe.', 'consonant'],
      ['ð', 'this', '/ðɪs/', 'Pointing at something near you.', 'consonant'],
      ['s', 'sun', '/sʌn/', 'The bright star that lights our day.', 'consonant'],
      ['z', 'zoo', '/zuː/', 'A place where animals are kept to be seen.', 'consonant'],
      ['ʃ', 'shoe', '/ʃuː/', 'You wear it on your foot.', 'consonant'],
      ['ʒ', 'vision', '/ˈvɪʒ.ən/', 'The ability to see.', 'consonant'],
      ['h', 'hat', '/hæt/', 'You wear it on your head.', 'consonant'],
      ['tʃ', 'chair', '/tʃeə/', 'Something you sit on.', 'consonant'],
      ['dʒ', 'jump', '/dʒʌmp/', 'To push yourself up off the ground.', 'consonant'],
      ['m', 'man', '/mæn/', 'An adult male person.', 'consonant'],
      ['n', 'nose', '/nəʊz/', 'The part of your face you smell with.', 'consonant'],
      ['ŋ', 'sing', '/sɪŋ/', 'To make music with your voice.', 'consonant'],
      ['l', 'light', '/laɪt/', 'What lets you see in the dark.', 'consonant'],
      ['r', 'run', '/rʌn/', 'To move quickly on your feet.', 'consonant'],
      ['w', 'water', '/ˈwɔː.tə/', 'A clear liquid we drink.', 'consonant'],
      ['j', 'yes', '/jes/', 'A word you say to agree.', 'consonant'],
    ];
    const englishSoundExamples = englishSounds.map(([symbol, word, phonetic, meaning, kind]) => ({
      word,
      phonetic,
      meaning,
      soundType: kind === 'vowel' ? 'Vowel sound' : 'Consonant sound',
      soundFocus: symbol,
    }));
    const markedStressExamples = words.filter((word) => /[ˈˌ]/.test(word.phonetic) && word.phonetic.includes('.')).slice(0, 6);
    const stressExamples = (markedStressExamples.length ? markedStressExamples : words.slice(0, 6))
      .map((word) => ({ ...word, soundType: 'Syllables and stress' }));

    return [
      topic(
        'IPA: a map of speech sounds',
        'Learn what the pronunciation symbols in your word guides represent.',
        [
          { title: 'What is phonetics?', text: 'Phonetics is the study of speech sounds: how we make them and how we hear them.' },
          { title: 'What does IPA do?', text: 'The International Phonetic Alphabet (IPA) uses symbols to show how a word is pronounced. In these word guides, the symbols between slashes are a sound guide—not a translation or ordinary English spelling.' },
          { title: 'Why use a sound map?', text: 'English spelling can be tricky: the same letter may sound different in different words, and a sound may be written in more than one way. IPA helps you focus on the sounds.' },
          { title: 'A few useful marks', text: 'ˈ comes before the main stressed syllable; ˌ can mark secondary stress; a dot can show a syllable break; and ː means the sound before it is held longer.' },
        ],
        words.slice(0, 6),
      ),
      topic(
        'Vowel and consonant sounds',
        'Notice how speech sounds are formed and represented in IPA.',
        [
          { title: 'Vowels', text: 'For a vowel sound, air moves relatively freely through the mouth. British English (Received Pronunciation) has 20 vowel sounds: 12 single vowel sounds and 8 diphthongs, which glide from one vowel to another. The five vowel letters are not enough to show them all. American English has a few different vowel sounds.' },
          { title: 'Consonants', text: 'For a consonant sound, the airflow is narrowed or briefly stopped by the lips, teeth, or tongue. British English has 24 consonant sounds. Some come in voiced and unvoiced pairs, such as /p/ and /b/: the voiced sound also makes your throat vibrate.' },
          { title: 'Try listening', text: 'Say each example slowly, listen for the sound shown in its IPA guide, then say the whole word naturally. Pronunciation can vary between English accents.' },
        ],
        englishSoundExamples,
      ),
      topic(
        'Syllables and word stress',
        'Use syllable breaks and stress marks to find a word’s rhythm.',
        [
          { title: 'Syllables', text: 'A syllable is a beat in a word. A dot in an IPA guide can mark a syllable break; say the word slowly and tap once for each beat.' },
          { title: 'Word stress', text: 'The mark ˈ comes just before the syllable with primary stress. The mark ˌ can show secondary stress. A stressed syllable is usually clearer and more prominent.' },
          { title: 'Listen, then repeat', text: 'Try the word once with the marked syllable prominent, then repeat it at a natural speed. Do not add a separate sound for the stress mark.' },
        ],
        stressExamples,
      ),
      topic(
        'Pronunciation practice',
        'Explore real vocabulary examples with IPA and an optional reading-script aid.',
        [
          { title: 'A simple practice routine', text: 'Look at the word, check its IPA, say it slowly, notice the syllables and stress, then repeat it naturally. If you use the script aid, treat it as an approximation; it is not a translation and cannot represent every English sound exactly.' },
        ],
        words,
        true,
      ),
    ];
  }

  function pronunciationExamples(words, symbols, limit, soundType) {
    const examples = [];
    const usedWords = new Set();
    const specificSymbolsFirst = [...symbols].sort((left, right) => right.length - left.length);
    for (const symbol of specificSymbolsFirst) {
      const match = words.find((word) => pronunciationContainsSound(word.phonetic, symbol, soundType) && !usedWords.has(word.word));
      if (match) {
        examples.push({ ...match, soundType, soundFocus: symbol });
        usedWords.add(match.word);
      }
      if (examples.length >= limit) break;
    }
    for (const word of words) {
      if (examples.length >= limit) break;
      if (usedWords.has(word.word)) continue;
      examples.push({ ...word, soundType });
      usedWords.add(word.word);
    }
    return examples;
  }

  function pronunciationContainsSound(phonetic, symbol, soundType) {
    let sounds = String(phonetic).replace(/\//g, '');
    if (symbol === 'ʃ') sounds = sounds.replace(/tʃ/g, '');
    if (symbol === 'ʒ') sounds = sounds.replace(/dʒ/g, '');
    if (soundType === 'Vowel sound' && symbol.length === 1) {
      for (const diphthong of ['aɪ', 'aʊ', 'eɪ', 'oʊ', 'əʊ', 'ɔɪ', 'ɪə', 'eə', 'ʊə']) {
        sounds = sounds.split(diphthong).join('');
      }
    }
    return sounds.includes(symbol);
  }

  function understandTopicId(bank, title, index) {
    const slug = String(title).toLocaleLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return `${bank.id}-${index}-${slug || 'topic'}`;
  }

  function understandSummary(source, fallback) {
    const value = source.description
      ?? source.concept_overview
      ?? source.rule_summary
      ?? source.summary
      ?? source.theme_overview
      ?? source.definition
      ?? source.game_tip;
    return typeof value === 'string' && value.trim() ? value : fallback;
  }

  function understandItemMatchesModule(item, module, title) {
    const moduleId = module.module_id ?? module.id;
    const itemIds = [item.module_id, item.topic_id].filter((value) => value !== undefined && value !== null);
    if (moduleId !== undefined && itemIds.some((value) => String(value) === String(moduleId))) return true;

    const moduleNames = [title, module.module_name, module.title, module.name, moduleId]
      .filter(Boolean)
      .map(normalizeUnderstandLabel);
    const itemNames = [item.topic, item.subtopic, item.theme]
      .filter(Boolean)
      .map(normalizeUnderstandLabel);
    return itemNames.some((itemName) => moduleNames.includes(itemName));
  }

  function normalizeUnderstandLabel(value) {
    return String(value).toLocaleLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  }

  function renderUnderstandPage() {
    document.title = 'Understand | Daily English | Medhaa';
    const selectedTopic = state.understandTopics.find((topic) => topic.id === state.selectedUnderstandTopic);
    if (selectedTopic) {
      app.innerHTML = renderUnderstandDetail(selectedTopic);
      app.querySelectorAll('[data-action="understand-list"]').forEach((button) => {
        button.addEventListener('click', () => {
          state.selectedUnderstandTopic = null;
          renderUnderstandPage();
        });
      });
      app.querySelector('[data-action="understand-home"]').addEventListener('click', renderHome);
      if (selectedTopic.type === 'phonetics' && selectedTopic.practice) {
        bindReadingAid(renderUnderstandPage);
      }
      return;
    }

    const filters = [
      { id: 'all', label: 'All topics' },
      ...pathFilters.slice(1),
      { id: 'pronunciation', label: 'Phonetics' },
    ];
    app.innerHTML = `
      <section class="understand-page">
        <button class="back-button" type="button" data-action="understand-home">← Back to games</button>
        <header class="understand-header">
          <span class="understand-icon" aria-hidden="true">📘</span>
          <p class="eyebrow">Learn the idea, then play with confidence</p>
          <h1>Understand</h1>
          <p>Choose any topic to explore clear explanations, useful examples, and why answers work. Your lessons are kept separate from the challenges.</p>
        </header>
        <section class="understand-library" aria-label="Topic library">
          <div class="understand-tools">
            <label class="understand-search-label" for="understand-search">Find a topic</label>
            <input id="understand-search" class="understand-search" type="search" placeholder="Try verbs, commas, word meanings…" value="${escapeAttr(state.understandSearch)}" autocomplete="off">
            <div class="understand-filters" role="group" aria-label="Filter topics">
              ${filters.map((filter) => `
                <button class="understand-filter ${state.understandCategory === filter.id ? 'is-active' : ''}" type="button" data-understand-filter="${filter.id}" aria-pressed="${state.understandCategory === filter.id}">
                  ${escapeHtml(filter.label)}
                </button>`).join('')}
            </div>
          </div>
          <p class="understand-result-count" aria-live="polite"></p>
          <div class="understand-topic-grid" aria-label="Available topics"></div>
        </section>
      </section>`;

    app.querySelector('[data-action="understand-home"]').addEventListener('click', renderHome);
    app.querySelectorAll('[data-understand-filter]').forEach((button) => {
      button.addEventListener('click', () => {
        state.understandCategory = button.dataset.understandFilter;
        renderUnderstandPage();
      });
    });
    app.querySelector('#understand-search').addEventListener('input', (event) => {
      state.understandSearch = event.currentTarget.value;
      renderUnderstandTopicCards();
    });
    renderUnderstandTopicCards();
  }

  function renderUnderstandTopicCards() {
    const search = normalizeUnderstandLabel(state.understandSearch);
    const topics = state.understandTopics.filter((topic) => {
      const matchesCategory = state.understandCategory === 'all' || topic.category === state.understandCategory;
      const searchable = understandSearchText(topic);
      return matchesCategory && (!search || searchable.includes(search));
    });
    const grid = app.querySelector('.understand-topic-grid');
    const count = app.querySelector('.understand-result-count');
    count.textContent = `${topics.length} ${topics.length === 1 ? 'topic' : 'topics'} to explore`;
    grid.innerHTML = topics.length
      ? topics.map((topic) => `
        <button class="understand-topic-card" type="button" data-understand-topic="${escapeAttr(topic.id)}">
          <span class="understand-topic-category">${escapeHtml(categoryLabels[topic.category])}</span>
          <span class="understand-topic-path">${escapeHtml(topic.bank.title)}</span>
          <strong>${escapeHtml(topic.title)}</strong>
          <span class="understand-topic-summary">${escapeHtml(topic.summary)}</span>
          <span class="understand-topic-count">${understandTopicCount(topic)}</span>
        </button>`).join('')
      : '<p class="understand-empty">No topics match that search. Try another word or filter.</p>';
    grid.querySelectorAll('[data-understand-topic]').forEach((button) => {
      button.addEventListener('click', () => {
        state.selectedUnderstandTopic = button.dataset.understandTopic;
        renderUnderstandPage();
      });
    });
  }

  function understandSearchText(topic) {
    const questions = (topic.questions ?? []).map((question) => [
      question.prompt,
      question.question,
      question.title,
      question.explanation,
      question.theme,
    ].filter(Boolean).join(' '));
    const words = (topic.words ?? []).map((word) => [
      word.word,
      word.kid_friendly_definition,
      word.kid_definition,
    ].filter(Boolean).join(' '));
    const examples = (topic.examples ?? []).map((word) => [
      word.word,
      word.phonetic,
      word.meaning,
    ].filter(Boolean).join(' '));
    return normalizeUnderstandLabel([
      topic.title,
      topic.bank.title,
      topic.summary,
      ...questions,
      ...words,
      ...examples,
    ].join(' '));
  }

  function understandTopicCount(topic) {
    if (topic.type === 'vocabulary') return `${topic.words.length} word profiles`;
    if (topic.type === 'phonetics') return `${topic.examples.length} sound examples`;
    const count = topic.questions?.length ?? 0;
    return count ? `${count} explanations and examples` : 'Topic guide';
  }

  function renderUnderstandDetail(topic) {
    const content = topic.type === 'vocabulary'
      ? renderUnderstandVocabulary(topic)
      : topic.type === 'proofreader'
        ? renderUnderstandProofreader(topic)
        : topic.type === 'phonetics'
          ? renderUnderstandPhonetics(topic)
        : renderUnderstandGuide(topic);
    return `
      <section class="understand-page">
        <div class="understand-detail-actions">
          <button class="back-button" type="button" data-action="understand-list">← All topics</button>
          <button class="back-button" type="button" data-action="understand-home">Back to games</button>
        </div>
        <header class="understand-detail-header">
          <p class="eyebrow">${escapeHtml(categoryLabels[topic.category])} · ${escapeHtml(topic.bank.title)}</p>
          <h1>Understand</h1>
          <h2>${escapeHtml(topic.title)}</h2>
          <p>${escapeHtml(topic.summary)}</p>
        </header>
        <article class="understand-content">${content}</article>
        <button class="button button-dark understand-bottom-back" type="button" data-action="understand-list">← Back to all topics</button>
      </section>`;
  }

  function renderUnderstandPhonetics(topic) {
    const sections = topic.sections.map((section) => `
      <section class="understand-field">
        <h3>${escapeHtml(section.title)}</h3>
        <p>${escapeHtml(section.text)}</p>
      </section>`).join('');
    const examples = topic.examples.map((word) => renderUnderstandPronunciationExample(word, topic.practice)).join('');
    return `
      <div class="understand-phonetics-guide">${sections}</div>
      <section class="understand-field understand-pronunciation-list">
        <h3>${topic.practice ? 'Practice words' : 'Sound examples'}</h3>
        <div class="understand-pronunciation-examples">${examples}</div>
      </section>`;
  }

  function renderUnderstandPronunciationExample(word, practice) {
    const details = `
      ${word.soundType ? `<p class="understand-sound-tag">${escapeHtml(word.soundType)}${word.soundFocus ? ` · /${escapeHtml(word.soundFocus)}/` : ''}</p>` : ''}
      ${word.meaning ? `<p>${escapeHtml(word.meaning)}</p>` : ''}
    `;
    if (practice) {
      return `
        <details class="understand-pronunciation-example">
          <summary><strong>${escapeHtml(word.word)}</strong><span>IPA: ${escapeHtml(word.phonetic)}</span></summary>
          <div>${details}</div>
        </details>`;
    }
    return `
      <article class="understand-pronunciation-example">
        <h4>${escapeHtml(word.word)}</h4>
        <p><strong>IPA:</strong> <span class="ipa-reading">${escapeHtml(word.phonetic)}</span></p>
        ${details}
      </article>`;
  }

  const understandHiddenFields = new Set([
    'id', 'module_id', 'topic_id', 'cluster_id', 'word_id', 'phase_id',
    'level', 'cefr_level', 'cefr_levels', 'target_age', 'target_audience',
    'title', 'module_name', 'cluster_name',
    'source_references', 'sources', 'global_academic_references',
    'master_academic_references', 'master_academic_bibliography', 'visual_cue_icon',
    'challenges', 'interactive_game_challenges', 'words',
  ]);

  function renderUnderstandFields(source, extraExcluded = []) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) return '';
    const excluded = new Set([...understandHiddenFields, ...extraExcluded]);
    return Object.entries(source)
      .filter(([key, value]) => !excluded.has(key) && value !== undefined && value !== null && value !== '')
      .map(([key, value]) => renderUnderstandValue(key, value))
      .join('');
  }

  function renderUnderstandValue(label, value, depth = 0) {
    if (depth > 5 || value === undefined || value === null || value === '') return '';
    const heading = escapeHtml(formatCoachLabel(label));
    if (Array.isArray(value)) {
      if (!value.length) return '';
      return `
        <section class="understand-field">
          <h3>${heading}</h3>
          <div class="understand-nested-list">${value.map((entry) => renderUnderstandEntry(entry, depth + 1)).join('')}</div>
        </section>`;
    }
    if (typeof value === 'object') {
      return `
        <section class="understand-field">
          <h3>${heading}</h3>
          <div class="understand-nested-list">${Object.entries(value)
            .filter(([key, entry]) => !understandHiddenFields.has(key) && entry !== undefined && entry !== null && entry !== '')
            .map(([key, entry]) => renderUnderstandValue(key, entry, depth + 1))
            .join('')}</div>
        </section>`;
    }
    return `<section class="understand-field"><h3>${heading}</h3><p>${escapeHtml(value)}</p></section>`;
  }

  function renderUnderstandEntry(value, depth) {
    if (value === undefined || value === null || value === '') return '';
    if (typeof value !== 'object') return `<p>${escapeHtml(value)}</p>`;
    if (Array.isArray(value)) return value.map((entry) => renderUnderstandEntry(entry, depth + 1)).join('');

    const headingKey = ['rule_name', 'title', 'name', 'word', 'category'].find((key) => value[key]);
    const heading = headingKey ? `<h4>${escapeHtml(value[headingKey])}</h4>` : '';
    const fields = renderUnderstandFields(value, headingKey ? [headingKey] : []);
    return `<article class="understand-entry">${heading}${fields}</article>`;
  }

  function renderUnderstandGuide(topic) {
    const lesson = renderUnderstandFields(topic.source);
    const questions = renderUnderstandQuestions(topic.questions ?? []);
    const emptyMessage = !lesson && !questions
      ? '<p class="understand-empty">No written guide is available for this topic yet.</p>'
      : '';
    return `${lesson}${emptyMessage}${questions}`;
  }

  function renderUnderstandVocabulary(topic) {
    const overview = renderUnderstandFields(topic.source, ['words']);
    const words = topic.words.map((word) => {
      const wordTitle = word.word ?? 'Vocabulary word';
      const profile = renderUnderstandFields(word, ['challenges', 'interactive_game_challenges']);
      const challenges = word.interactive_game_challenges ?? word.challenges ?? [];
      return `
        <details class="understand-word">
          <summary><strong>${escapeHtml(wordTitle)}</strong>${word.part_of_speech ? `<span>${escapeHtml(word.part_of_speech)}</span>` : ''}</summary>
          <div class="understand-word-content">${scriptLineFor(word)}${profile}${renderUnderstandQuestions(challenges)}</div>
        </details>`;
    }).join('');
    return `${overview}<section class="understand-field understand-word-list"><h3>Words in this theme</h3>${words}</section>`;
  }

  function renderUnderstandQuestions(questions) {
    const entries = questions.filter((question) => (
      question.explanation || question.explanation_text || question.hint_tip || question.correct_answer || question.correct
    ));
    if (!entries.length) return '';
    return `
      <section class="understand-practice">
        <h3>Why answers work</h3>
        ${entries.map((question, index) => {
          const prompt = question.prompt ?? question.question ?? question.title ?? `Example ${index + 1}`;
          const answer = question.correct_answer ?? question.correct;
          const explanation = question.explanation ?? question.explanation_text;
          const hint = question.hint_tip ?? question.hint;
          return `
            <details class="understand-question">
              <summary>${escapeHtml(prompt)}</summary>
              <div>
                ${answer ? `<p><strong>Answer:</strong> ${escapeHtml(answer)}</p>` : ''}
                ${explanation ? `<p><strong>Why:</strong> ${escapeHtml(explanation)}</p>` : ''}
                ${hint ? `<p><strong>Tip:</strong> ${escapeHtml(Array.isArray(hint) ? hint.join(' ') : hint)}</p>` : ''}
              </div>
            </details>`;
        }).join('')}
      </section>`;
  }

  function renderUnderstandProofreader(topic) {
    const stories = topic.questions.map((question, index) => {
      const story = question.story_with_bugs ?? question.story ?? '';
      const bugs = Array.isArray(question.bugs) ? question.bugs : [];
      const corrections = bugs.map((bug) => renderUnderstandEntry(bug, 0)).join('');
      const correctedStory = question.corrected_story ?? question.correct_story ?? '';
      return `
        <details class="understand-question understand-story">
          <summary>${escapeHtml(question.title ?? `Story ${index + 1}`)}</summary>
          ${story ? `<section class="understand-field"><h3>Read the story</h3><p>${escapeHtml(story)}</p></section>` : ''}
          ${corrections ? `<section class="understand-field"><h3>What to fix</h3><div class="understand-nested-list">${corrections}</div></section>` : ''}
          ${correctedStory ? `<section class="understand-field"><h3>Corrected story</h3><p>${escapeHtml(correctedStory)}</p></section>` : ''}
          ${question.explanation ? `<p><strong>Why:</strong> ${escapeHtml(question.explanation)}</p>` : ''}
        </details>`;
    }).join('');
    return `<section class="understand-field"><h3>Read, spot, and repair</h3>${stories}</section>`;
  }

  function normalizeAdditionalBank(data, bank) {
    if (bank.contentType === 'master-vocabulary') {
      if (!Array.isArray(data.phases)) throw new Error(`${bank.title} is missing its vocabulary phases.`);
      return data.phases.flatMap((phase) => normalizeVocabularyClusters(
        phase.thematic_clusters,
        bank,
      ));
    }

    if (bank.contentType === 'vocabulary') {
      return normalizeVocabularyClusters(data.thematic_clusters, bank);
    }

    if (bank.contentType === 'spelling') {
      if (!Array.isArray(data.modules)) throw new Error(`${bank.title} is missing its spelling modules.`);
      return data.modules.flatMap((module) => {
        if (!Array.isArray(module.challenges)) {
          throw new Error(`${bank.title} has a module without spelling challenges.`);
        }
        const coachSections = spellingCoachSections(module);
        return module.challenges.map((challenge, index) => normalizeChoiceActivity(
          challenge,
          {
            id: `${bank.id}-${module.module_id ?? module.module_name}-${challenge.id ?? index}`,
            topic: module.module_name,
            hint: module.kid_memory_hack ?? module.concept_overview,
            coachTitle: 'Open the spelling field guide',
            coachSections,
          },
          bank,
        ));
      });
    }

    if (bank.contentType === 'immersion') return normalizeImmersionBank(data, bank);

    throw new Error(`${bank.title} has an unsupported content format.`);
  }

  function normalizeVocabularyClusters(clusters, bank) {
    if (!Array.isArray(clusters)) throw new Error(`${bank.title} is missing its vocabulary themes.`);
    return clusters.flatMap((cluster) => {
      if (!Array.isArray(cluster.words)) {
        throw new Error(`${bank.title} has a theme without vocabulary words.`);
      }
      return cluster.words.flatMap((word) => {
        const challenges = word.interactive_game_challenges ?? word.challenges;
        if (!Array.isArray(challenges)) {
          throw new Error(`${bank.title} has no challenges for "${word.word}".`);
        }
        const coachSections = vocabularyCoachSections(word, cluster, bank);
        return challenges.map((challenge, index) => normalizeChoiceActivity(
          challenge,
          {
            id: `${bank.id}-${cluster.cluster_id}-${word.word}-${challenge.id ?? index}`,
            topic: cluster.cluster_name,
            subtopic: word.word,
            pronunciation: word.phonetic,
            hint: word.memory_anchor_technique ?? word.memory_anchor ?? word.kid_friendly_definition ?? word.kid_definition,
            coachTitle: 'Explore this word',
            coachSections,
          },
          bank,
        ));
      });
    });
  }

  // Immersion banks hold real example sentences with one bracketed target.
  // Each usable example becomes a fill-the-gap choice; the three distractors
  // come from neighbouring examples in the same module or theme.
  function normalizeImmersionBank(data, bank) {
    const groups = Array.isArray(data.modules)
      ? data.modules.map((module) => ({
        title: localised(module.topic_name) || module.module_id || 'Examples',
        examples: (module.examples ?? []).map((example) => ({ example: bank.bilingual ? flattenBilingual(example) : example })),
      }))
      : Array.isArray(data.thematic_clusters)
        ? data.thematic_clusters.map((cluster) => ({
          title: cluster.cluster_name ?? 'Words',
          examples: (cluster.words ?? []).flatMap((word) => (word.examples ?? []).map((example) => ({
            example, word: word.word, phonetic: word.phonetic, definition: word.kid_definition,
          }))),
        }))
        : null;
    if (!groups) throw new Error(`${bank.title} has no modules or themes.`);

    return groups.flatMap((group) => {
      const usable = group.examples
        .map((entry) => {
          const tr = entry.example.translations;
          return {
            ...entry,
            answer: immersionAnswer(entry.example, bank),
            translated: tr ? { hi: translatedAnswer(tr.hi.sentence), te: translatedAnswer(tr.te.sentence) } : null,
          };
        })
        .filter((entry) => entry.answer);
      return usable.flatMap((entry, index) => {
        const distractorEntries = pickImmersionDistractors(usable, index, entry.answer, entry.example.sentence);
        if (distractorEntries.length < 3) return [];
        const distractors = distractorEntries.map((candidate) => candidate.answer);
        const example = entry.example;
        const options = rotateOptions([entry.answer, ...distractors], index);
        const context = [example.domain, example.tier].filter(Boolean).join(' · ');
        const choice = normalizeChoiceActivity(
          {
            question: example.sentence.replace(/\[[^\[\]]+\]/, '_____'),
            options,
            correct_answer: entry.answer,
            explanation: example.pedagogical_note ?? '',
          },
          {
            id: `${bank.id}-${example.id ?? index}`,
            topic: group.title,
            subtopic: entry.word,
            pronunciation: entry.phonetic,
            hint: example.sub_rule ? `Rule focus: ${example.sub_rule}` : entry.definition ? `Meaning: ${entry.definition}` : undefined,
            coachTitle: 'Why this works',
            coachSections: [
              { title: 'Why this works', text: example.pedagogical_note ?? '' },
              ...translationSections(example),
              ...(context ? [{ title: 'Context', text: context }] : []),
            ].filter((section) => section.text),
          },
          bank,
        );
        const item = { ...choice, immersion_group: group.title };
        if (bank.bilingual) withLanguageVariants(item, bilingualVariants(entry, usable, example));
        return [item];
      });
    });
  }

  // Builds the Hindi and Telugu versions of one question. Any language whose
  // answer or distractors are not clean falls back to the English version.
  function bilingualVariants(entry, usable, example) {
    const variants = {};
    ['hi', 'te'].forEach((lang) => {
      const tr = example.translations?.[lang];
      const answer = entry.translated?.[lang];
      if (!tr || !answer) return;
      // Distractors come only from items that have a clean answer in this language.
      const pool = usable.filter((candidate) => candidate.translated?.[lang]);
      const position = pool.indexOf(entry);
      const distractorEntries = pickImmersionDistractors(pool, position, answer, tr.sentence);
      if (distractorEntries.length < 3) return;
      variants[lang] = {
        question: tr.sentence.replace(/\[[^\[\]]+\]/, '_____'),
        options: rotateOptions([answer, ...distractorEntries.map((candidate) => candidate.translated[lang])], position),
        correct_answer: answer,
        explanation: tr.note || example.pedagogical_note || '',
      };
    });
    return variants;
  }

  // Keeps the English item shape but shows the variant for the chosen language.
  function withLanguageVariants(item, variants) {
    const english = { question: item.question, options: item.options, correct_answer: item.correct_answer, explanation: item.explanation };
    ['question', 'options', 'correct_answer', 'explanation'].forEach((field) => {
      Object.defineProperty(item, field, {
        enumerable: true,
        configurable: true,
        get: () => {
          // A translated field that is empty falls back to the English text, so nothing shows blank.
          const variant = variants[currentLang()];
          return variant?.[field] || english[field];
        },
      });
    });
    return item;
  }

  // Notes that flag a bracketed form as an error are kept out of the game until
  // a reviewer confirms the bracket holds the correct form.
  const IMMERSION_REVIEW_FLAGS = /\b(trap|error|mistake|wrong|incorrect|ungrammatical|never|say|does not exist|no plural)\b/i;

  // Multilingual immersion files store each field as { en, hi, te }.
  function localised(value) {
    return value && typeof value === 'object' ? String(value.en ?? '') : String(value ?? '');
  }

  function cleanSentence(value) {
    return String(value ?? '')
      .replace(/\s*का प्रामाणिक वाक्य प्रयोग।?\s*$/, '')
      .replace(/\s*\|\s*$/, '')
      .trim();
  }

  // A Hindi or Telugu question is used only when its bracket is a short,
  // clean phrase in that language (no English letters, at most 60 characters).
  function translatedAnswer(sentence) {
    const text = cleanSentence(sentence);
    const matches = text.match(/\[[^\[\]]+\]/g) ?? [];
    if (matches.length !== 1) return null;
    const answer = matches[0].slice(1, -1).trim();
    if (!answer || answer.length > 60 || /[A-Za-z]/.test(answer)) return null;
    if (text.includes(':') || (text.match(/\(/g) ?? []).length !== (text.match(/\)/g) ?? []).length) return null;
    return text.replace(matches[0], ' ').trim().split(/\s+/).filter(Boolean).length >= 3 ? answer : null;
  }

  function flattenBilingual(example) {
    return {
      id: example.id,
      domain: example.domain,
      tier: example.tier,
      sub_rule: example.sub_rule,
      sentence: cleanSentence(localised(example.sentence)),
      pedagogical_note: localised(example.pedagogical_note),
      translations: {
        hi: { sentence: cleanSentence(example.sentence?.hi), note: cleanSentence(example.pedagogical_note?.hi) },
        te: { sentence: cleanSentence(example.sentence?.te), note: cleanSentence(example.pedagogical_note?.te) },
      },
    };
  }

  function translationSections(example) {
    const t = example.translations;
    if (!HINDI_TELUGU_ENABLED || !t) return [];
    return [
      { title: 'हिन्दी अनुवाद · Hindi translation', text: [t.hi.sentence, t.hi.note].filter(Boolean).join(' — ') },
      { title: 'తెలుగు అనువాదం · Telugu translation', text: [t.te.sentence, t.te.note].filter(Boolean).join(' — ') },
    ].filter((section) => section.text);
  }

  function immersionAnswer(example, bank) {
    if (bank.reviewed_domain && example.domain !== bank.reviewed_domain) return null;
    if (IMMERSION_REVIEW_FLAGS.test(String(example.pedagogical_note ?? ''))) return null;
    const text = String(example.sentence ?? '');
    const matches = text.match(/\[[^\[\]]+\]/g) ?? [];
    if (matches.length !== 1) return null;
    const answer = matches[0].slice(1, -1).trim();
    if (!answer || answer.length > 60) return null;
    if (text.includes(':') || (text.match(/\(/g) ?? []).length !== (text.match(/\)/g) ?? []).length) return null;
    const context = text.replace(matches[0], ' ').trim().split(/\s+/).filter(Boolean);
    return context.length >= 3 ? answer : null;
  }

  function pickImmersionDistractors(usable, index, answer, sentence) {
    const sentenceLower = String(sentence).toLowerCase();
    const answerLower = answer.toLowerCase();
    const picks = [];
    const seen = new Set([answerLower]);
    for (let step = 1; step < usable.length && picks.length < 3; step += 1) {
      const candidateEntry = usable[(index + step) % usable.length];
      const candidate = candidateEntry.answer;
      const lower = candidate.toLowerCase();
      if (seen.has(lower) || sentenceLower.includes(lower) || lower.includes(answerLower) || answerLower.includes(lower)) continue;
      seen.add(lower);
      picks.push(candidateEntry);
    }
    return picks;
  }

  function rotateOptions(options, index) {
    const shift = index % options.length;
    return options.map((_, position) => options[(position - shift + options.length) % options.length]);
  }

  function normalizeChoiceActivity(challenge, context, bank) {
    const question = challenge.prompt ?? challenge.question;
    const correctAnswer = challenge.correct_answer ?? challenge.correct;
    if (typeof question !== 'string' || !question.trim()) {
      throw new Error(`${bank.title} has a challenge without a question.`);
    }
    if (typeof correctAnswer !== 'string' || !correctAnswer.trim() || !Array.isArray(challenge.options)) {
      throw new Error(`${bank.title} has an incomplete multiple-choice challenge.`);
    }
    const options = [];
    for (const option of challenge.options) {
      if (typeof option !== 'string' || !option.trim()) continue;
      if (!options.some((existing) => normalizeAnswer(existing) === normalizeAnswer(option))) {
        options.push(option);
      }
    }
    if (!options.some((option) => normalizeAnswer(option) === normalizeAnswer(correctAnswer))) {
      throw new Error(`${bank.title} has a challenge whose answer is missing from its options.`);
    }
    return {
      id: context.id,
      type: 'word_choice',
      question,
      options,
      correct_answer: correctAnswer,
      explanation: challenge.explanation ?? '',
      topic: context.topic,
      subtopic: context.subtopic,
      pronunciation: context.pronunciation,
      hint_tip: context.hint,
      coach_title: context.coachTitle,
      coach_sections: context.coachSections,
    };
  }

  function vocabularyCoachSections(word, cluster, bank) {
    const profile = [
      { label: 'Word', value: word.word },
      { label: 'Part of speech', value: word.part_of_speech },
      { label: 'Pronunciation (IPA)', value: word.phonetic },
      { label: 'Meaning', value: word.kid_friendly_definition ?? word.kid_definition },
      { label: 'Picture clue', value: word.visual_cue ?? word.visual_cue_icon },
      { label: 'Common collocations', value: word.collocations ?? word.common_collocations },
      { label: 'Word family', value: word.word_family },
      { label: 'Memory anchor', value: word.memory_anchor_technique ?? word.memory_anchor },
      { label: 'Mini-story', value: word.story_context },
      { label: 'Sources', value: word.source_references ?? word.sources },
      { label: 'हिन्दी · Hindi pronunciation', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.hi_pronunciation : undefined },
      { label: 'తెలుగు · Telugu pronunciation', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.te_pronunciation : undefined },
      { label: 'हिन्दी · Hindi meaning', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.hi_meaning : undefined },
      { label: 'తెలుగు · Telugu meaning', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.te_meaning : undefined },
      { label: 'हिन्दी · Hindi meaning in full', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.hi_definition : undefined },
      { label: 'తెలుగు · Telugu meaning in full', value: HINDI_TELUGU_ENABLED ? bilingualVocab?.[String(word.word).toLowerCase()]?.te_definition : undefined },
    ].filter((entry) => entry.value !== undefined && entry.value !== null && entry.value !== '');
    const sections = [{ title: 'Word profile', entries: profile }];
    const themeDescription = cluster.description ?? cluster.theme_overview;
    if (themeDescription) sections.push({ title: `${bank.title} · ${cluster.cluster_name}`, text: themeDescription });
    return sections;
  }

  function spellingCoachSections(module) {
    const ukUs = module.uk_vs_us_pronunciation_note;
    const ukUsText = typeof ukUs === 'string' ? ukUs
      : (ukUs && typeof ukUs === 'object') ? Object.entries(ukUs).map(([k, v]) => `${k.replace(/_/g, ' ')}: ${v}`).join(' · ')
      : '';
    const sections = [
      { title: 'The idea', text: module.concept_overview },
      {
        title: 'How the spelling works',
        entries: Object.entries(module.linguistic_mechanics ?? {}).map(([label, value]) => ({ label, value })),
      },
      { title: 'British vs American', text: ukUsText },
      { title: 'Try this decision path', items: module.decision_algorithm },
      { title: 'Memory trick', text: module.kid_memory_hack },
      { title: 'Traps and exceptions', items: module.traps_and_exceptions },
      { title: 'Practice word bank', records: module.word_bank },
    ];
    return sections.filter((section) => (
      section.text
      || (Array.isArray(section.entries) && section.entries.length)
      || (Array.isArray(section.items) && section.items.length)
      || (Array.isArray(section.records) && section.records.length)
    ));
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
      ${isVocabularyBank() ? renderLangBar() : ''}
      <section class="topic-picker">
        <button class="back-button" type="button" data-action="home">← Back to games</button>
        <header class="topic-picker-header">
          <p class="eyebrow">${escapeHtml(state.bank.title)} · ${state.fullItems.length} challenges</p>
          <h1>Choose a topic</h1>
          <p>Pick one theme to focus on, or play the full path from start to finish.</p>
        </header>
        ${labeledGroups.length ? `
          <h2 class="topic-section-title">Start with a theme</h2>
          <div class="topic-grid" aria-label="Choose a topic">${topicMarkup}</div>` : topicList.length ? `
          <section class="topic-index" aria-label="Topics in ${escapeAttr(state.bank.title)}">
            <h2>Topics in this path</h2>
            <div class="topic-tags">${topicList.map((topic) => `<span class="topic-tag">${escapeHtml(topic)}</span>`).join('')}</div>
          </section>
          <p class="topic-note">The topics are mixed together, so the full path is the best way to practise them all.</p>` : ''}
        <button class="button button-dark topic-all-button" type="button" data-action="all-topics">Play the full path · ${state.fullItems.length} challenges</button>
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
        <button class="button button-dark" type="button" data-action="home"> ${t('back', 'Back to the games')}</button>
      </section>`;
    app.querySelector('[data-action="home"]').addEventListener('click', renderHome);
  }

  function activityTitle(item) {
    if (item.story_with_bugs) return item.title;
    if (state.mode === 'sentence') return 'Build a sentence';
    if (item.type === 'error_correction') return t('fixMistake', 'Fix the mistake');
    if (item.type === 'fill_in_the_blank') return t('fillGap', 'Fill the gap');
    return t('findRight', 'Find the right word');
  }

  function coachText(item) {
    const value = item.hint_tip ?? item.hint ?? '';
    if (Array.isArray(value)) return value.join(' ');
    if (typeof value === 'string') return value;
    return '';
  }

  function renderCoach(item) {
    const sections = Array.isArray(item.coach_sections) ? item.coach_sections : [];
    const hint = coachText(item);
    if (!sections.length && !hint) return '';
    return `
      <details class="coach-card">
        <summary>${escapeHtml(item.coach_title ?? t('needHint', 'Need a hint?'))}</summary>
        ${sections.map((section) => `
          <section class="coach-section">
            <h3>${escapeHtml(section.title)}</h3>
            ${section.text ? `<p>${escapeHtml(section.text)}</p>` : ''}
            ${section.entries?.length ? `<dl>${section.entries.map((entry) => `
              <div><dt>${escapeHtml(formatCoachLabel(entry.label))}</dt><dd>${escapeHtml(formatCoachValue(entry.value))}</dd></div>`).join('')}</dl>` : ''}
            ${section.items?.length ? `<ul>${section.items.map((entry) => `<li>${escapeHtml(formatCoachValue(entry))}</li>`).join('')}</ul>` : ''}
            ${section.records?.length ? `<ul class="coach-records">${section.records.map((record) => `
              <li>${Object.entries(record).map(([label, value]) => `<span><strong>${escapeHtml(formatCoachLabel(label))}:</strong> ${escapeHtml(formatCoachValue(value))}</span>`).join(' · ')}</li>`).join('')}</ul>` : ''}
          </section>`).join('')}
        ${!sections.length ? `<p>${escapeHtml(hint)}</p>` : ''}
      </details>`;
  }

  function formatCoachLabel(value) {
    return String(value).replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toLocaleUpperCase());
  }

  function formatCoachValue(value) {
    if (Array.isArray(value)) return value.map(formatCoachValue).join(', ');
    if (value && typeof value === 'object') {
      return Object.entries(value)
        .map(([label, entry]) => `${formatCoachLabel(label)}: ${formatCoachValue(entry)}`)
        .join(' · ');
    }
    return String(value ?? '');
  }

  function activityMode(item) {
    if (item.story_with_bugs && Array.isArray(item.bugs)) return 'proofreader';
    if (item.type === 'sentence_unscramble') return 'sentence';
    const answerWords = String(item.correct_answer ?? '').trim().split(/\s+/).filter(Boolean);
    if (item.type === 'multiple_choice' && answerWords.length >= 5 && String(item.correct_answer).length >= 30) return 'sentence';
    return 'phrase';
  }

  function activityLabel(item) {
    if (state.mode === 'proofreader') return t('findBugs', 'Find the story mistakes');
    if (state.mode === 'sentence') return t('buildSentence', 'Put the words in order');
    if (item.type === 'error_correction') return t('fixMistake', 'Fix the mistake');
    if (item.type === 'fill_in_the_blank') return t('fillGap', 'Fill the gap');
    return t('findRight', 'Find the right word');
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

  function renderReadingScriptPicker() {
    return '';
  }

  // Hindi and Telugu are offered only on vocabulary pages.
  function isVocabularyBank() {
    return Boolean(state.bank && state.bank.category === 'vocabulary');
  }

  // The chosen reading script for a word, shown on every word list (nothing when no script is chosen).
  function scriptLineFor(word) {
    if (!HINDI_TELUGU_ENABLED || state.readingScript === 'off' || !word || !word.phonetic) return '';
    return renderScriptReadingPreview(word.word, word.phonetic);
  }

  function renderScriptReadingPreview(englishWord, pronunciation) {
    const script = readingAid.scripts.find((candidate) => candidate.id === state.readingScript);
    const reading = state.readingScript === 'off'
      ? ''
      : readingAid.toIndicScript(pronunciation, state.readingScript);
    const readingLabel = state.readingScript === 'off'
      ? 'Choose a script'
      : `Sound in ${script?.label.split(' · ').pop() ?? 'your script'}`;
    return `
      <div class="script-reading-preview" aria-live="polite">
        <div class="script-reading-side">
          <span>English word</span>
          <strong lang="en">${escapeHtml(englishWord)}</strong>
        </div>
        <span class="script-reading-arrow" aria-hidden="true">→</span>
        <div class="script-reading-side script-reading-result">
          <span>${escapeHtml(readingLabel)}</span>
          <strong lang="${escapeAttr(script?.lang ?? 'en')}">${escapeHtml(reading || 'Select a script above')}</strong>
        </div>
      </div>`;
  }

  function renderReadingAid(item) {
    if (!HINDI_TELUGU_ENABLED || !item.pronunciation || !isVocabularyBank()) return '';
    return `
      <aside class="reading-aid" aria-label="Word pronunciation help">
        <div class="reading-aid-heading">
          <div>
            <h3>Say the word</h3>
            <p>Tap a script to see how the English word sounds.</p>
          </div>
        </div>
        ${renderReadingScriptPicker()}
        ${renderScriptReadingPreview(item.subtopic ?? item.correct_answer ?? 'English word', item.pronunciation)}
        <p class="reading-aid-note">Approximate sound guide only; the English word and meaning stay the same.</p>
      </aside>`;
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
          ? touchInstruction('Tap the part that looks wrong.', t('dragToBox', 'On a computer, you can drag it to the box.'))
          : touchInstruction(t('tapFits', 'Tap the word that fits.'), t('dragToBox', 'On a computer, you can drag it to the box.'));

    app.innerHTML = `
      ${isVocabularyBank() ? renderLangBar() : ''}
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
          ${renderReadingAid(item)}
          <p class="question-label">${escapeHtml(activityLabel(item))}</p>
          <h2 class="question">${escapeHtml(prompt)}</h2>
          <p class="task-instruction">${escapeHtml(instruction)}</p>
          ${state.mode === 'proofreader' ? renderProofreader(item) : renderTileActivity(item)}
          ${renderCoach(item)}
          ${state.statusMessage ? `<p role="status" class="task-instruction">${escapeHtml(state.statusMessage)}</p>` : ''}
          <div id="feedback" aria-live="polite"></div>
          <footer class="activity-footer">
            <button class="text-button" type="button" data-action="hint">💡 ${item.hint_tip ? t('showHint', 'Show a hint') : t('helpMe', 'Help me')}</button>
            <div class="button-row">
              <button class="button button-dark" type="button" data-action="check"> ${t('checkAnswer', 'Check my answer')}</button>
              <button class="button button-primary" type="button" data-action="next" hidden> ${t('next', 'Next one →')}</button>
            </div>
          </footer>
        </div>
      </section>`;

    bindCommonActions(item);
    bindReadingAid();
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
    const label = item.type === 'error_correction' ? t('answerBox', 'Answer box') : t('wordBox', 'Word box');
    return `
      <button class="drop-zone" type="button" data-drop-kind="phrase" aria-label="${label}"><span class="answer-value">${state.phraseAnswer ? escapeHtml(state.phraseAnswer.text) : t('putYourWord', 'Put your word here')}</span></button>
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

  function bindReadingAid(renderCurrent = renderExercise) {
    app.querySelectorAll('[data-reading-script]').forEach((button) => {
      button.addEventListener('click', () => {
        const selectedScript = button.dataset.readingScript;
        if (!readingAid.scripts.some((script) => script.id === selectedScript)) {
          state.statusMessage = 'Please choose one of the available reading scripts.';
          renderCurrent();
          return;
        }
        state.readingScript = selectedScript;
        writeStorage(READING_SCRIPT_KEY, state.readingScript);
        renderCurrent();
      });
    });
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
          <strong> ${t('gotIt', 'You got it! 🌟')}</strong>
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
      feedback.innerHTML = `<div class="feedback-card try-again"><strong> ${t('notQuite', 'Not quite. Try again. 💛')}</strong><p>${escapeHtml(item.hint_tip ?? 'Try another word and check the hints.')}</p></div>`;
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
        <h1> ${t('explorationComplete', 'You finished this game! 🎉')}</h1>
        <p>You earned ${state.sessionScore} stars. You have finished ${bankProgress} games in ${escapeHtml(state.bank.title)}.</p>
        <div class="button-row">
          <button class="button button-dark" type="button" data-action="again"> ${t('playAgain', 'Play again')}</button>
          <button class="button button-quiet" type="button" data-action="home"> ${t('chooseAnother', 'Choose another game')}</button>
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
    if (window.DailyVoice) {
      return window.DailyVoice.speak(String(text).replace(/<[^>]*>/g, ' ').replace(/_+/g, ' blank ').replace(/\s+/g, ' ').trim());
    }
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

  // One delegated handler for the language chips on every screen.
  app.addEventListener('click', (event) => {
    const target = event.target.closest ? event.target : null;
    if (!target) return;
    const rerender = () => {
      if (state.items && state.items.length && state.bank) renderExercise();
      else if (state.bank && state.fullItems && state.fullItems.length) renderTopicPicker();
      else renderHome();
    };
    const script = target.closest('.lang-bar [data-lang-script]');
    if (script) {
      state.readingScript = script.dataset.langScript;
      writeStorage(READING_SCRIPT_KEY, state.readingScript);
      rerender();
      return;
    }
    if (target.closest('.lang-bar [data-lang-scripts-toggle]')) {
      state.scriptPickerOpen = !state.scriptPickerOpen;
      rerender();
      return;
    }
    const chip = target.closest('.lang-bar [data-lang]');
    if (!chip || chip.dataset.lang === currentLang()) return;
    setLang(chip.dataset.lang);
    rerender();
  });
  setLang(currentLang());
  renderHome();
})();
