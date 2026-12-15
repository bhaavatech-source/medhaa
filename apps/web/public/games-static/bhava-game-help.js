// ─────────────────────────────────────────────────────────────────────────────
// bhava-game-help.js — "How to play" cards for every Medhā game
// Loaded automatically by bhava-game-nav.js (no change needed in the games).
//
// Key  = the game's file name without ".html" (lower case).
// goal = ONE plain sentence: what you do and how you win.
// steps = exactly 3 short steps, each [emoji, text]. Write for a 7-year-old:
//         verbs first ("Tap…", "Watch…"), no jargon, no marketing words.
// tip  = optional, one line.
// auto = false → don't pop up on first visit (the game already has its own
//        how-to screen); the "? How to play" button still works.
//
// To add a new game: copy an entry, change the key, keep it to 3 steps.
// ─────────────────────────────────────────────────────────────────────────────
window.BHAVA_GAME_HELP = {

  // ── Games that live in their own folder (added 2026-11-26) ─────────────────
  // Key = the folder name. Big "hub" games: tell the child exactly where to start.
  // Power On lives in power-on/ but is opened by its full file name, so the key
  // is that name rather than the folder. The second key covers power-on/ itself,
  // which redirects to the same page.
  'power_on_v2_—_unified_mission_hub___integration_shell': {
    title: 'Power On',
    goal: 'Travel ten worlds to learn where electricity comes from, then design a city\u2019s power yourself.',
    steps: [
      ['🗺️', 'Pick a world on the map and tap Launch. Start with W01.'],
      ['📖', 'Read the short lesson, then open "Try it" and move the sliders until the target is met.'],
      ['✅', 'Tap "Check yourself" and answer the questions to finish the world.'],
    ],
    tip: 'Every world is open from the start, but they make most sense in order.',
    auto: false,
  },

  // Part 2 of Power On — the extra city activities for worlds 06–10.
  'power_on_v2_—_part_2__worlds_06–10_(smart_city,_blackout_r': {
    title: 'Power On — City Activities',
    goal: 'Try the hands-on city activities that go with worlds 6 to 10 of Power On.',
    steps: [
      ['🏙️', 'Pick the activity for the world you are on.'],
      ['🎛️', 'Change the settings and watch what happens to the city.'],
      ['↩️', 'Tap Back when you are done to return to Power On.'],
    ],
    tip: 'These go with worlds 6 to 10. Finish the lesson there first.',
    auto: false,
  },

  'power-on': {
    title: 'Power On',
    goal: 'Travel ten worlds to learn where electricity comes from, then design a city\u2019s power yourself.',
    steps: [
      ['🗺️', 'Pick a world on the map and tap Launch. Start with W01.'],
      ['📖', 'Read the short lesson, then open "Try it" and move the sliders until the target is met.'],
      ['✅', 'Tap "Check yourself" and answer the questions to finish the world.'],
    ],
    tip: 'Every world is open from the start, but they make most sense in order.',
    auto: false,
  },

  'bhava-smriti': {
    title: 'Medhā-smṛti',
    goal: 'Pick a world and find the matching pairs of picture cards.',
    steps: [
      ['🌍', 'Choose a world you like, e.g. Animal Safari, and tap Play.'],
      ['🃏', 'Tap two cards to turn them over. Same picture? They stay open.'],
      ['🧠', 'Remember where each card was, so you need fewer tries.'],
    ],
    tip: 'Start with Animal Safari or Food Garden. Say the picture names aloud.',
  },
  'focus-flash': {
    title: 'Focus Flash',
    goal: 'Find the target picture among many others before time runs out.',
    steps: [
      ['🔎', 'Choose a mode: "Find the target" or "Watch and tap".'],
      ['🟢', 'Pick Easy, then tap the big Play button.'],
      ['👆', 'Look at the target shown at the top, then tap it as fast as you can.'],
    ],
    tip: 'Move your eyes row by row instead of looking everywhere.',
  },
  'hidden-maths': {
    start: 'Start Exploring',
    title: 'Hidden Maths',
    goal: 'Solve everyday mysteries (like how fast a cricket ball goes) using simple maths.',
    steps: [
      ['🏏', 'Tap Start Exploring and pick a mystery marked EASY.'],
      ['🧪', 'Read the short story, then try each experiment step.'],
      ['✏️', 'Use the formula you discover to answer the final question.'],
    ],
    tip: 'Start with Mystery 001, Cricket Ball Speed. Keep a pencil and paper close by.',
  },
  'know-maths': {
    start: 'Walk the Path',
    title: 'Know Maths',
    goal: 'Learn maths ideas through short conversations, like reading tiny stories.',
    steps: [
      ['🚶', 'Tap "Walk the Path" to start at the first conversation.'],
      ['💬', 'Read each conversation slowly. Tap to go to the next line.'],
      ['✅', 'Try "Take the Challenge" to check what you understood.'],
    ],
    tip: 'One or two conversations a day is enough. Explain it to someone afterwards.',
  },
  'brain-of-all-machines': {
    start: 'Begin Mission',
    title: 'Brain of All Machines',
    goal: 'Every chip in the world has vanished! Learn what chips are and bring machines back to life.',
    steps: [
      ['🚀', 'Tap "Begin Mission: Chip Explorer".'],
      ['📚', 'Go through the chapters in order: History, What Is A Chip, Chip Family…'],
      ['🎯', 'Finish with the Quiz Adventure to see what you learned.'],
    ],
  },
  'secret-of-silicon-game': {
    title: 'Chip Detective',
    goal: 'Discover why tiny silicon chips are the "brain" of every phone, car and computer.',
    steps: [
      ['📱', 'Level 1: tap every device to see what it is made of.'],
      ['➡️', 'When a level is done, tap "Mark Level Complete", then Next.'],
      ['🔓', 'Go level by level. There are 15, from materials to logic gates.'],
    ],
    tip: 'Do 2–3 levels at a time. Each level builds on the one before.',
  },
  'intelligent-machines': {
    start: 'Start the comparison journey',
    title: 'Intelligent Machines',
    goal: 'Find out how engineers copied human abilities (seeing, moving, thinking) to build smart machines.',
    steps: [
      ['🤔', 'Read "What makes a machine intelligent?" and tap "Start the comparison journey".'],
      ['👆', 'Tap each card to see if it is a machine, a basic machine or an intelligent machine.'],
      ['🧭', 'Use Next → to move through the 4 parts. Collect all 27 abilities.'],
    ],
  },
  'bhava-build-device-engineer': {
    start: 'Real Device Anatomy',
    title: 'Device Engineer',
    goal: 'Look inside real phones and laptops, then build your own and test it.',
    steps: [
      ['🔍', 'Start with "Real Device Anatomy" to see every part and what it does.'],
      ['📱', 'Then tap "Build Mobile". Tap a slot and choose a part for it.'],
      ['⚡', 'Test your device. If something fails, read the hint and fix it.'],
    ],
    tip: 'Do Anatomy first. Building is much easier when you know the parts.',
  },
  'drone-build-engineer': {
    start: 'Real Drone Anatomy',
    title: 'Drone Engineer',
    goal: 'Learn the parts of a drone, then build one that can really fly.',
    steps: [
      ['🔍', 'Start with "Real Drone Anatomy" to see where each part goes.'],
      ['⚡', 'Then build the Racing Drone. Add each part the screen asks for.'],
      ['🎯', 'Try the Missions when your drone can fly.'],
    ],
    tip: 'Stuck? Open Learn or Glossary for simple explanations of each word.',
  },
  'rocket-build-engineer': {
    start: 'Real Rocket Anatomy',
    title: 'Rocket Engineer',
    goal: 'Learn how rockets are made, then design one and launch it.',
    steps: [
      ['🔍', 'Start with "Real Rocket Anatomy" to see each part.'],
      ['🚀', 'Then build the Sounding Rocket (the easier one) and launch it.'],
      ['🛠️', 'If the launch fails, read why, change a part and try again.'],
    ],
    tip: 'Try the Orbital Rocket only after a good Sounding Rocket flight.',
  },
  'bhava-tech-build-your-bike': {
    start: 'Cycle Anatomy',
    title: 'Build Cycles',
    goal: 'Understand how a bicycle works, then build and test your own.',
    steps: [
      ['🔍', 'Start with "Cycle Anatomy" to learn each part.'],
      ['🚲', 'Then tap "Build Cycle" and fit the parts together.'],
      ['🛠️', 'Visit Repair Workshop and Challenges when you are ready for more.'],
    ],
    tip: 'Order that works best: Cycle Anatomy → How Cycles Work → Build Cycle.',
  },
  'build-your-car': {
    start: 'Car Anatomy',
    title: 'Car Designer',
    goal: 'Build a car that starts, moves, turns and stops safely, within the budget.',
    steps: [
      ['📘', 'Tap "Car Anatomy" or "Learn Car" first to meet the parts.'],
      ['🔧', 'In Build Car, add every part marked Required.'],
      ['🏁', 'Tap "Run Test". If it fails, read the reason and fix that part.'],
    ],
    tip: 'Level 1 just needs a car that moves. Keep an eye on the budget.',
  },
  'plane-builder': {
    start: 'Level 1: Training Mode',
    title: 'Plane Builder',
    goal: 'Build a plane that flies safely: learn the parts first, then work to a budget.',
    steps: [
      ['🟢', 'Start in Level 1: Training Mode. No budget, just explore the parts.'],
      ['✈️', 'Add parts until the plane is ready, then try a flight.'],
      ['🟡', 'Move to Level 2 (budget) and Level 3 (missions) when Level 1 feels easy.'],
    ],
  },
  'bhava-space-academy': {
    title: 'Medhā Space Academy',
    goal: 'Explore the International Space Station in 3D and learn what each part does.',
    steps: [
      ['🖐️', 'Drag to turn the station. Pinch or scroll to zoom.'],
      ['👆', 'Tap any module to read what it is for.'],
      ['❓', 'Open the Quiz tab to test yourself.'],
    ],
    tip: 'Tap "Learn ISS" for a guided tour first.',
  },
  'life-strategist-starter': {
    title: 'Life Strategist',
    goal: 'Make choices in short real-life stories and see what happens next.',
    steps: [
      ['🎮', 'Tap Play to start the first mission.'],
      ['🤔', 'Read the situation and choose what you would do.'],
      ['🔄', 'See the result of your choice. Think about why it happened.'],
    ],
    tip: 'There is no single "right" answer. Pick what you would really do, then reflect.',
  },
  'devanagari-game': {
    title: 'Akṣarābhyāsaḥ',
    goal: 'Learn to read and write Devanāgarī letters for Hindi and Saṃskṛtam, one station at a time.',
    steps: [
      ['🗺️', 'Start in Journey with the first station: स्वराः (Vowels).'],
      ['⭐', 'Earn at least one star to open the next station.'],
      ['✍️', 'Use Writing to trace letters with your finger.'],
    ],
    tip: 'Listen to each letter, say it aloud, then write it.',
  },
  'nadopaasana': {
        title: 'Nādopāsanā',
    goal: 'Explore Carnatic music: listen to rāgas, keep tāla and practise singing in tune.',
    steps: [
      ['🎼', 'In the Rāga Library, tap a rāga to hear how it sounds.'],
      ['🥁', 'Open Tāla Trainer and clap along, starting at Level 1.'],
      ['🎤', 'Try Śruti Trainer: sing a note and see if you are in tune.'],
    ],
    tip: 'Śruti Trainer needs the microphone. Allow it when asked. Headphones help.',
  },

  // ── Memory ────────────────────────────────────────────────────────────────
  'neuroflash-memory': {
    title: 'Flash Memory',
    goal: 'Some squares will light up one after another. Tap the same squares in the same order.',
    steps: [
      ['👀', 'Watch the squares that flash. Don\'t tap yet.'],
      ['👆', 'When the flashing stops, tap the squares in the same order.'],
      ['📈', 'Get it right and the next pattern is one step longer.'],
    ],
    tip: 'Start with the 3×3 grid. Say the positions quietly to yourself ("top, middle, corner").',
  },
  'memory-match-puzzle': {
    title: 'Memory Match Puzzle',
    goal: 'Find all the pairs of matching cards.',
    steps: [
      ['🃏', 'Tap a card to turn it over. Then tap a second card.'],
      ['✅', 'If the two pictures are the same, they stay open.'],
      ['🔁', 'If not, they turn back. Remember where they were!'],
    ],
    tip: 'Fewer moves = more stars. Easy has 6 pairs.',
  },
  'memory-match-ultimate': {
    title: 'Memory Match Ultimate',
    goal: 'Find all the matching pairs before the timer runs out.',
    steps: [
      ['🐣', 'Pick a level and a theme, then press Play.'],
      ['🃏', 'Tap two cards. Same picture? They stay open.'],
      ['⏳', 'Different? They flip back. Remember them and finish before time is up.'],
    ],
  },
  'memory-zoo-puzzle': {
    title: 'Memory Zoo Puzzle',
    goal: 'Find all the matching animal pairs.',
    steps: [
      ['😊', 'Choose Easy, Medium or Hard, then press Play.'],
      ['🐶', 'Tap two cards to turn them over.'],
      ['🦁', 'Same animal? They stay open. Find them all to win.'],
    ],
  },

  // ── Focus & attention ─────────────────────────────────────────────────────
  'focus-under-distraction': {
    title: 'Focus Under Distraction',
    goal: 'Look at the target card at the top. Tap the ONE card below that matches it exactly.',
    steps: [
      ['🎯', 'Study the target card: shape, colour, mark, rings, pattern and turn.'],
      ['🔍', 'Most cards below are nearly the same — only one matches in every way.'],
      ['🙈', 'Ignore the flashing and moving things. They are there to trick you.'],
    ],
    auto: false,
  },
  'visual-difference-detector': {
    title: 'Focus Flow',
    goal: 'Two pictures look the same — but some things changed. Find them all.',
    steps: [
      ['👀', 'Look at the Original and the Changed picture.'],
      ['👆', 'Tap anything that is different.'],
      ['✅', 'A green tick shows each change you found. Find them all before time ends.'],
    ],
    auto: false,
  },
  'dharana-arena': {
    title: 'Dhāraṇā Arena',
    goal: 'A focus journey: 4 worlds, 16 short levels. Earn stars to unlock the next level.',
    steps: [
      ['🗺️', 'Pick your age, then tap the glowing level on the map.'],
      ['👆', 'Tap levels: tap only when a target appears. Waiting for the rest also earns points.'],
      ['🎨', 'Match levels: pick the shape on the left and the colour on the right.'],
    ],
    tip: 'Being correct matters more than being fast.',
  },
  'calm-zone': {
    title: 'Calm Zone',
    goal: 'A quiet place to relax. Pick an activity and follow along — there is no losing here.',
    steps: [
      ['🧘', 'Meditate: choose a time and listen to the voice, or breathe with the glowing ball.'],
      ['🫧', 'Burst It: pop the bubbles to let off steam.'],
      ['✨', 'Focus Zone: draw and play with light and colour.'],
    ],
  },
  'brain-garden': {
    title: 'Brain Garden',
    goal: 'Five short brain games. Play any of them and collect stars.',
    steps: [
      ['🌸', 'Scroll down and press "Play now" on any game.'],
      ['📖', 'Each game shows one line telling you what to do — read it first.'],
      ['⭐', 'Every correct answer grows your garden with stars.'],
    ],
  },

  // ── Logic & IQ ────────────────────────────────────────────────────────────
  'logic-game': {
    title: 'Logic Game',
    goal: 'Turn the mirrors so the light beam reaches the glowing target.',
    steps: [
      ['🪞', 'Tap a mirror to turn it a quarter turn.'],
      ['🔦', 'Watch how the beam bounces off each mirror.'],
      ['🎯', 'When the beam hits the target, you win. Fewer taps = more stars.'],
    ],
  },
  'mental-rotation-game': {
    title: 'Mind Rotation',
    goal: 'Imagine the shape turning. Pick the answer that is the same shape, just turned.',
    steps: [
      ['🔍', 'Look at the Original shape and how much it should turn.'],
      ['🌀', 'Picture it turning in your head.'],
      ['👆', 'Tap the matching answer before the timer ends.'],
    ],
    tip: 'Watch out — some answers are flipped like in a mirror. Those are wrong.',
  },
  'bhava-math-grid': {
    title: 'Apt Number',
    goal: 'Fill the grid with numbers so every row and column adds up to its total.',
    steps: [
      ['🔢', 'Tap an empty box and type a number.'],
      ['➕', 'Each row and column must add up to the number shown at its end.'],
      ['☝️', 'Use each number only once. Press Check to see if you are right.'],
    ],
    tip: 'Stuck? Press Hint.',
  },
  'iq-test-level-3': {
    title: 'IQ Test',
    goal: '20 picture puzzles. In each one, find what comes next in the pattern.',
    steps: [
      ['🧩', 'Look at the pattern of shapes. What changes each time?'],
      ['👆', 'Tap the answer that continues the pattern.'],
      ['⏱️', 'You have 5 minutes for all 20. Skip hard ones and come back.'],
    ],
  },
  'mindscape-pro': {
    title: 'MindScape Pro',
    goal: 'Answer 10 thinking puzzles: patterns, odd one out, and "what if" questions.',
    steps: [
      ['🔍', 'Pick a puzzle type and a level, then press Start.'],
      ['🤔', 'Read the question and tap the best answer.'],
      ['⏱️', 'Answer within 30 seconds to keep your streak.'],
    ],
  },
  'mindspark-iq': {
    title: 'MindSpark IQ',
    goal: 'A short brain check with different kinds of puzzles.',
    steps: [
      ['📖', 'Each round starts with one line telling you what to do — read it first.'],
      ['🔢', 'Examples: remember flashing numbers, find the next in a pattern, solve sums.'],
      ['🎨', 'In the colour round, tap the COLOUR of the word, not what the word says.'],
    ],
  },
  'neuro-ascend-iq': {
    title: 'Neuro Ascend IQ',
    goal: 'Pick a puzzle type and solve the questions to climb 5 levels.',
    steps: [
      ['🗂️', 'Choose a category, for example Number Sequences.'],
      ['🎚️', 'Choose a difficulty and start.'],
      ['👆', 'Tap the answer that fits the rule.'],
    ],
  },
  'neurospark': {
    title: 'NeuroSpark',
    goal: 'Three levels of puzzles. Find the missing piece or the next item.',
    steps: [
      ['🔷', 'Start with Level 1: find the missing picture in the 3×3 grid.'],
      ['👆', 'Tap the answer before the timer runs out.'],
      ['⚡', 'Finish a level to unlock the next one.'],
    ],
  },
  'brain-quest': {
    title: 'Brain Quest',
    goal: 'A quiz game. Answer as many questions right as you can before time runs out.',
    steps: [
      ['🗂️', 'Pick a category, for example Math or Science.'],
      ['🟢', 'Pick Easy, Medium or Hard.'],
      ['👆', 'Tap the right answer. Right answers in a row give bonus points.'],
    ],
  },

  // ── Maths & science ───────────────────────────────────────────────────────
  'math-blitz': {
    title: 'Math Blitz',
    goal: 'Answer maths questions quickly. You have 3 lives — try not to lose them!',
    steps: [
      ['🔢', 'Tap a topic, for example Algebra or Percentages.'],
      ['🚀', 'Press Start. Each question has a timer.'],
      ['👆', 'Tap the right answer. Wrong answers cost a heart ❤️.'],
    ],
    tip: 'New here? Pick "Mixed Blitz" on Medium with 5 questions.',
  },
  'number-garden-quest': {
    title: 'Number Garden',
    goal: 'Pick the right number to make a flower bloom.',
    steps: [
      ['➕', 'Choose a topic (or Mix All) and a level.'],
      ['🌱', 'Read the sum and tap the right answer from the 3 choices.'],
      ['🌸', 'Every right answer makes a flower bloom.'],
    ],
    tip: 'Forgot a rule? Press "Reference".',
  },
  'percentile-game': {
    title: 'Percentile',
    goal: 'Answer questions about percentages.',
    steps: [
      ['🎯', 'Choose a mode. Classic is the easiest place to start.'],
      ['📊', 'Read the question or look at the chart.'],
      ['👆', 'Tap the right answer. Wrong answers show you the steps to solve it.'],
    ],
  },
  'motorcycle-one-workshop': {
    title: 'Motorcycle Workshop',
    goal: 'Build a working motorcycle by putting every part in the right place.',
    steps: [
      ['🏍️', 'Choose a bike, for example the Sport motorcycle.'],
      ['🔧', 'Pick a part from the Parts Tray and place it next to its name.'],
      ['✅', 'Press Check, then Road test to see if your bike works.'],
    ],
    tip: 'This one is easier on a tablet or computer.',
  },

  // ── Language ──────────────────────────────────────────────────────────────
  'grammar-pro': {
    title: 'Daily English',
    goal: 'Play with words, make sentences and fix mistakes in stories.',
    steps: [
      ['🧭', 'Pick a game.'],
      ['🧩', 'Move words or tap them to fill a gap or make a sentence.'],
      ['🕵️', 'Find the mistakes in a story and put each fix in its gap.'],
    ],
    tip: 'Tap Read aloud whenever you want to hear a question.',
  },
  'know-maths-grammar': {
    title: 'English Grammar Lab',
    goal: 'Learn how English words and sentences work, then test yourself in the quiz.',
    steps: [
      ['📖', 'Pick a module at the top, for example Parts of Speech.'],
      ['👆', 'Read the short explanation and try the examples.'],
      ['📝', 'Finish with the Grammar Quiz to see how much you remember.'],
    ],
  },
  // ── Added 2026-11-26: games for ages 5–10 ─────────────────────────────────
  'pattern-pals': {
    title: 'Pattern Pals',
    goal: 'Look carefully and find the right picture. Tap 🔊 to hear the question.',
    steps: [
      ['🔁', 'What comes next? Look at the row and tap the picture that fits.'],
      ['🙅', 'Odd one out: tap the picture that does not belong.'],
      ['📦', 'Sorting: tap the right box for each picture.'],
    ],
    tip: 'Then try 🎨 Make your own pattern, and test a friend with it!',
  },
  'number-bazaar': {
    title: 'Number Bazaar',
    goal: 'Answer 12 maths questions to help the shopkeepers.',
    steps: [
      ['🎲', 'Pick "Mix of all", or one topic you want to practise.'],
      ['👆', 'Tap the right answer. If it is wrong, try again.'],
      ['💡', 'Read why the answer is right, then press Next.'],
    ],
  },
  'little-scientist': {
    title: 'Little Scientist',
    goal: 'Put each picture in the right box and learn a science fact.',
    steps: [
      ['👀', 'Look at the picture and listen to the question.'],
      ['📦', 'Tap the box where it belongs.'],
      ['💡', 'Read (or listen to) the fact before the next picture.'],
    ],
  },
  'junior-brain-check': {
    title: 'Junior Brain Check',
    goal: 'Four quick games, about 6 minutes. There is no pass or fail.',
    steps: [
      ['🧠', 'Remember pictures and tap them in the same order.'],
      ['🐞', 'Tap the box only when you see the ladybird.'],
      ['🧩', 'Find what comes next, then say SAME or DIFFERENT as fast as you can.'],
    ],
    auto: false,
  },
  'telugu-script-game': {
    title: 'Telugu Script',
    goal: 'Learn Telugu letters step by step with cards and small games.',
    steps: [
      ['📚', 'Start with Vowels and look at the Flashcards. Tap a card to hear it.'],
      ['🎯', 'Then try the Quiz: hear or see a letter and pick the right one.'],
      ['🔗', 'Move on to Match and Word Build when you feel ready.'],
    ],
  },
  'bhava_tech_likhwell': {
    title: 'Likhwell',
    goal: 'Practise writing letters by tracing over the guide lines.',
    steps: [
      ['✏️', 'Choose what to practise, for example lowercase letters.'],
      ['👆', 'Trace the letter with your finger or a stylus, staying inside the lines.'],
      ['✅', 'Press Submit to see how neat it was.'],
    ],
    tip: 'A stylus or pen-tablet feels most like real writing.',
  },
  'imaginia-quest': {
    title: 'Imaginia Quest',
    goal: 'Use your imagination to pick the best answer and collect 3 keys.',
    steps: [
      ['🔍', 'Read the story clue in each scene.'],
      ['👆', 'Tap the best answer. Each right answer earns a key 🗝️.'],
      ['🚪', 'Collect 3 keys to open the door and face the boss.'],
    ],
    auto: false,
    tip: 'Try ✍️ Story Maker too: build your own story and save it.',
  },
  'medha_read_anybook_in-3hrs': {
    title: 'Medhā Reading Quest',
    goal: 'A tool that helps you read any book and remember it better.',
    steps: [
      ['📖', 'Pick the size of your book (50, 150 or 300 pages).'],
      ['🗺️', 'Follow the steps: Map the book, Explore it, Recall, then Review.'],
      ['📅', 'Come back on later days to review — that is how memory sticks.'],
    ],
  },

  // ── Feelings & life skills ────────────────────────────────────────────────
  'good-habits': {
    title: 'Good Habits',
    goal: 'Each question shows a situation. Pick the GOOD habit.',
    steps: [
      ['▶️', 'Press Play.'],
      ['🦷', 'Read the question, for example "What should you do?"'],
      ['👆', 'Tap the picture that shows the good habit.'],
    ],
  },
  'heart-heroes': {
    title: 'Heart Heroes',
    goal: 'Short stories about other children. Choose the kind thing to do.',
    steps: [
      ['📖', 'Read (or listen to) what is happening in the story.'],
      ['💭', 'Think: how is the other child feeling?'],
      ['💖', 'Tap the kindest choice and see what happens next.'],
    ],
  },
  'empathy-quest': {
    title: 'Empathy Quest',
    goal: 'Read a short situation, find the hidden feeling, then pick the kindest response.',
    steps: [
      ['🕵️', 'Read the clues: what happened, and how the person looks.'],
      ['💭', 'Pick the feeling you think they have.'],
      ['💡', 'Pick the kindest thing to do. You have 4 hearts.'],
    ],
  },
  'day-hero-game': {
    title: 'Day Hero',
    goal: 'Help the hero get through a whole day by making good choices.',
    steps: [
      ['⏰', 'Each scene is a moment in the day, like the alarm ringing.'],
      ['👆', 'Tap what the hero should do.'],
      ['⭐', 'Good choices give a good day and stars. Bad choices show what goes wrong.'],
    ],
  },
  'day-super-hero': {
    title: 'Day Super Hero',
    goal: '15 quick picture challenges about your day. Pick the best choice each time.',
    steps: [
      ['▶️', 'Press Play.'],
      ['👀', 'Look at the picture and the question.'],
      ['👆', 'Tap the best answer — the next one starts by itself.'],
    ],
  },
  'ready-for-the-world': {
    title: 'Ready for the World',
    goal: 'Help a child get ready for school and the day — neat, confident and on time.',
    steps: [
      ['🧒', 'Choose Junior (6–10) or Teen (11–17), then Start mission.'],
      ['✨', 'Tap the glowing activity, then pick the best option.'],
      ['📅', 'Finish all activities to see how the day went, then go to the next day.'],
    ],
  },
  'planet-guardians': {
    title: 'Planet Guardians',
    goal: 'Help animals and nature by making smart choices. Keep Earth healthy!',
    steps: [
      ['🌍', 'Press Start Adventure and read about why nature matters.'],
      ['🦉', 'In each scene, read the problem and tap what you would do.'],
      ['💚', 'Good choices raise Earth Health. Finish all 3 levels.'],
    ],
  },
  'soccomm-enhanced': {
    title: 'Me & Society',
    goal: 'Real-life situations at school and outside. Choose what you would say.',
    steps: [
      ['🏫', 'Open the menu ☰ and pick a place, for example School.'],
      ['💬', 'Read what the other person says.'],
      ['📊', 'Tap your reply. Calm, respectful replies raise your Social Score.'],
    ],
  },
  'finlife-india-quest-enhanced': {
    title: 'Fin Smart',
    goal: 'Follow Arjun\'s story and learn how to handle money safely.',
    steps: [
      ['📚', 'Choose a chapter.'],
      ['📖', 'Read the short story and the simple explanation.'],
      ['✅', 'Answer the quiz at the end to earn coins and raise your score.'],
    ],
  },
  'nagarikx-enhanced': {
    title: 'Future Citizen',
    goal: 'Learn your rights as a citizen: voting, ID cards, police, school and more.',
    steps: [
      ['🗺️', 'Tap a block to see its topics.'],
      ['📇', 'Tap a card to read what it means and what to do.'],
      ['✅', 'Answer the quick question to score points and earn your certificate.'],
    ],
  },
  'career-adventure': {
    title: 'Career Adventure',
    goal: 'Explore careers after 10th, after 12th, and after graduation.',
    steps: [
      ['🧠', 'Tap the thinking style that sounds most like you.'],
      ['🗺️', 'Choose a stage, for example After 10th.'],
      ['📂', 'Tap a career to read about it, and save the ones you like.'],
    ],
  },
  'google-search-lab-deep-v2': {
    title: 'Know Google Lab',
    goal: 'Learn how the internet and Google search work, one chapter at a time.',
    steps: [
      ['📖', 'Start with Chapter 1 and read the short explanation.'],
      ['👆', 'Do the small activity in each chapter (tap the parts to try them).'],
      ['🏆', 'Take the quiz in the Quiz Vault to test what you learned.'],
    ],
  },

  // ── Assessments ───────────────────────────────────────────────────────────
  'bcs-lite-v3': {
    title: 'My Medhā',
    goal: 'A short set of activities that shows how your memory, attention and focus are doing. It is not a test you can fail.',
    steps: [
      ['📋', 'Fill in your details (or ask a grown-up to help).'],
      ['📖', 'Each activity starts with one line telling you what to do.'],
      ['🧘', 'Take your time and do your best — then see your report.'],
    ],
  },
};

// ── Hindi and Telugu versions of the cards (added 2026-11-26) ─────────────
// Machine-assisted first draft: please have a native speaker review.
// Game and button names stay in English because the games show them in English.
(function (T) {
  var H = window.BHAVA_GAME_HELP || {};
  Object.keys(T).forEach(function (k) { if (H[k]) { H[k].hi = T[k].hi; H[k].te = T[k].te; } });
})({
 "bhava-smriti": {
  "hi": {
   "goal": "एक दुनिया चुनो और एक जैसे चित्र-कार्ड के जोड़े ढूँढो।",
   "steps": [
    "अपनी पसंद की दुनिया चुनो, जैसे Animal Safari, और \"Play\" दबाओ।",
    "दो कार्ड छूकर पलटो। चित्र एक जैसा है? तो वे खुले रहेंगे।",
    "याद रखो कौन-सा कार्ड कहाँ था, ताकि कम कोशिश लगे।"
   ],
   "tip": "Animal Safari या Food Garden से शुरू करो। चित्र का नाम ज़ोर से बोलो।"
  },
  "te": {
   "goal": "ఒక ప్రపంచాన్ని ఎంచుకుని, ఒకేలా ఉన్న బొమ్మ కార్డుల జతలను కనుగొను.",
   "steps": [
    "నీకు నచ్చిన ప్రపంచాన్ని ఎంచుకో, ఉదా: Animal Safari, తర్వాత \"Play\" నొక్కు.",
    "రెండు కార్డులను తాకి తిప్పు. బొమ్మ ఒకటేనా? అవి తెరిచే ఉంటాయి.",
    "ఏ కార్డు ఎక్కడ ఉందో గుర్తుంచుకో, అప్పుడు తక్కువ ప్రయత్నాలు చాలు."
   ],
   "tip": "Animal Safari లేదా Food Garden తో మొదలుపెట్టు. బొమ్మ పేరు గట్టిగా చెప్పు."
  }
 },
 "focus-flash": {
  "hi": {
   "goal": "समय खत्म होने से पहले बहुत-से चित्रों में से सही चित्र ढूँढो।",
   "steps": [
    "एक मोड चुनो: \"Find the target\" या \"Watch and tap\"।",
    "Easy चुनो, फिर बड़ा \"Play\" बटन दबाओ।",
    "ऊपर दिखाया गया चित्र देखो, फिर उसे जितनी जल्दी हो सके छुओ।"
   ],
   "tip": "हर तरफ़ देखने के बजाय एक-एक पंक्ति देखो।"
  },
  "te": {
   "goal": "సమయం అయిపోయేలోపు చాలా బొమ్మల్లో సరైన బొమ్మను కనుగొను.",
   "steps": [
    "ఒక మోడ్ ఎంచుకో: \"Find the target\" లేదా \"Watch and tap\".",
    "Easy ఎంచుకుని, పెద్ద \"Play\" బటన్ నొక్కు.",
    "పైన చూపిన బొమ్మను చూసి, దాన్ని వీలైనంత వేగంగా తాకు."
   ],
   "tip": "అన్ని చోట్లా చూడకుండా, ఒక్కో వరుసను చూడు."
  }
 },
 "hidden-maths": {
  "hi": {
   "goal": "आसान गणित से रोज़ की पहेलियाँ सुलझाओ (जैसे क्रिकेट बॉल कितनी तेज़ चलती है)।",
   "steps": [
    "\"Start Exploring\" दबाओ और EASY वाली पहेली चुनो।",
    "छोटी कहानी पढ़ो, फिर हर प्रयोग करके देखो।",
    "जो सूत्र मिले, उससे आख़िरी सवाल का जवाब दो।"
   ],
   "tip": "Mystery 001, Cricket Ball Speed से शुरू करो। पास में पेंसिल-कागज़ रखो।"
  },
  "te": {
   "goal": "సులభమైన గణితంతో రోజువారీ రహస్యాలను ఛేదించు (ఉదా: క్రికెట్ బంతి ఎంత వేగంగా వెళ్తుంది).",
   "steps": [
    "\"Start Exploring\" నొక్కి, EASY అని ఉన్న రహస్యాన్ని ఎంచుకో.",
    "చిన్న కథ చదివి, ప్రతి ప్రయోగాన్ని చేసి చూడు.",
    "నువ్వు కనుగొన్న సూత్రంతో చివరి ప్రశ్నకు జవాబు చెప్పు."
   ],
   "tip": "Mystery 001, Cricket Ball Speed తో మొదలుపెట్టు. పెన్సిల్, కాగితం దగ్గర ఉంచుకో."
  }
 },
 "know-maths": {
  "hi": {
   "goal": "छोटी-छोटी बातचीत से गणित के विचार सीखो, जैसे छोटी कहानियाँ पढ़ना।",
   "steps": [
    "पहली बातचीत शुरू करने के लिए \"Walk the Path\" दबाओ।",
    "हर बातचीत धीरे-धीरे पढ़ो। अगली लाइन के लिए छुओ।",
    "जो समझा, उसे जाँचने के लिए \"Take the Challenge\" करो।"
   ],
   "tip": "दिन में एक-दो बातचीत काफ़ी हैं। बाद में किसी को समझाओ।"
  },
  "te": {
   "goal": "చిన్న సంభాషణల ద్వారా గణిత ఆలోచనలు నేర్చుకో, చిన్న కథలు చదివినట్లు.",
   "steps": [
    "మొదటి సంభాషణ మొదలుపెట్టడానికి \"Walk the Path\" నొక్కు.",
    "ప్రతి సంభాషణను నెమ్మదిగా చదువు. తర్వాతి లైన్ కోసం తాకు.",
    "నువ్వు అర్థం చేసుకున్నది చూసుకోవడానికి \"Take the Challenge\" చేయి."
   ],
   "tip": "రోజుకు ఒకటి రెండు సంభాషణలు చాలు. తర్వాత ఎవరికైనా వివరించు."
  }
 },
 "brain-of-all-machines": {
  "hi": {
   "goal": "दुनिया की सारी चिप गायब हो गई हैं! जानो चिप क्या होती है और मशीनों को फिर से चालू करो।",
   "steps": [
    "\"Begin Mission: Chip Explorer\" दबाओ।",
    "अध्याय क्रम से करो: History, What Is A Chip, Chip Family…",
    "आख़िर में Quiz Adventure करके देखो कि क्या सीखा।"
   ]
  },
  "te": {
   "goal": "ప్రపంచంలోని చిప్‌లన్నీ మాయమయ్యాయి! చిప్ అంటే ఏమిటో తెలుసుకుని, యంత్రాలకు మళ్ళీ ప్రాణం పోయి.",
   "steps": [
    "\"Begin Mission: Chip Explorer\" నొక్కు.",
    "అధ్యాయాలను వరుసగా చేయి: History, What Is A Chip, Chip Family…",
    "చివరగా Quiz Adventure చేసి, ఏం నేర్చుకున్నావో చూడు."
   ]
  }
 },
 "secret-of-silicon-game": {
  "hi": {
   "goal": "जानो कि छोटी सिलिकॉन चिप हर फ़ोन, कार और कंप्यूटर का \"दिमाग\" क्यों है।",
   "steps": [
    "Level 1: हर उपकरण को छूकर देखो कि वह किससे बना है।",
    "लेवल पूरा होने पर \"Mark Level Complete\" और फिर Next दबाओ।",
    "एक-एक लेवल करो। कुल 15 लेवल हैं।"
   ],
   "tip": "एक बार में 2–3 लेवल करो। हर लेवल पिछले वाले पर बनता है।"
  },
  "te": {
   "goal": "చిన్న సిలికాన్ చిప్ ప్రతి ఫోన్, కారు, కంప్యూటర్‌కు \"మెదడు\" ఎందుకో తెలుసుకో.",
   "steps": [
    "Level 1: ప్రతి పరికరాన్ని తాకి, అది దేనితో తయారైందో చూడు.",
    "లెవెల్ పూర్తయ్యాక \"Mark Level Complete\", తర్వాత Next నొక్కు.",
    "ఒక్కో లెవెల్ చేయి. మొత్తం 15 లెవెల్స్ ఉన్నాయి."
   ],
   "tip": "ఒకసారికి 2–3 లెవెల్స్ చేయి. ప్రతి లెవెల్ ముందుదాని మీద ఆధారపడుతుంది."
  }
 },
 "intelligent-machines": {
  "hi": {
   "goal": "जानो कि इंजीनियरों ने इंसान की क्षमताएँ (देखना, चलना, सोचना) कॉपी करके स्मार्ट मशीनें कैसे बनाईं।",
   "steps": [
    "\"What makes a machine intelligent?\" पढ़ो और \"Start the comparison journey\" दबाओ।",
    "हर कार्ड छूकर देखो: मशीन, साधारण मशीन या बुद्धिमान मशीन।",
    "Next → से 4 भागों में आगे बढ़ो। सभी 27 क्षमताएँ इकट्ठा करो।"
   ]
  },
  "te": {
   "goal": "ఇంజనీర్లు మనిషి సామర్థ్యాలను (చూడటం, కదలటం, ఆలోచించటం) అనుకరించి తెలివైన యంత్రాలను ఎలా చేశారో తెలుసుకో.",
   "steps": [
    "\"What makes a machine intelligent?\" చదివి \"Start the comparison journey\" నొక్కు.",
    "ప్రతి కార్డును తాకి చూడు: యంత్రమా, సాధారణ యంత్రమా, తెలివైన యంత్రమా.",
    "Next → తో 4 భాగాల్లో ముందుకు వెళ్ళు. 27 సామర్థ్యాలన్నీ సేకరించు."
   ]
  }
 },
 "bhava-build-device-engineer": {
  "hi": {
   "goal": "असली फ़ोन और लैपटॉप के अंदर देखो, फिर अपना बनाकर जाँचो।",
   "steps": [
    "\"Real Device Anatomy\" से शुरू करो: हर पुर्ज़ा और उसका काम देखो।",
    "फिर \"Build Mobile\" दबाओ। किसी खाने पर टैप करो और उसके लिए पुर्ज़ा चुनो।",
    "अपना उपकरण जाँचो। कुछ गलत हो तो संकेत पढ़कर ठीक करो।"
   ],
   "tip": "पहले Anatomy करो। पुर्ज़े पता हों तो बनाना बहुत आसान है।"
  },
  "te": {
   "goal": "నిజమైన ఫోన్లు, ల్యాప్‌టాప్‌ల లోపల చూసి, తర్వాత నీదే ఒకటి తయారుచేసి పరీక్షించు.",
   "steps": [
    "\"Real Device Anatomy\" తో మొదలుపెట్టు: ప్రతి భాగం, దాని పని చూడు.",
    "తర్వాత \"Build Mobile\" నొక్కు. ఒక ఖాళీ చోటుని నొక్కి, దానికి సరిపోయే భాగం ఎంచుకో.",
    "నీ పరికరాన్ని పరీక్షించు. ఏదైనా తప్పితే సూచన చదివి సరిచేయి."
   ],
   "tip": "ముందు Anatomy చేయి. భాగాలు తెలిస్తే తయారుచేయడం చాలా సులభం."
  }
 },
 "drone-build-engineer": {
  "hi": {
   "goal": "ड्रोन के पुर्ज़े सीखो, फिर ऐसा ड्रोन बनाओ जो सच में उड़ सके।",
   "steps": [
    "\"Real Drone Anatomy\" से शुरू करो: देखो हर पुर्ज़ा कहाँ लगता है।",
    "फिर Racing Drone बनाओ। स्क्रीन जो पुर्ज़ा माँगे, वह लगाओ।",
    "ड्रोन उड़ने लगे तो Missions आज़माओ।"
   ],
   "tip": "अटक गए? हर शब्द का आसान मतलब Learn या Glossary में देखो।"
  },
  "te": {
   "goal": "డ్రోన్ భాగాలు నేర్చుకుని, నిజంగా ఎగరగల డ్రోన్ తయారుచేయి.",
   "steps": [
    "\"Real Drone Anatomy\" తో మొదలుపెట్టు: ప్రతి భాగం ఎక్కడ పెడతారో చూడు.",
    "తర్వాత Racing Drone తయారుచేయి. స్క్రీన్ అడిగిన ప్రతి భాగాన్ని పెట్టు.",
    "నీ డ్రోన్ ఎగిరాక Missions ప్రయత్నించు."
   ],
   "tip": "ఇరుక్కుపోయావా? ప్రతి పదానికి సులభమైన అర్థం Learn లేదా Glossary లో చూడు."
  }
 },
 "rocket-build-engineer": {
  "hi": {
   "goal": "जानो रॉकेट कैसे बनते हैं, फिर एक डिज़ाइन करके लॉन्च करो।",
   "steps": [
    "\"Real Rocket Anatomy\" से हर पुर्ज़ा देखो।",
    "फिर Sounding Rocket (आसान वाला) बनाकर लॉन्च करो।",
    "लॉन्च फ़ेल हो तो कारण पढ़ो, पुर्ज़ा बदलो और फिर कोशिश करो।"
   ],
   "tip": "अच्छी Sounding Rocket उड़ान के बाद ही Orbital Rocket आज़माओ।"
  },
  "te": {
   "goal": "రాకెట్లు ఎలా తయారవుతాయో తెలుసుకుని, ఒకటి డిజైన్ చేసి ప్రయోగించు.",
   "steps": [
    "\"Real Rocket Anatomy\" తో ప్రతి భాగం చూడు.",
    "తర్వాత Sounding Rocket (సులభమైనది) తయారుచేసి ప్రయోగించు.",
    "ప్రయోగం విఫలమైతే కారణం చదివి, భాగం మార్చి మళ్ళీ ప్రయత్నించు."
   ],
   "tip": "మంచి Sounding Rocket ప్రయోగం తర్వాతే Orbital Rocket ప్రయత్నించు."
  }
 },
 "bhava-tech-build-your-bike": {
  "hi": {
   "goal": "साइकिल कैसे चलती है समझो, फिर अपनी साइकिल बनाकर जाँचो।",
   "steps": [
    "\"Cycle Anatomy\" से हर पुर्ज़ा सीखो।",
    "फिर \"Build Cycle\" दबाकर पुर्ज़े जोड़ो।",
    "और सीखना हो तो Repair Workshop और Challenges में जाओ।"
   ],
   "tip": "सबसे अच्छा क्रम: Cycle Anatomy → How Cycles Work → Build Cycle।"
  },
  "te": {
   "goal": "సైకిల్ ఎలా పనిచేస్తుందో అర్థం చేసుకుని, నీ సైకిల్ తయారుచేసి పరీక్షించు.",
   "steps": [
    "\"Cycle Anatomy\" తో ప్రతి భాగం నేర్చుకో.",
    "తర్వాత \"Build Cycle\" నొక్కి భాగాలను జోడించు.",
    "ఇంకా నేర్చుకోవాలంటే Repair Workshop, Challenges కు వెళ్ళు."
   ],
   "tip": "మంచి క్రమం: Cycle Anatomy → How Cycles Work → Build Cycle."
  }
 },
 "build-your-car": {
  "hi": {
   "goal": "बजट के अंदर ऐसी कार बनाओ जो चालू हो, चले, मुड़े और सुरक्षित रुके।",
   "steps": [
    "पहले \"Car Anatomy\" या \"Learn Car\" से पुर्ज़े जानो।",
    "Build Car में हर \"Required\" पुर्ज़ा लगाओ।",
    "\"Run Test\" दबाओ। फ़ेल हो तो कारण पढ़कर वह पुर्ज़ा ठीक करो।"
   ],
   "tip": "Level 1 में बस चलने वाली कार चाहिए। बजट पर नज़र रखो।"
  },
  "te": {
   "goal": "బడ్జెట్‌లోనే మొదలయ్యే, కదిలే, తిరిగే, సురక్షితంగా ఆగే కారు తయారుచేయి.",
   "steps": [
    "ముందు \"Car Anatomy\" లేదా \"Learn Car\" తో భాగాలు తెలుసుకో.",
    "Build Car లో \"Required\" అని ఉన్న ప్రతి భాగం పెట్టు.",
    "\"Run Test\" నొక్కు. విఫలమైతే కారణం చదివి ఆ భాగాన్ని సరిచేయి."
   ],
   "tip": "Level 1 లో కదిలే కారు చాలు. బడ్జెట్ మీద దృష్టి పెట్టు."
  }
 },
 "plane-builder": {
  "hi": {
   "goal": "सुरक्षित उड़ने वाला विमान बनाओ: पहले पुर्ज़े सीखो, फिर बजट में बनाओ।",
   "steps": [
    "Level 1: Training Mode से शुरू करो। कोई बजट नहीं, बस पुर्ज़े देखो।",
    "विमान तैयार होने तक पुर्ज़े लगाओ, फिर उड़ान आज़माओ।",
    "Level 1 आसान लगे तो Level 2 (बजट) और Level 3 (मिशन) करो।"
   ]
  },
  "te": {
   "goal": "సురక్షితంగా ఎగిరే విమానం తయారుచేయి: ముందు భాగాలు నేర్చుకో, తర్వాత బడ్జెట్‌లో చేయి.",
   "steps": [
    "Level 1: Training Mode తో మొదలుపెట్టు. బడ్జెట్ లేదు, భాగాలు చూడు.",
    "విమానం సిద్ధమయ్యే వరకు భాగాలు పెట్టి, ఎగరవేసి చూడు.",
    "Level 1 సులభమైతే Level 2 (బడ్జెట్), Level 3 (మిషన్లు) చేయి."
   ]
  }
 },
 "bhava-space-academy": {
  "hi": {
   "goal": "अंतरराष्ट्रीय अंतरिक्ष स्टेशन को 3D में देखो और जानो हर हिस्सा क्या करता है।",
   "steps": [
    "स्टेशन घुमाने के लिए खींचो। ज़ूम के लिए दो उँगलियों से फैलाओ।",
    "कोई भी मॉड्यूल छूकर पढ़ो कि वह किस काम का है।",
    "ख़ुद को जाँचने के लिए Quiz टैब खोलो।"
   ],
   "tip": "पहले \"Learn ISS\" से गाइडेड टूर लो।"
  },
  "te": {
   "goal": "అంతర్జాతీయ అంతరిక్ష కేంద్రాన్ని 3D లో చూసి, ప్రతి భాగం ఏం చేస్తుందో తెలుసుకో.",
   "steps": [
    "కేంద్రాన్ని తిప్పడానికి లాగు. జూమ్ కోసం రెండు వేళ్ళతో వెడల్పు చేయి.",
    "ఏ మాడ్యూల్‌నైనా తాకి, అది దేనికో చదువు.",
    "నిన్ను నువ్వు పరీక్షించుకోవడానికి Quiz ట్యాబ్ తెరువు."
   ],
   "tip": "ముందు \"Learn ISS\" తో గైడెడ్ టూర్ చూడు."
  }
 },
 "life-strategist-starter": {
  "hi": {
   "goal": "असली ज़िंदगी की छोटी कहानियों में फ़ैसले लो और देखो आगे क्या होता है।",
   "steps": [
    "पहला मिशन शुरू करने के लिए \"Play\" दबाओ।",
    "स्थिति पढ़ो और चुनो कि तुम क्या करते।",
    "अपने फ़ैसले का नतीजा देखो। सोचो ऐसा क्यों हुआ।"
   ],
   "tip": "कोई एक \"सही\" जवाब नहीं है। जो सच में करते, वह चुनो, फिर सोचो।"
  },
  "te": {
   "goal": "నిజ జీవితపు చిన్న కథల్లో నిర్ణయాలు తీసుకుని, తర్వాత ఏం జరుగుతుందో చూడు.",
   "steps": [
    "మొదటి మిషన్ కోసం \"Play\" నొక్కు.",
    "పరిస్థితి చదివి, నువ్వైతే ఏం చేస్తావో ఎంచుకో.",
    "నీ నిర్ణయం ఫలితం చూడు. అలా ఎందుకు జరిగిందో ఆలోచించు."
   ],
   "tip": "ఒకే \"సరైన\" జవాబు లేదు. నువ్వు నిజంగా చేసేది ఎంచుకుని, తర్వాత ఆలోచించు."
  }
 },
 "devanagari-game": {
  "hi": {
   "goal": "हिंदी और संस्कृत के लिए देवनागरी अक्षर पढ़ना-लिखना सीखो, एक-एक स्टेशन करके।",
   "steps": [
    "Journey में पहले स्टेशन से शुरू करो: स्वराः (Vowels)।",
    "अगला स्टेशन खोलने के लिए कम से कम एक स्टार लो।",
    "Writing में उँगली से अक्षर बनाओ।"
   ],
   "tip": "हर अक्षर सुनो, ज़ोर से बोलो, फिर लिखो।"
  },
  "te": {
   "goal": "హిందీ, సంస్కృతం కోసం దేవనాగరి అక్షరాలు చదవడం, రాయడం నేర్చుకో, ఒక్కో స్టేషన్ చొప్పున.",
   "steps": [
    "Journey లో మొదటి స్టేషన్‌తో మొదలుపెట్టు: స్వరాః (Vowels).",
    "తర్వాతి స్టేషన్ తెరవడానికి కనీసం ఒక స్టార్ సంపాదించు.",
    "Writing లో వేలితో అక్షరాలు దిద్దు."
   ],
   "tip": "ప్రతి అక్షరాన్ని విను, గట్టిగా పలుకు, తర్వాత రాయి."
  }
 },
 "nadopaasana": {
  "hi": {
   "goal": "कर्नाटक संगीत की सैर करो: राग सुनो, ताल पकड़ो और सुर में गाने का अभ्यास करो।",
   "steps": [
    "Rāga Library में कोई राग छूकर सुनो।",
    "Tāla Trainer खोलो और Level 1 से ताली बजाओ।",
    "Śruti Trainer आज़माओ: एक सुर गाओ और देखो सही है या नहीं।"
   ],
   "tip": "Śruti Trainer को माइक चाहिए। पूछे तो अनुमति दो। हेडफ़ोन मदद करते हैं।"
  },
  "te": {
   "goal": "కర్ణాటక సంగీతాన్ని అన్వేషించు: రాగాలు విను, తాళం వేయి, శ్రుతిలో పాడటం సాధన చేయి.",
   "steps": [
    "Rāga Library లో ఏదైనా రాగాన్ని తాకి విను.",
    "Tāla Trainer తెరిచి, Level 1 నుంచి చప్పట్లు కొట్టు.",
    "Śruti Trainer ప్రయత్నించు: ఒక స్వరం పాడి, శ్రుతిలో ఉందో చూడు."
   ],
   "tip": "Śruti Trainer కు మైక్ కావాలి. అడిగినప్పుడు అనుమతి ఇవ్వు. హెడ్‌ఫోన్లు సహాయపడతాయి."
  }
 },
 "neuroflash-memory": {
  "hi": {
   "goal": "कुछ खाने एक के बाद एक चमकेंगे। उन्हीं खानों को उसी क्रम में छुओ।",
   "steps": [
    "चमकते खानों को देखो। अभी मत छुओ।",
    "चमकना रुकने पर उन्हीं खानों को उसी क्रम में छुओ।",
    "सही हुआ तो अगला पैटर्न एक कदम लंबा होगा।"
   ],
   "tip": "3×3 ग्रिड से शुरू करो। जगहें धीरे से बोलो (\"ऊपर, बीच, कोना\")।"
  },
  "te": {
   "goal": "కొన్ని గడులు ఒకదాని తర్వాత ఒకటి వెలుగుతాయి. అవే గడులను అదే క్రమంలో తాకు.",
   "steps": [
    "వెలిగే గడులను చూడు. ఇప్పుడే తాకకు.",
    "వెలగడం ఆగాక, అవే గడులను అదే క్రమంలో తాకు.",
    "సరిగ్గా చేస్తే తర్వాతి నమూనా ఒక అడుగు పొడవవుతుంది."
   ],
   "tip": "3×3 గ్రిడ్‌తో మొదలుపెట్టు. స్థానాలను మెల్లగా చెప్పుకో (\"పైన, మధ్యలో, మూల\")."
  }
 },
 "memory-match-puzzle": {
  "hi": {
   "goal": "एक जैसे कार्डों के सभी जोड़े ढूँढो।",
   "steps": [
    "एक कार्ड छूकर पलटो। फिर दूसरा कार्ड छुओ।",
    "दोनों चित्र एक जैसे हों तो वे खुले रहेंगे।",
    "नहीं तो वे वापस पलट जाएँगे। याद रखो वे कहाँ थे!"
   ],
   "tip": "कम चालें = ज़्यादा स्टार। Easy में 6 जोड़े हैं।"
  },
  "te": {
   "goal": "ఒకేలా ఉన్న కార్డుల జతలన్నీ కనుగొను.",
   "steps": [
    "ఒక కార్డును తాకి తిప్పు. తర్వాత రెండో కార్డును తాకు.",
    "రెండు బొమ్మలు ఒకటే అయితే అవి తెరిచే ఉంటాయి.",
    "కాకపోతే అవి తిరిగి మూసుకుంటాయి. అవి ఎక్కడ ఉన్నాయో గుర్తుంచుకో!"
   ],
   "tip": "తక్కువ ప్రయత్నాలు = ఎక్కువ స్టార్లు. Easy లో 6 జతలు ఉంటాయి."
  }
 },
 "memory-match-ultimate": {
  "hi": {
   "goal": "टाइमर खत्म होने से पहले सारे जोड़े ढूँढो।",
   "steps": [
    "एक लेवल और थीम चुनो, फिर \"Play\" दबाओ।",
    "दो कार्ड छुओ। चित्र एक जैसा? तो वे खुले रहेंगे।",
    "अलग हों तो वापस पलटेंगे। याद रखो और समय से पहले पूरा करो।"
   ]
  },
  "te": {
   "goal": "టైమర్ అయిపోయేలోపు జతలన్నీ కనుగొను.",
   "steps": [
    "ఒక లెవెల్, ఒక థీమ్ ఎంచుకుని \"Play\" నొక్కు.",
    "రెండు కార్డులు తాకు. బొమ్మ ఒకటేనా? అవి తెరిచే ఉంటాయి.",
    "వేరువేరైతే తిరిగి మూసుకుంటాయి. గుర్తుంచుకుని సమయంలోపు పూర్తిచేయి."
   ]
  }
 },
 "memory-zoo-puzzle": {
  "hi": {
   "goal": "एक जैसे जानवरों के सारे जोड़े ढूँढो।",
   "steps": [
    "Easy, Medium या Hard चुनो, फिर \"Play\" दबाओ।",
    "दो कार्ड छूकर पलटो।",
    "जानवर एक जैसा? तो वे खुले रहेंगे। सब ढूँढकर जीतो।"
   ]
  },
  "te": {
   "goal": "ఒకేలా ఉన్న జంతువుల జతలన్నీ కనుగొను.",
   "steps": [
    "Easy, Medium లేదా Hard ఎంచుకుని \"Play\" నొక్కు.",
    "రెండు కార్డులను తాకి తిప్పు.",
    "జంతువు ఒకటేనా? అవి తెరిచే ఉంటాయి. అన్నీ కనుగొని గెలువు."
   ]
  }
 },
 "focus-under-distraction": {
  "hi": {
   "goal": "ऊपर का लक्ष्य कार्ड देखो। नीचे वह एक कार्ड छुओ जो उससे पूरी तरह मिलता है।",
   "steps": [
    "लक्ष्य कार्ड ध्यान से देखो: आकार, रंग, निशान, छल्ले, पैटर्न और घुमाव।",
    "नीचे के ज़्यादातर कार्ड लगभग एक जैसे हैं। सिर्फ़ एक हर तरह से मिलता है।",
    "चमकती और हिलती चीज़ों को अनदेखा करो। वे तुम्हें भटकाने के लिए हैं।"
   ]
  },
  "te": {
   "goal": "పైన ఉన్న లక్ష్య కార్డును చూడు. కింద దానితో పూర్తిగా సరిపోయే ఒక్క కార్డును తాకు.",
   "steps": [
    "లక్ష్య కార్డును జాగ్రత్తగా చూడు: ఆకారం, రంగు, గుర్తు, వలయాలు, నమూనా, తిరిగిన దిశ.",
    "కింది కార్డులు దాదాపు ఒకేలా ఉంటాయి. ఒక్కటే అన్ని విధాలా సరిపోతుంది.",
    "మెరిసే, కదిలే వాటిని పట్టించుకోకు. అవి నిన్ను మోసం చేయడానికే."
   ]
  }
 },
 "visual-difference-detector": {
  "hi": {
   "goal": "दो चित्र एक जैसे दिखते हैं, पर कुछ बदला है। सारे बदलाव ढूँढो।",
   "steps": [
    "Original और Changed चित्र देखो।",
    "जो भी अलग हो, उसे छुओ।",
    "हर बदलाव पर हरा टिक दिखेगा। समय खत्म होने से पहले सब ढूँढो।"
   ]
  },
  "te": {
   "goal": "రెండు బొమ్మలు ఒకేలా కనిపిస్తాయి, కానీ కొన్ని మారాయి. అన్నీ కనుగొను.",
   "steps": [
    "Original, Changed బొమ్మలను చూడు.",
    "ఏది వేరుగా ఉన్నా దాన్ని తాకు.",
    "కనుగొన్న ప్రతి మార్పుకు ఆకుపచ్చ టిక్ వస్తుంది. సమయంలోపు అన్నీ కనుగొను."
   ]
  }
 },
 "dharana-arena": {
  "hi": {
   "goal": "ध्यान की एक यात्रा: 4 दुनिया, 16 छोटे लेवल। अगला लेवल खोलने के लिए स्टार जीतो।",
   "steps": [
    "अपनी उम्र चुनो, फिर नक्शे पर चमकता लेवल छुओ।",
    "Tap लेवल: सिर्फ़ लक्ष्य दिखने पर छुओ। बाकी पर रुकने से भी अंक मिलते हैं।",
    "Match लेवल: बाईं ओर आकार और दाईं ओर रंग चुनो।"
   ],
   "tip": "तेज़ होने से ज़्यादा सही होना ज़रूरी है।"
  },
  "te": {
   "goal": "ఏకాగ్రత ప్రయాణం: 4 ప్రపంచాలు, 16 చిన్న లెవెల్స్. తర్వాతి లెవెల్ తెరవడానికి స్టార్లు సంపాదించు.",
   "steps": [
    "నీ వయసు ఎంచుకుని, మ్యాప్‌పై వెలిగే లెవెల్‌ను తాకు.",
    "Tap లెవెల్స్: లక్ష్యం కనిపించినప్పుడే తాకు. మిగతావాటికి ఆగినా పాయింట్లు వస్తాయి.",
    "Match లెవెల్స్: ఎడమ వైపు ఆకారం, కుడి వైపు రంగు ఎంచుకో."
   ],
   "tip": "వేగం కంటే సరిగ్గా చేయడం ముఖ్యం."
  }
 },
 "calm-zone": {
  "hi": {
   "goal": "आराम करने की शांत जगह। कोई गतिविधि चुनो और साथ करो — यहाँ कोई हार नहीं है।",
   "steps": [
    "Meditate: समय चुनो और आवाज़ सुनो, या चमकती गेंद के साथ साँस लो।",
    "Burst It: गुस्सा निकालने के लिए बुलबुले फोड़ो।",
    "Focus Zone: रोशनी और रंगों से चित्र बनाओ।"
   ]
  },
  "te": {
   "goal": "విశ్రాంతి కోసం ప్రశాంతమైన చోటు. ఒక కార్యక్రమం ఎంచుకుని అనుసరించు — ఇక్కడ ఓటమి లేదు.",
   "steps": [
    "Meditate: సమయం ఎంచుకుని గొంతు విను, లేదా వెలిగే బంతితో శ్వాస తీసుకో.",
    "Burst It: కోపం తగ్గించుకోవడానికి బుడగలు పగలగొట్టు.",
    "Focus Zone: వెలుగు, రంగులతో బొమ్మలు గీయి."
   ]
  }
 },
 "brain-garden": {
  "hi": {
   "goal": "पाँच छोटे दिमागी खेल। कोई भी खेलो और स्टार इकट्ठा करो।",
   "steps": [
    "नीचे स्क्रॉल करो और किसी भी खेल पर \"Play now\" दबाओ।",
    "हर खेल एक लाइन में बताता है क्या करना है — पहले वह पढ़ो।",
    "हर सही जवाब तुम्हारे बगीचे में स्टार उगाता है।"
   ]
  },
  "te": {
   "goal": "ఐదు చిన్న మెదడు ఆటలు. ఏదైనా ఆడి, స్టార్లు సేకరించు.",
   "steps": [
    "కిందికి స్క్రోల్ చేసి, ఏ ఆటపైనైనా \"Play now\" నొక్కు.",
    "ప్రతి ఆట ఏం చేయాలో ఒక లైన్‌లో చెబుతుంది — ముందు అది చదువు.",
    "ప్రతి సరైన జవాబు నీ తోటలో స్టార్లను పెంచుతుంది."
   ]
  }
 },
 "logic-game": {
  "hi": {
   "goal": "शीशे घुमाओ ताकि रोशनी की किरण चमकते लक्ष्य तक पहुँचे।",
   "steps": [
    "शीशे को छूकर चौथाई घुमाओ।",
    "देखो किरण हर शीशे से कैसे टकराकर मुड़ती है।",
    "किरण लक्ष्य पर पहुँचे तो जीत। कम टैप = ज़्यादा स्टार।"
   ]
  },
  "te": {
   "goal": "కాంతి కిరణం వెలిగే లక్ష్యాన్ని చేరేలా అద్దాలను తిప్పు.",
   "steps": [
    "అద్దాన్ని తాకి పావు వంతు తిప్పు.",
    "కిరణం ప్రతి అద్దం నుంచి ఎలా తిరుగుతుందో చూడు.",
    "కిరణం లక్ష్యాన్ని తాకితే గెలుపు. తక్కువ తాకులు = ఎక్కువ స్టార్లు."
   ]
  }
 },
 "mental-rotation-game": {
  "hi": {
   "goal": "आकार को घूमता हुआ सोचो। वह जवाब चुनो जो वही आकार है, बस घूमा हुआ।",
   "steps": [
    "Original आकार देखो और कितना घुमाना है।",
    "मन में उसे घूमते हुए सोचो।",
    "टाइमर खत्म होने से पहले मिलता जवाब छुओ।"
   ],
   "tip": "ध्यान दो — कुछ जवाब शीशे की तरह उलटे हैं। वे गलत हैं।"
  },
  "te": {
   "goal": "ఆకారం తిరుగుతున్నట్లు ఊహించు. అదే ఆకారం, కేవలం తిరిగిన జవాబును ఎంచుకో.",
   "steps": [
    "Original ఆకారాన్ని, ఎంత తిప్పాలో చూడు.",
    "మనసులో అది తిరుగుతున్నట్లు ఊహించు.",
    "టైమర్ అయిపోయేలోపు సరిపోయే జవాబును తాకు."
   ],
   "tip": "జాగ్రత్త — కొన్ని జవాబులు అద్దంలోలా తిరగబడ్డాయి. అవి తప్పు."
  }
 },
 "bhava-math-grid": {
  "hi": {
   "goal": "ग्रिड में संख्याएँ भरो ताकि हर पंक्ति और स्तंभ का जोड़ सही हो।",
   "steps": [
    "खाली खाना छूकर संख्या लिखो।",
    "हर पंक्ति और स्तंभ का जोड़ उसके आख़िर में दिखी संख्या के बराबर हो।",
    "हर संख्या एक ही बार लगाओ। जाँचने के लिए Check दबाओ।"
   ],
   "tip": "अटक गए? Hint दबाओ।"
  },
  "te": {
   "goal": "ప్రతి అడ్డు వరుస, నిలువు వరుస మొత్తం సరిపోయేలా గ్రిడ్‌లో సంఖ్యలు నింపు.",
   "steps": [
    "ఖాళీ గడిని తాకి సంఖ్య రాయి.",
    "ప్రతి వరుస మొత్తం దాని చివర చూపిన సంఖ్యకు సమానం కావాలి.",
    "ప్రతి సంఖ్యను ఒక్కసారే వాడు. సరిచూడటానికి Check నొక్కు."
   ],
   "tip": "ఇరుక్కుపోయావా? Hint నొక్కు."
  }
 },
 "iq-test-level-3": {
  "hi": {
   "goal": "20 चित्र-पहेलियाँ। हर एक में पैटर्न में आगे क्या आएगा, ढूँढो।",
   "steps": [
    "आकारों का पैटर्न देखो। हर बार क्या बदलता है?",
    "वह जवाब छुओ जो पैटर्न को आगे बढ़ाए।",
    "20 के लिए 5 मिनट हैं। कठिन छोड़ो, बाद में लौटो।"
   ]
  },
  "te": {
   "goal": "20 బొమ్మ పజిల్స్. ప్రతిదానిలో నమూనాలో తర్వాత ఏం వస్తుందో కనుగొను.",
   "steps": [
    "ఆకారాల నమూనా చూడు. ప్రతిసారీ ఏం మారుతోంది?",
    "నమూనాను కొనసాగించే జవాబును తాకు.",
    "20 కి 5 నిమిషాలు ఉన్నాయి. కష్టమైనవి వదిలి తర్వాత రా."
   ]
  }
 },
 "mindscape-pro": {
  "hi": {
   "goal": "10 सोचने वाली पहेलियाँ हल करो: पैटर्न, अलग कौन, और \"अगर ऐसा हो तो\" वाले सवाल।",
   "steps": [
    "पहेली का प्रकार और लेवल चुनो, फिर Start दबाओ।",
    "सवाल पढ़ो और सबसे अच्छा जवाब छुओ।",
    "स्ट्रीक बनाए रखने के लिए 30 सेकंड में जवाब दो।"
   ]
  },
  "te": {
   "goal": "10 ఆలోచనా పజిల్స్ పరిష్కరించు: నమూనాలు, భిన్నమైనది ఏది, \"ఒకవేళ\" ప్రశ్నలు.",
   "steps": [
    "పజిల్ రకం, లెవెల్ ఎంచుకుని Start నొక్కు.",
    "ప్రశ్న చదివి ఉత్తమ జవాబును తాకు.",
    "స్ట్రీక్ కొనసాగడానికి 30 సెకన్లలో జవాబు చెప్పు."
   ]
  }
 },
 "mindspark-iq": {
  "hi": {
   "goal": "अलग-अलग तरह की पहेलियों वाली छोटी दिमागी जाँच।",
   "steps": [
    "हर राउंड एक लाइन में बताता है क्या करना है — पहले वह पढ़ो।",
    "जैसे: चमकती संख्याएँ याद रखो, पैटर्न में अगला ढूँढो, जोड़ हल करो।",
    "रंग वाले राउंड में शब्द का रंग छुओ, शब्द में लिखा नहीं।"
   ]
  },
  "te": {
   "goal": "వివిధ రకాల పజిల్స్‌తో చిన్న మెదడు పరీక్ష.",
   "steps": [
    "ప్రతి రౌండ్ ఏం చేయాలో ఒక లైన్‌లో చెబుతుంది — ముందు అది చదువు.",
    "ఉదా: మెరిసే సంఖ్యలు గుర్తుంచుకో, నమూనాలో తర్వాతిది కనుగొను, లెక్కలు చేయి.",
    "రంగు రౌండ్‌లో పదం రంగును తాకు, పదంలో రాసినదాన్ని కాదు."
   ]
  }
 },
 "neuro-ascend-iq": {
  "hi": {
   "goal": "पहेली का प्रकार चुनो और सवाल हल करके 5 लेवल चढ़ो।",
   "steps": [
    "एक श्रेणी चुनो, जैसे Number Sequences।",
    "कठिनाई चुनो और शुरू करो।",
    "नियम से मेल खाता जवाब छुओ।"
   ]
  },
  "te": {
   "goal": "పజిల్ రకం ఎంచుకుని, ప్రశ్నలు పరిష్కరిస్తూ 5 లెవెల్స్ ఎక్కు.",
   "steps": [
    "ఒక విభాగం ఎంచుకో, ఉదా: Number Sequences.",
    "కష్టం స్థాయి ఎంచుకుని మొదలుపెట్టు.",
    "నియమానికి సరిపోయే జవాబును తాకు."
   ]
  }
 },
 "neurospark": {
  "hi": {
   "goal": "पहेलियों के तीन लेवल। गायब टुकड़ा या अगली चीज़ ढूँढो।",
   "steps": [
    "Level 1 से शुरू करो: 3×3 ग्रिड में गायब चित्र ढूँढो।",
    "टाइमर खत्म होने से पहले जवाब छुओ।",
    "अगला लेवल खोलने के लिए यह लेवल पूरा करो।"
   ]
  },
  "te": {
   "goal": "పజిల్స్ మూడు లెవెల్స్. తప్పిపోయిన ముక్క లేదా తర్వాతిది కనుగొను.",
   "steps": [
    "Level 1 తో మొదలుపెట్టు: 3×3 గ్రిడ్‌లో తప్పిపోయిన బొమ్మను కనుగొను.",
    "టైమర్ అయిపోయేలోపు జవాబును తాకు.",
    "తర్వాతి లెవెల్ తెరవడానికి ఈ లెవెల్ పూర్తిచేయి."
   ]
  }
 },
 "brain-quest": {
  "hi": {
   "goal": "एक क्विज़ खेल। समय खत्म होने से पहले जितने हो सकें, सही जवाब दो।",
   "steps": [
    "एक श्रेणी चुनो, जैसे Math या Science।",
    "Easy, Medium या Hard चुनो।",
    "सही जवाब छुओ। लगातार सही जवाबों पर बोनस मिलता है।"
   ]
  },
  "te": {
   "goal": "ఒక క్విజ్ ఆట. సమయం అయిపోయేలోపు వీలైనన్ని సరైన జవాబులు చెప్పు.",
   "steps": [
    "ఒక విభాగం ఎంచుకో, ఉదా: Math లేదా Science.",
    "Easy, Medium లేదా Hard ఎంచుకో.",
    "సరైన జవాబును తాకు. వరుసగా సరైన జవాబులకు బోనస్ వస్తుంది."
   ]
  }
 },
 "math-blitz": {
  "hi": {
   "goal": "गणित के सवाल जल्दी हल करो। तुम्हारे पास 3 जानें हैं — उन्हें बचाओ!",
   "steps": [
    "एक विषय छुओ, जैसे Algebra या Percentages।",
    "Start दबाओ। हर सवाल का एक टाइमर है।",
    "सही जवाब छुओ। गलत जवाब पर एक दिल ❤️ जाता है।"
   ],
   "tip": "नए हो? Medium पर 5 सवालों वाला \"Mixed Blitz\" चुनो।"
  },
  "te": {
   "goal": "గణిత ప్రశ్నలకు వేగంగా జవాబు చెప్పు. నీకు 3 ప్రాణాలు ఉన్నాయి — వాటిని కాపాడుకో!",
   "steps": [
    "ఒక అంశాన్ని తాకు, ఉదా: Algebra లేదా Percentages.",
    "Start నొక్కు. ప్రతి ప్రశ్నకు టైమర్ ఉంటుంది.",
    "సరైన జవాబును తాకు. తప్పు జవాబుకు ఒక గుండె ❤️ పోతుంది."
   ],
   "tip": "కొత్తవాళ్ళా? Medium లో 5 ప్రశ్నలతో \"Mixed Blitz\" ఎంచుకో."
  }
 },
 "number-garden-quest": {
  "hi": {
   "goal": "फूल खिलाने के लिए सही संख्या चुनो।",
   "steps": [
    "एक विषय (या Mix All) और लेवल चुनो।",
    "सवाल पढ़ो और 3 विकल्पों में से सही जवाब छुओ।",
    "हर सही जवाब पर एक फूल खिलता है।"
   ],
   "tip": "कोई नियम भूल गए? \"Reference\" दबाओ।"
  },
  "te": {
   "goal": "పువ్వు వికసించేలా సరైన సంఖ్యను ఎంచుకో.",
   "steps": [
    "ఒక అంశం (లేదా Mix All), లెవెల్ ఎంచుకో.",
    "లెక్క చదివి, 3 ఎంపికల్లో సరైన జవాబును తాకు.",
    "ప్రతి సరైన జవాబుకు ఒక పువ్వు వికసిస్తుంది."
   ],
   "tip": "నియమం మర్చిపోయావా? \"Reference\" నొక్కు."
  }
 },
 "percentile-game": {
  "hi": {
   "goal": "प्रतिशत के बारे में सवालों के जवाब दो।",
   "steps": [
    "एक मोड चुनो। Classic से शुरू करना सबसे आसान है।",
    "सवाल पढ़ो या चार्ट देखो।",
    "सही जवाब छुओ। गलत होने पर हल करने के कदम दिखेंगे।"
   ]
  },
  "te": {
   "goal": "శాతాల గురించి ప్రశ్నలకు జవాబు చెప్పు.",
   "steps": [
    "ఒక మోడ్ ఎంచుకో. Classic తో మొదలుపెట్టడం సులభం.",
    "ప్రశ్న చదువు లేదా చార్ట్ చూడు.",
    "సరైన జవాబును తాకు. తప్పైతే పరిష్కరించే దశలు చూపిస్తుంది."
   ]
  }
 },
 "motorcycle-one-workshop": {
  "hi": {
   "goal": "हर पुर्ज़ा सही जगह लगाकर चलने वाली मोटरसाइकिल बनाओ।",
   "steps": [
    "एक बाइक चुनो, जैसे Sport मोटरसाइकिल।",
    "Parts Tray से पुर्ज़ा उठाकर उसके नाम के पास रखो।",
    "Check दबाओ, फिर Road test से देखो बाइक चलती है या नहीं।"
   ],
   "tip": "यह टैबलेट या कंप्यूटर पर ज़्यादा आसान है।"
  },
  "te": {
   "goal": "ప్రతి భాగాన్ని సరైన చోట పెట్టి, నడిచే మోటార్‌సైకిల్ తయారుచేయి.",
   "steps": [
    "ఒక బైక్ ఎంచుకో, ఉదా: Sport మోటార్‌సైకిల్.",
    "Parts Tray నుంచి భాగాన్ని తీసి దాని పేరు దగ్గర పెట్టు.",
    "Check నొక్కి, తర్వాత Road test తో బైక్ నడుస్తుందో చూడు."
   ],
   "tip": "ఇది టాబ్లెట్ లేదా కంప్యూటర్‌లో సులభంగా ఉంటుంది."
  }
 },
 "grammar-pro": {
  "hi": {
   "goal": "वाक्य बनाओ, व्याकरण सुधारो और छोटी कहानियों को ध्यान से पढ़ो।",
   "steps": [
    "एक खेल चुनो।",
    "वाक्य बनाने, खाली जगह भरने और गलती सुधारने के लिए सही शब्द खींचो या छुओ।",
    "कहानी में गलतियाँ ढूँढ़ो और सही शब्द उनकी जगह रखो।"
   ]
  },
  "te": {
   "goal": "వాక్యాలు కట్టి, వ్యాకరణాన్ని సరిచేసి, చిన్న కథల్లో తప్పులను వెతుకు.",
   "steps": [
    "ఒక ఆట ఎంచుకో.",
    "వాక్యాలు కట్టడానికి, ఖాళీలను పూరించడానికి, తప్పులను సరిచేయడానికి సరైన పదాన్ని లాగు లేదా తాకు.",
    "కథలో తప్పులను వెతికి, సరైన మాటను ఆ ఖాళీలో ఉంచు."
   ]
  }
 },
 "know-maths-grammar": {
  "hi": {
   "goal": "जानो अंग्रेज़ी के शब्द और वाक्य कैसे काम करते हैं, फिर क्विज़ में ख़ुद को जाँचो।",
   "steps": [
    "ऊपर से एक मॉड्यूल चुनो, जैसे Parts of Speech।",
    "छोटी व्याख्या पढ़ो और उदाहरण आज़माओ।",
    "आख़िर में Grammar Quiz से देखो कितना याद है।"
   ]
  },
  "te": {
   "goal": "ఇంగ్లీష్ పదాలు, వాక్యాలు ఎలా పనిచేస్తాయో తెలుసుకుని, క్విజ్‌లో నిన్ను నువ్వు పరీక్షించుకో.",
   "steps": [
    "పైన ఒక మాడ్యూల్ ఎంచుకో, ఉదా: Parts of Speech.",
    "చిన్న వివరణ చదివి ఉదాహరణలు ప్రయత్నించు.",
    "చివరగా Grammar Quiz తో ఎంత గుర్తుందో చూడు."
   ]
  }
 },
 "pattern-pals": {
  "hi": {
   "goal": "ध्यान से देखो और सही चित्र ढूँढो। सवाल सुनने के लिए 🔊 छुओ।",
   "steps": [
    "आगे क्या आएगा? पंक्ति देखो और सही चित्र छुओ।",
    "अलग कौन: वह चित्र छुओ जो बाकी जैसा नहीं है।",
    "छाँटना: हर चित्र के लिए सही डिब्बा छुओ।"
   ],
   "tip": "गलत जवाब? कोई बात नहीं — दूसरा आज़माओ।"
  },
  "te": {
   "goal": "జాగ్రత్తగా చూసి సరైన బొమ్మను కనుగొను. ప్రశ్న వినడానికి 🔊 తాకు.",
   "steps": [
    "తర్వాత ఏం వస్తుంది? వరుసను చూసి సరిపోయే బొమ్మను తాకు.",
    "భిన్నమైనది: మిగతావాటితో సరిపోని బొమ్మను తాకు.",
    "విభజించడం: ప్రతి బొమ్మకు సరైన పెట్టెను తాకు."
   ],
   "tip": "తప్పు జవాబా? పర్వాలేదు — ఇంకొకటి ప్రయత్నించు."
  }
 },
 "number-bazaar": {
  "hi": {
   "goal": "दुकानदारों की मदद के लिए गणित के 12 सवाल हल करो।",
   "steps": [
    "\"Mix of all\" चुनो, या जिस विषय का अभ्यास करना है वह चुनो।",
    "सही जवाब छुओ। गलत हो तो फिर कोशिश करो।",
    "पढ़ो कि जवाब सही क्यों है, फिर Next दबाओ।"
   ]
  },
  "te": {
   "goal": "దుకాణదారులకు సహాయం చేయడానికి 12 గణిత ప్రశ్నలు పరిష్కరించు.",
   "steps": [
    "\"Mix of all\" ఎంచుకో, లేదా సాధన చేయాలనుకున్న ఒక అంశం ఎంచుకో.",
    "సరైన జవాబును తాకు. తప్పైతే మళ్ళీ ప్రయత్నించు.",
    "జవాబు ఎందుకు సరైనదో చదివి, Next నొక్కు."
   ]
  }
 },
 "little-scientist": {
  "hi": {
   "goal": "हर चित्र को सही डिब्बे में रखो और विज्ञान की एक बात सीखो।",
   "steps": [
    "चित्र देखो और सवाल सुनो।",
    "वह डिब्बा छुओ जहाँ यह चित्र जाता है।",
    "अगले चित्र से पहले विज्ञान की बात पढ़ो (या सुनो)।"
   ]
  },
  "te": {
   "goal": "ప్రతి బొమ్మను సరైన పెట్టెలో పెట్టి, ఒక సైన్స్ విషయం నేర్చుకో.",
   "steps": [
    "బొమ్మ చూసి ప్రశ్న విను.",
    "అది ఏ పెట్టెకు చెందుతుందో ఆ పెట్టెను తాకు.",
    "తర్వాతి బొమ్మ ముందు సైన్స్ విషయాన్ని చదువు (లేదా విను)."
   ]
  }
 },
 "junior-brain-check": {
  "hi": {
   "goal": "चार छोटे खेल, लगभग 6 मिनट। इसमें कोई पास या फ़ेल नहीं है।",
   "steps": [
    "चित्र याद रखो और उन्हें उसी क्रम में छुओ।",
    "डिब्बा तभी छुओ जब लेडीबर्ड दिखे।",
    "आगे क्या आएगा ढूँढो, फिर जितनी जल्दी हो सके SAME या DIFFERENT बोलो।"
   ]
  },
  "te": {
   "goal": "నాలుగు చిన్న ఆటలు, సుమారు 6 నిమిషాలు. పాస్ లేదా ఫెయిల్ లేదు.",
   "steps": [
    "బొమ్మలు గుర్తుంచుకుని, అదే క్రమంలో తాకు.",
    "లేడీబర్డ్ కనిపించినప్పుడే పెట్టెను తాకు.",
    "తర్వాత ఏం వస్తుందో కనుగొను, తర్వాత వీలైనంత వేగంగా SAME లేదా DIFFERENT చెప్పు."
   ]
  }
 },
 "telugu-script-game": {
  "hi": {
   "goal": "कार्ड और छोटे खेलों से तेलुगु अक्षर क़दम-दर-क़दम सीखो।",
   "steps": [
    "Vowels और Flashcards से शुरू करो। सुनने के लिए कार्ड छुओ।",
    "फिर Quiz करो: अक्षर सुनो या देखो और सही चुनो।",
    "तैयार लगो तो Match और Word Build पर जाओ।"
   ]
  },
  "te": {
   "goal": "కార్డులు, చిన్న ఆటలతో తెలుగు అక్షరాలను దశలవారీగా నేర్చుకో.",
   "steps": [
    "Vowels, Flashcards తో మొదలుపెట్టు. వినడానికి కార్డును తాకు.",
    "తర్వాత Quiz చేయి: అక్షరం విని లేదా చూసి సరైనది ఎంచుకో.",
    "సిద్ధమనిపిస్తే Match, Word Build కు వెళ్ళు."
   ]
  }
 },
 "bhava_tech_likhwell": {
  "hi": {
   "goal": "गाइड लाइनों पर लिखकर अक्षर लिखने का अभ्यास करो।",
   "steps": [
    "क्या अभ्यास करना है चुनो, जैसे छोटे अक्षर (lowercase)।",
    "उँगली या स्टाइलस से लाइनों के अंदर रहकर अक्षर बनाओ।",
    "देखने के लिए Submit दबाओ कि कितना साफ़ लिखा।"
   ],
   "tip": "स्टाइलस या पेन-टैबलेट असली लिखने जैसा लगता है।"
  },
  "te": {
   "goal": "మార్గదర్శక గీతల మీద దిద్దుతూ అక్షరాలు రాయడం సాధన చేయి.",
   "steps": [
    "ఏం సాధన చేయాలో ఎంచుకో, ఉదా: చిన్న అక్షరాలు (lowercase).",
    "వేలితో లేదా స్టైలస్‌తో గీతల లోపలే ఉంటూ అక్షరాన్ని దిద్దు.",
    "ఎంత నీట్‌గా రాశావో చూడటానికి Submit నొక్కు."
   ],
   "tip": "స్టైలస్ లేదా పెన్-టాబ్లెట్ నిజంగా రాసినట్లు అనిపిస్తుంది."
  }
 },
 "imaginia-quest": {
  "hi": {
   "goal": "अपनी कल्पना से सबसे अच्छा जवाब चुनो और 3 चाबियाँ इकट्ठा करो।",
   "steps": [
    "हर दृश्य में कहानी का सुराग पढ़ो।",
    "सबसे अच्छा जवाब छुओ। हर सही जवाब पर एक चाबी 🗝️ मिलती है।",
    "3 चाबियों से दरवाज़ा खोलो और बॉस का सामना करो।"
   ]
  },
  "te": {
   "goal": "నీ ఊహతో ఉత్తమ జవాబు ఎంచుకుని, 3 తాళంచెవులు సేకరించు.",
   "steps": [
    "ప్రతి దృశ్యంలో కథ సూచనను చదువు.",
    "ఉత్తమ జవాబును తాకు. ప్రతి సరైన జవాబుకు ఒక తాళంచెవి 🗝️ వస్తుంది.",
    "3 తాళంచెవులతో తలుపు తెరిచి బాస్‌ను ఎదుర్కో."
   ]
  }
 },
 "medha_read_anybook_in-3hrs": {
  "hi": {
   "goal": "एक साधन जो किसी भी किताब को पढ़ने और बेहतर याद रखने में मदद करता है।",
   "steps": [
    "अपनी किताब का आकार चुनो (50, 150 या 300 पन्ने)।",
    "कदमों का पालन करो: किताब का नक्शा बनाओ, पढ़ो, याद करो, दोहराओ।",
    "बाद के दिनों में दोहराने आओ — ऐसे ही याद पक्की होती है।"
   ]
  },
  "te": {
   "goal": "ఏ పుస్తకాన్నైనా చదివి, బాగా గుర్తుంచుకోవడానికి సహాయపడే సాధనం.",
   "steps": [
    "నీ పుస్తకం పరిమాణం ఎంచుకో (50, 150 లేదా 300 పేజీలు).",
    "దశలు పాటించు: పుస్తకం మ్యాప్ చేయి, చదువు, గుర్తుచేసుకో, పునశ్చరణ చేయి.",
    "తర్వాతి రోజుల్లో పునశ్చరణకు రా — అలాగే జ్ఞాపకం గట్టిపడుతుంది."
   ]
  }
 },
 "good-habits": {
  "hi": {
   "goal": "हर सवाल में एक स्थिति है। अच्छी आदत चुनो।",
   "steps": [
    "\"Play\" दबाओ।",
    "सवाल पढ़ो, जैसे \"तुम्हें क्या करना चाहिए?\"",
    "वह चित्र छुओ जिसमें अच्छी आदत दिखती है।"
   ]
  },
  "te": {
   "goal": "ప్రతి ప్రశ్నలో ఒక పరిస్థితి ఉంటుంది. మంచి అలవాటును ఎంచుకో.",
   "steps": [
    "\"Play\" నొక్కు.",
    "ప్రశ్న చదువు, ఉదా: \"నువ్వు ఏం చేయాలి?\"",
    "మంచి అలవాటు చూపించే బొమ్మను తాకు."
   ]
  }
 },
 "heart-heroes": {
  "hi": {
   "goal": "दूसरे बच्चों की छोटी कहानियाँ। दयालु काम चुनो।",
   "steps": [
    "कहानी में क्या हो रहा है, पढ़ो (या सुनो)।",
    "सोचो: दूसरा बच्चा कैसा महसूस कर रहा है?",
    "सबसे दयालु विकल्प छुओ और देखो आगे क्या होता है।"
   ]
  },
  "te": {
   "goal": "ఇతర పిల్లల గురించి చిన్న కథలు. దయగల పనిని ఎంచుకో.",
   "steps": [
    "కథలో ఏం జరుగుతోందో చదువు (లేదా విను).",
    "ఆలోచించు: ఆ పిల్లవాడు ఎలా ఫీలవుతున్నాడు?",
    "అత్యంత దయగల ఎంపికను తాకి, తర్వాత ఏం జరుగుతుందో చూడు."
   ]
  }
 },
 "empathy-quest": {
  "hi": {
   "goal": "छोटी स्थिति पढ़ो, छिपी भावना पहचानो, फिर सबसे दयालु जवाब चुनो।",
   "steps": [
    "सुराग पढ़ो: क्या हुआ, और वह व्यक्ति कैसा दिखता है।",
    "वह भावना चुनो जो तुम्हें लगता है उसकी है।",
    "सबसे दयालु काम चुनो। तुम्हारे पास 4 दिल हैं।"
   ]
  },
  "te": {
   "goal": "చిన్న పరిస్థితి చదివి, దాగిన భావాన్ని గుర్తించి, అత్యంత దయగల జవాబును ఎంచుకో.",
   "steps": [
    "సూచనలు చదువు: ఏం జరిగింది, ఆ వ్యక్తి ఎలా కనిపిస్తున్నాడు.",
    "వాళ్ళకు ఉందని నువ్వు అనుకునే భావాన్ని ఎంచుకో.",
    "అత్యంత దయగల పనిని ఎంచుకో. నీకు 4 గుండెలు ఉన్నాయి."
   ]
  }
 },
 "day-hero-game": {
  "hi": {
   "goal": "अच्छे फ़ैसले लेकर हीरो का पूरा दिन अच्छा बनाओ।",
   "steps": [
    "हर दृश्य दिन का एक पल है, जैसे अलार्म बजना।",
    "हीरो को क्या करना चाहिए, वह छुओ।",
    "अच्छे फ़ैसलों से अच्छा दिन और स्टार मिलते हैं। बुरे फ़ैसले दिखाते हैं क्या गलत होता है।"
   ]
  },
  "te": {
   "goal": "మంచి నిర్ణయాలు తీసుకుంటూ హీరో రోజంతా బాగా గడిచేలా చేయి.",
   "steps": [
    "ప్రతి దృశ్యం రోజులో ఒక క్షణం, ఉదా: అలారం మోగడం.",
    "హీరో ఏం చేయాలో దాన్ని తాకు.",
    "మంచి నిర్ణయాలకు మంచి రోజు, స్టార్లు వస్తాయి. చెడు నిర్ణయాలు ఏం తప్పుతుందో చూపిస్తాయి."
   ]
  }
 },
 "day-super-hero": {
  "hi": {
   "goal": "तुम्हारे दिन के बारे में 15 छोटी चित्र-चुनौतियाँ। हर बार सबसे अच्छा चुनो।",
   "steps": [
    "\"Play\" दबाओ।",
    "चित्र और सवाल देखो।",
    "सबसे अच्छा जवाब छुओ — अगला अपने आप शुरू हो जाएगा।"
   ]
  },
  "te": {
   "goal": "నీ రోజు గురించి 15 చిన్న బొమ్మ సవాళ్ళు. ప్రతిసారీ ఉత్తమమైనది ఎంచుకో.",
   "steps": [
    "\"Play\" నొక్కు.",
    "బొమ్మను, ప్రశ్నను చూడు.",
    "ఉత్తమ జవాబును తాకు — తర్వాతిది దానంతట అదే మొదలవుతుంది."
   ]
  }
 },
 "ready-for-the-world": {
  "hi": {
   "goal": "एक बच्चे को स्कूल और दिन के लिए तैयार होने में मदद करो — साफ़-सुथरा, आत्मविश्वासी और समय पर।",
   "steps": [
    "Junior (6–10) या Teen (11–17) चुनो, फिर \"Start mission\"।",
    "चमकती गतिविधि छुओ, फिर सबसे अच्छा विकल्प चुनो।",
    "सब गतिविधियाँ पूरी करके देखो दिन कैसा रहा, फिर अगले दिन पर जाओ।"
   ]
  },
  "te": {
   "goal": "ఒక పిల్లవాడు బడికి, రోజుకు సిద్ధమవ్వడానికి సహాయం చేయి — శుభ్రంగా, ధైర్యంగా, సమయానికి.",
   "steps": [
    "Junior (6–10) లేదా Teen (11–17) ఎంచుకుని \"Start mission\" నొక్కు.",
    "వెలిగే కార్యక్రమాన్ని తాకి, ఉత్తమ ఎంపికను ఎంచుకో.",
    "అన్ని కార్యక్రమాలు పూర్తిచేసి రోజు ఎలా గడిచిందో చూడు, తర్వాత మరుసటి రోజుకు వెళ్ళు."
   ]
  }
 },
 "planet-guardians": {
  "hi": {
   "goal": "समझदार फ़ैसलों से जानवरों और प्रकृति की मदद करो। धरती को स्वस्थ रखो!",
   "steps": [
    "\"Start Adventure\" दबाओ और पढ़ो कि प्रकृति क्यों ज़रूरी है।",
    "हर दृश्य में समस्या पढ़ो और जो तुम करते, वह छुओ।",
    "अच्छे फ़ैसले धरती की सेहत बढ़ाते हैं। तीनों लेवल पूरे करो।"
   ]
  },
  "te": {
   "goal": "తెలివైన నిర్ణయాలతో జంతువులకు, ప్రకృతికి సహాయం చేయి. భూమిని ఆరోగ్యంగా ఉంచు!",
   "steps": [
    "\"Start Adventure\" నొక్కి, ప్రకృతి ఎందుకు ముఖ్యమో చదువు.",
    "ప్రతి దృశ్యంలో సమస్య చదివి, నువ్వు ఏం చేస్తావో దాన్ని తాకు.",
    "మంచి నిర్ణయాలు భూమి ఆరోగ్యాన్ని పెంచుతాయి. మూడు లెవెల్స్ పూర్తిచేయి."
   ]
  }
 },
 "soccomm-enhanced": {
  "hi": {
   "goal": "स्कूल और बाहर की असली स्थितियाँ। चुनो तुम क्या कहते।",
   "steps": [
    "मेन्यू ☰ खोलो और एक जगह चुनो, जैसे School।",
    "पढ़ो कि दूसरा व्यक्ति क्या कहता है।",
    "अपना जवाब छुओ। शांत, सम्मान वाले जवाब तुम्हारा Social Score बढ़ाते हैं।"
   ]
  },
  "te": {
   "goal": "బడిలో, బయట నిజ జీవిత పరిస్థితులు. నువ్వు ఏం చెబుతావో ఎంచుకో.",
   "steps": [
    "మెనూ ☰ తెరిచి ఒక చోటు ఎంచుకో, ఉదా: School.",
    "అవతలి వ్యక్తి ఏం చెబుతున్నారో చదువు.",
    "నీ జవాబును తాకు. ప్రశాంతమైన, గౌరవపూర్వక జవాబులు నీ Social Score పెంచుతాయి."
   ]
  }
 },
 "finlife-india-quest-enhanced": {
  "hi": {
   "goal": "अर्जुन की कहानी के साथ पैसे को सुरक्षित तरीके से संभालना सीखो।",
   "steps": [
    "एक अध्याय चुनो।",
    "छोटी कहानी और आसान व्याख्या पढ़ो।",
    "आख़िर में क्विज़ करके सिक्के कमाओ और स्कोर बढ़ाओ।"
   ]
  },
  "te": {
   "goal": "అర్జున్ కథతో పాటు డబ్బును సురక్షితంగా నిర్వహించడం నేర్చుకో.",
   "steps": [
    "ఒక అధ్యాయం ఎంచుకో.",
    "చిన్న కథ, సులభమైన వివరణ చదువు.",
    "చివర్లో క్విజ్ చేసి నాణేలు సంపాదించు, స్కోర్ పెంచుకో."
   ]
  }
 },
 "nagarikx-enhanced": {
  "hi": {
   "goal": "नागरिक के रूप में अपने अधिकार सीखो: वोट, पहचान-पत्र, पुलिस, स्कूल और भी बहुत कुछ।",
   "steps": [
    "उसके विषय देखने के लिए एक ब्लॉक छुओ।",
    "कार्ड छूकर पढ़ो उसका मतलब क्या है और क्या करना है।",
    "छोटे सवाल का जवाब देकर अंक और अपना प्रमाण-पत्र पाओ।"
   ]
  },
  "te": {
   "goal": "పౌరుడిగా నీ హక్కులు నేర్చుకో: ఓటు, గుర్తింపు కార్డులు, పోలీసు, బడి ఇంకా మరెన్నో.",
   "steps": [
    "దాని అంశాలు చూడటానికి ఒక బ్లాక్‌ను తాకు.",
    "కార్డును తాకి దాని అర్థం, ఏం చేయాలో చదువు.",
    "చిన్న ప్రశ్నకు జవాబిచ్చి పాయింట్లు, నీ సర్టిఫికెట్ పొందు."
   ]
  }
 },
 "career-adventure": {
  "hi": {
   "goal": "10वीं के बाद, 12वीं के बाद और ग्रेजुएशन के बाद के करियर देखो।",
   "steps": [
    "वह सोचने का तरीका छुओ जो तुम्हारे जैसा लगता है।",
    "एक पड़ाव चुनो, जैसे After 10th।",
    "किसी करियर को छूकर पढ़ो, और पसंद वाले सेव करो।"
   ]
  },
  "te": {
   "goal": "10వ తరగతి, 12వ తరగతి, డిగ్రీ తర్వాత ఉన్న కెరీర్లను అన్వేషించు.",
   "steps": [
    "నీలాగే అనిపించే ఆలోచనా విధానాన్ని తాకు.",
    "ఒక దశను ఎంచుకో, ఉదా: After 10th.",
    "ఒక కెరీర్‌ను తాకి దాని గురించి చదువు, నచ్చినవి సేవ్ చేయి."
   ]
  }
 },
 "google-search-lab-deep-v2": {
  "hi": {
   "goal": "इंटरनेट और गूगल सर्च कैसे काम करते हैं, एक-एक अध्याय करके सीखो।",
   "steps": [
    "अध्याय 1 से शुरू करो और छोटी व्याख्या पढ़ो।",
    "हर अध्याय की छोटी गतिविधि करो (हिस्सों को छूकर आज़माओ)।",
    "जो सीखा उसे जाँचने के लिए Quiz Vault में क्विज़ दो।"
   ]
  },
  "te": {
   "goal": "ఇంటర్నెట్, గూగుల్ సెర్చ్ ఎలా పనిచేస్తాయో ఒక్కో అధ్యాయం చొప్పున నేర్చుకో.",
   "steps": [
    "అధ్యాయం 1 తో మొదలుపెట్టి చిన్న వివరణ చదువు.",
    "ప్రతి అధ్యాయంలో చిన్న కార్యక్రమం చేయి (భాగాలను తాకి ప్రయత్నించు).",
    "నేర్చుకున్నది పరీక్షించుకోవడానికి Quiz Vault లో క్విజ్ చేయి."
   ]
  }
 },
 "bcs-lite-v3": {
  "hi": {
   "goal": "कुछ छोटी गतिविधियाँ जो दिखाती हैं तुम्हारी याददाश्त, ध्यान और एकाग्रता कैसी है। इसमें कोई फ़ेल नहीं होता।",
   "steps": [
    "अपनी जानकारी भरो (या किसी बड़े से मदद लो)।",
    "हर गतिविधि एक लाइन में बताती है क्या करना है।",
    "आराम से अपना सबसे अच्छा करो — फिर अपनी रिपोर्ट देखो।"
   ]
  },
  "te": {
   "goal": "నీ జ్ఞాపకశక్తి, శ్రద్ధ, ఏకాగ్రత ఎలా ఉన్నాయో చూపించే కొన్ని చిన్న కార్యక్రమాలు. ఇందులో ఎవరూ ఫెయిల్ అవ్వరు.",
   "steps": [
    "నీ వివరాలు నింపు (లేదా పెద్దవాళ్ళ సహాయం తీసుకో).",
    "ప్రతి కార్యక్రమం ఏం చేయాలో ఒక లైన్‌లో చెబుతుంది.",
    "నెమ్మదిగా నీ ఉత్తమ ప్రయత్నం చేయి — తర్వాత నీ రిపోర్ట్ చూడు."
   ]
  }
 }
});
