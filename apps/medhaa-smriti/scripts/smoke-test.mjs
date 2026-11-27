import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const webDir = resolve(projectDir, 'www');
const deityArtwork = [
  'balarama.webp', 'ganapati.webp', 'kartikeya.webp', 'krishna.webp',
  'kurma.webp', 'lakshmi.webp', 'matsya.webp', 'narasimha.webp',
  'shiva-family.webp', 'shiva-parvati.webp', 'varaha.webp', 'vishnu.webp',
  'vamana.webp', 'parashurama.webp', 'rama.webp', 'buddha.webp', 'kalki.webp'
];
for (const filename of deityArtwork) {
  const image = await readFile(resolve(webDir, 'puranic-art', filename));
  assert(image.byteLength > 10000, `${filename} is present as a real image asset`);
}
const html = await readFile(resolve(webDir, 'index.html'), 'utf8');
for (const asset of ['space-sky.svg', 'space-card-back.svg', 'world-ocean.svg', 'world-garden.svg', 'world-travel.svg', 'world-card-backs.svg']) {
  assert.match(await readFile(resolve(webDir, asset), 'utf8'), /<svg\b/);
}
const dom = new JSDOM(html, {
  url: 'https://medhaa.net/games-static/smriti/',
  runScripts: 'outside-only',
  pretendToBeVisual: true,
});
const { window } = dom;
const { document } = window;
window.HTMLElement.prototype.scrollIntoView = () => {};
window.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
window.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
let activeTimer = null;
window.setInterval = callback => { activeTimer = callback; return 1; };
window.clearInterval = () => { activeTimer = null; };
function tick(seconds) {
  for (let index = 0; index < seconds; index++) activeTimer?.();
}

window.eval(`${await readFile(resolve(webDir, 'game.js'), 'utf8')}\nwindow.testCatalog = { worlds: WORLD_LIST, portraits: PORTRAITS };`);
for (const [id, expected] of [['ramayana', 25], ['mahabharata', 19], ['ayodhya', 11], ['vanara_allies', 9], ['pandava_circle', 9], ['devatas', 14]]) {
  const world = window.testCatalog.worlds.find(world => world.id === id);
  assert.equal(world.characters.length, expected);
  assert.equal(new Set(world.characters).size, expected, `${id} contains distinct identities`);
  for (const character of world.characters) {
    const portrait = window.testCatalog.portraits[character];
    assert(portrait?.image && portrait.name);
    const image = await readFile(resolve(webDir, portrait.image));
    assert(image.byteLength > 512, `${character} has bundled artwork`);
  }
}
const ramayanaPool = window.testCatalog.worlds.find(world => world.id === 'ramayana').characters;
assert(!ramayanaPool.some(id => /ahalya|bharata|satrughna/.test(id)), 'conflicting labels are excluded');
const packagedRamayana = await readdir(resolve(webDir, 'ramayana'));
for (const filename of ['ahalya.webp', 'bharata.webp', 'satrughna.webp', 'Akshya-kumara.webp', 'atikaaya.webp', 'nikumbha.webp', 'prahastha.webp']) {
  assert(!packagedRamayana.includes(filename), `${filename} is not shipped as an unused asset`);
}
assert(!(await readdir(resolve(webDir, 'puranic-art'))).some(filename => /\.jpe?g$/i.test(filename)), 'unused sage crops are not packaged');
const packagedArt = await readdir(resolve(webDir, 'puranic-art'));
for (const filename of ['arjuna.webp', 'draupadi.webp', 'hanuman.webp', 'sita.webp', 'yudhishthira.webp']) {
  assert(!packagedArt.includes(filename), `${filename} is superseded and not shipped`);
}
assert((await readFile(resolve(webDir, 'smriti-art.webp'))).byteLength > 0);

function startWorld(id) {
  const playButton = document.querySelector(`.world[data-id="${id}"] .world-play`);
  assert(playButton, `world ${id} is present`);
  playButton.click();
}

for (const id of ['puranic_family', 'shiva_family', 'vishnu_forms', 'puranic_adversaries', 'govardhana_sequence']) {
  assert.equal(document.querySelector(`.world[data-id="${id}"]`), null, `${id} is removed`);
}
assert.deepEqual([...document.querySelectorAll('.world')].slice(-2).map(world => world.dataset.id), ['divine_families', 'divine_forms']);
startWorld('divine_families');
for (const [id, label] of [['hardest1Btn', 'Expert'], ['hardest2Btn', 'Master'], ['hardest3Btn', 'Legend']]) {
  const button = document.getElementById(id);
  assert.equal(button.textContent, label);
  assert(button.getAttribute('aria-label').startsWith(label));
  assert(!button.title.includes('Hardest'));
}
let cards = [...document.querySelectorAll('.card')];
assert.equal(cards.length, 16, 'combined families contain eight picture pairs');
assert(cards.every(card => card.querySelector('img.puranic-art') && !card.querySelector('svg')));
const firstCard = cards[0];
const matchingCard = cards.find(card => card !== firstCard && card.dataset.val === firstCard.dataset.val);
assert(cards.every(card => !card.querySelector('img').hasAttribute('src')), 'hidden card images are not requested');
assert.equal(firstCard.querySelector('img').dataset.src, matchingCard.querySelector('img').dataset.src);
firstCard.click();
assert(firstCard.querySelector('img').hasAttribute('src'), 'first flip requests that image');
assert(!firstCard.querySelector('img').hasAttribute('data-src'));
matchingCard.click();
assert(firstCard.classList.contains('matched'));
const fact = document.getElementById('matchFact');
assert(fact.hidden, 'picture matches do not show relation paragraphs');
document.getElementById('hardBtn').click();
assert.equal(document.querySelectorAll('.card').length, 16, 'basic Hard still matches family pictures in pairs');
document.getElementById('backBtn').click();
startWorld('divine_forms');
cards = [...document.querySelectorAll('.card')];
assert.equal(cards.length, 20, 'basic Hard contains ten avatar pairs');
assert(cards.every(card => card.querySelector('img.puranic-art') && !card.querySelector('svg')));
document.getElementById('easyBtn').click();
const originalRandom = window.Math.random;
const selectedAvatars = new Set();
const selections = new Set();
let seed = 1729;
window.Math.random = () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};
for (let round = 1; round <= 20; round++) {
  document.getElementById('shuffleBtn').click();
  const roundCards = [...document.querySelectorAll('.card')];
  assert.equal(roundCards.length, 16, 'Easy selects eight pairs');
  const identities = [...new Set(roundCards.map(card => card.dataset.val))].sort();
  assert.equal(identities.length, 8, 'Easy leaves two avatars out');
  for (const id of identities) {
    assert.equal(roundCards.filter(card => card.dataset.val === id).length, 2);
    selectedAvatars.add(id);
  }
  selections.add(identities.join(','));
}
window.Math.random = originalRandom;
assert.equal(selectedAvatars.size, 10, 'all ten avatars participate across shuffled rounds');
assert(selections.size > 1, 'selection varies across rounds');
document.getElementById('mediumBtn').click();
assert.equal(document.querySelectorAll('.card').length, 20, 'basic Medium has ten pairs');
document.getElementById('hardBtn').click();
assert.equal(document.querySelectorAll('.card').length, 20, 'basic Hard caps at ten available pairs');
for (const [id, count] of [['ramayana', 24], ['mahabharata', 24], ['ayodhya', 22], ['vanara_allies', 18], ['pandava_circle', 18], ['devatas', 24]]) {
  document.getElementById('backBtn').click();
  startWorld(id);
  const epicCards = [...document.querySelectorAll('.card')];
  assert.equal(epicCards.length, count);
  assert(epicCards.every(card => card.querySelector('img.puranic-art') && !card.querySelector('svg')));
  for (const card of epicCards) {
    await readFile(resolve(webDir, card.querySelector('img').dataset.src));
  }
}
for (const id of ['garden_blooms', 'travel_kit']) {
  document.getElementById('backBtn').click();
  startWorld(id);
  assert.equal(document.querySelectorAll('.card').length, 24, `${id} has twelve basic Hard pairs`);
}

assert.equal(document.querySelector('.world[data-id="govardhana_sequence"]'), null);

document.getElementById('backBtn').click();
startWorld('animal_safari');
cards = [...document.querySelectorAll('.card')];
assert.equal(cards.length, 24, 'classic basic Hard world has twelve pairs');
assert(cards.every(card => !card.classList.contains('story-card')));

function completeRound() {
  const remaining = [...document.querySelectorAll('.card:not(.matched)')];
  const identities = new Set(remaining.map(card => card.dataset.val));
  for (const id of identities) {
    remaining.filter(card => card.dataset.val === id).forEach(card => card.click());
  }
  assert(document.getElementById('winOverlay').classList.contains('show'));
}

document.getElementById('easyBtn').click();
assert(document.getElementById('hardest1Btn').disabled, 'advanced stages start locked');
window.setDifficulty('hardest1');
assert.equal(document.querySelectorAll('.card').length, 16, 'logic rejects a locked stage');
window.winGame();
assert.equal(window.localStorage.getItem('smriti-completed-levels-v1'), null, 'unfinished round records no completion');
assert.equal(window.localStorage.getItem('smriti-best-results-v1'), null, 'unfinished rounds record no personal best');
document.getElementById('nextLevelBtn').click();
assert.equal(document.querySelectorAll('.card').length, 16, 'Next Level cannot skip an unfinished round');
cards = [...document.querySelectorAll('.card')];
const wrongCard = cards.find(card => card.dataset.val !== cards[0].dataset.val);
cards[0].click();
cards[0].click();
assert.equal(document.getElementById('hudMoves').textContent, 'Moves: 0', 'same card cannot count twice');
wrongCard.click();
await new Promise(resolvePromise => setTimeout(resolvePromise, 750));
assert(!cards[0].classList.contains('flipped') && !wrongCard.classList.contains('flipped'));
cards[0].click();
wrongCard.click();
document.getElementById('mediumBtn').click();
await new Promise(resolvePromise => setTimeout(resolvePromise, 750));
cards = [...document.querySelectorAll('.card')];
assert(cards.every(card => !card.classList.contains('flipped')), 'stale mismatch does not mutate new board');
const mediumPair = cards.filter(card => card.dataset.val === cards[0].dataset.val);
assert.equal(mediumPair.length, 2);
mediumPair.forEach(card => card.click());
assert(mediumPair.every(card => card.classList.contains('matched')), 'basic Medium matches two identical pictures');
document.getElementById('easyBtn').click();
tick(20);
completeRound();
assert.deepEqual(JSON.parse(window.localStorage.getItem('smriti-best-results-v1')).animal_safari.easy, { time: 20, moves: 8, matchSize: 2, groups: 8 });
assert.equal(document.getElementById('bestResult').textContent, 'Best 20s · Fewest 8 moves');
assert(document.getElementById('hardest1Btn').disabled, 'Easy alone does not unlock advanced levels');
document.getElementById('nextLevelBtn').click();
assert.equal(document.querySelectorAll('.card').length, 20, 'Next Level opens pair-matching Medium after Easy');
completeRound();
assert(document.getElementById('hardest1Btn').disabled, 'Easy and Medium still do not unlock advanced levels');
document.getElementById('nextLevelBtn').click();
cards = [...document.querySelectorAll('.card')];
const hardPair = cards.filter(card => card.dataset.val === cards[0].dataset.val);
assert.equal(hardPair.length, 2);
hardPair.forEach(card => card.click());
assert(hardPair.every(card => card.classList.contains('matched')));
completeRound();
assert(!document.getElementById('hardest1Btn').disabled, 'all basic completions unlock Hardest 1');
assert(document.getElementById('hardest2Btn').disabled);
assert(document.getElementById('hardest3Btn').disabled);
for (const [level, count, copies] of [['hardest1', 24, 3], ['hardest2', 40, 4], ['hardest3', 48, 4]]) {
  document.getElementById('nextLevelBtn').click();
  assert.equal(document.getElementById(`${level}Btn`).getAttribute('aria-pressed'), 'true');
  cards = [...document.querySelectorAll('.card')];
  assert.equal(cards.length, count);
  for (const id of new Set(cards.map(card => card.dataset.val))) {
    assert.equal(cards.filter(card => card.dataset.val === id).length, copies);
  }
  const group = cards.filter(card => card.dataset.val === cards[0].dataset.val);
  group.slice(0, copies - 1).forEach(card => card.click());
  assert(group.every(card => !card.classList.contains('matched')), 'advanced stage waits for the full group');
  group[copies - 1].click();
  assert(group.every(card => card.classList.contains('matched')));
  completeRound();
}
assert(document.getElementById('nextLevelBtn').hidden, 'Next Level hides after all stages are finished');
document.getElementById('easyBtn').click();
tick(30);
cards = [...document.querySelectorAll('.card')];
cards[0].click();
cards.find(card => card.dataset.val !== cards[0].dataset.val).click();
await new Promise(resolvePromise => setTimeout(resolvePromise, 750));
completeRound();
assert.deepEqual(JSON.parse(window.localStorage.getItem('smriti-best-results-v1')).animal_safari.easy, { time: 20, moves: 8, matchSize: 2, groups: 8 }, 'worse replay preserves both bests');
document.getElementById('easyBtn').click();
tick(10);
cards = [...document.querySelectorAll('.card')];
cards[0].click();
cards.find(card => card.dataset.val !== cards[0].dataset.val).click();
await new Promise(resolvePromise => setTimeout(resolvePromise, 750));
completeRound();
assert.deepEqual(JSON.parse(window.localStorage.getItem('smriti-best-results-v1')).animal_safari.easy, { time: 10, moves: 8, matchSize: 2, groups: 8 }, 'time and move records update independently');
const savedResults = window.localStorage.getItem('smriti-best-results-v1');
const savedProgress = window.localStorage.getItem('smriti-completed-levels-v1');
assert.deepEqual(JSON.parse(savedProgress).animal_safari, ['easy', 'medium', 'hard', 'hardest1', 'hardest2', 'hardest3']);
document.getElementById('backBtn').click();
startWorld('divine_forms');
assert(document.getElementById('hardest1Btn').disabled, 'unlocks do not leak into another world');
assert.equal(document.querySelectorAll('.card').length, 16, 'switching to locked world resets to Easy');
const gameCode = await readFile(resolve(webDir, 'game.js'), 'utf8');
for (const stored of [savedProgress, '{invalid JSON', 'null']) {
  const restored = new JSDOM(html, { url: 'https://medhaa.net/games-static/smriti/', runScripts: 'outside-only' });
  restored.window.HTMLElement.prototype.scrollIntoView = () => {};
  restored.window.localStorage.setItem('smriti-completed-levels-v1', stored);
  restored.window.localStorage.setItem('smriti-best-results-v1', stored === savedProgress ? savedResults : stored);
  restored.window.eval(gameCode);
  restored.window.document.querySelector('.world[data-id="animal_safari"] .world-play').click();
  assert.equal(restored.window.document.getElementById('hardest3Btn').disabled, stored !== savedProgress, 'progress restores safely');
  assert.equal(restored.window.document.getElementById('bestResult').hidden, stored !== savedProgress, 'best results restore safely');
  restored.window.close();
}

const legacy = new JSDOM(html, { url: 'https://medhaa.net/games-static/smriti/', runScripts: 'outside-only' });
legacy.window.HTMLElement.prototype.scrollIntoView = () => {};
legacy.window.localStorage.setItem('smriti-best-results-v1', JSON.stringify({ animal_safari: {
  easy: { time: 5, moves: 8 }, medium: { time: 1, moves: 1, matchSize: 3 }, hard: { time: 1, moves: 1 }
}, ramayana: { easy: { time: 1, moves: 3, matchSize: 2, groups: 3 } } }));
legacy.window.eval(gameCode);
legacy.window.document.querySelector('.world[data-id="animal_safari"] .world-play').click();
assert.equal(legacy.window.document.getElementById('bestResult').textContent, 'Best 5s · Fewest 8 moves');
legacy.window.document.getElementById('mediumBtn').click();
assert(legacy.window.document.getElementById('bestResult').hidden, 'old triple-matching Medium record is excluded');
legacy.window.document.getElementById('hardBtn').click();
assert(legacy.window.document.getElementById('bestResult').hidden, 'untagged legacy Hard record is excluded');
legacy.window.document.getElementById('backBtn').click();
legacy.window.document.querySelector('.world[data-id="ramayana"] .world-play').click();
assert(legacy.window.document.getElementById('bestResult').hidden, 'old three-pair epic record is excluded');
legacy.window.close();

document.getElementById('backBtn').click();
startWorld('space_quest');
document.getElementById('easyBtn').click();
assert.equal(document.body.dataset.world, 'space_quest');
assert.equal(document.getElementById('goalPill').textContent, 'Match 2 · 0/8');
const sound = document.getElementById('soundBtn');
assert.equal(sound.getAttribute('aria-pressed'), 'true');
sound.click();
assert.equal(sound.getAttribute('aria-pressed'), 'false');
sound.click();
assert.equal(sound.getAttribute('aria-pressed'), 'true');
cards = [...document.querySelectorAll('.card')];
const spacePair = cards.filter(card => card.dataset.val === cards[0].dataset.val);
spacePair.forEach(card => card.click());
assert(document.querySelector('.match-burst span'), 'Space Quest renders a match burst');
assert.equal(document.getElementById('gameArea').style.getPropertyValue('--match-progress'), '12.5%');
completeRound();
assert.equal(document.querySelector('#winOverlay h3').textContent, 'Orbit complete!');
document.querySelectorAll('.celebrate-overlay').forEach(overlay => overlay.remove());
window.matchMedia = () => ({ matches: true });
window.celebrate();
assert.equal(document.querySelector('.celebrate-overlay'), null, 'reduced motion skips confetti');
window.matchMedia = () => ({ matches: false });

const openedUrls = [];
window.open = url => { openedUrls.push(url); return {}; };
window.eval(await readFile(resolve(webDir, 'external-links.js'), 'utf8'));

const websiteLink = document.querySelector('a[data-external-link][href="https://medhaa.net"]');
assert(websiteLink, 'clickable website footer link exists');
websiteLink.click();
const gate = document.querySelector('.link-gate');
assert(gate?.hasAttribute('open'), 'external links require adult confirmation');
const questionText = gate.querySelector('#link-gate-question').textContent;
const numbers = questionText.match(/(\d+) \+ (\d+)/);
assert(numbers, 'adult check provides a simple arithmetic question');
const answer = Number(numbers[1]) + Number(numbers[2]);
const gateForm = gate.querySelector('form');
gate.querySelector('#link-gate-answer').value = String(answer - 1);
gateForm.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
assert.equal(openedUrls.length, 0, 'incorrect adult check does not open the site');
gate.querySelector('#link-gate-answer').value = String(answer);
gateForm.dispatchEvent(new window.Event('submit', { bubbles: true, cancelable: true }));
await new Promise(resolvePromise => setTimeout(resolvePromise, 0));
assert.equal(openedUrls[0], 'https://medhaa.net/');

const feedbackLink = document.querySelector('a[data-external-link][href="https://medhaa.net/medhaa-feedback.html"]');
assert(feedbackLink, 'feedback form link exists');
feedbackLink.click();
assert(gate.hasAttribute('open'), 'feedback form also requires adult confirmation');

document.getElementById('backBtn').click();
window.matchMedia = () => ({ matches: true });
let auditedRounds = 0;
for (const world of window.testCatalog.worlds) {
  startWorld(world.id);
  for (const [level, copies, maximumGroups] of [['easy', 2, 8], ['medium', 2, 10], ['hard', 2, 12], ['hardest1', 3, 8], ['hardest2', 4, 10], ['hardest3', 4, 12]]) {
    const button = document.getElementById(`${level}Btn`);
    assert(!button.disabled, `${world.id}/${level} unlocks in order`);
    button.click();
    const roundCards = [...document.querySelectorAll('#board .card')];
    const identities = new Set(roundCards.map(card => card.dataset.val));
    assert(identities.size > 0 && identities.size <= maximumGroups);
    assert.equal(roundCards.length, identities.size * copies);
    for (const id of identities) {
      assert.equal(roundCards.filter(card => card.dataset.val === id).length, copies);
    }
    completeRound();
    assert(roundCards.every(card => card.disabled && card.classList.contains('matched')));
    const completion = JSON.parse(window.localStorage.getItem('smriti-completed-levels-v1'))[world.id];
    const allCompleted = ['easy', 'medium', 'hard', 'hardest1', 'hardest2', 'hardest3'].every(candidate => completion.includes(candidate));
    assert.equal(document.getElementById('nextLevelBtn').hidden, allCompleted);
    auditedRounds++;
  }
  document.getElementById('backBtn').click();
}
console.log(`PASS: ${window.testCatalog.worlds.length} worlds / ${auditedRounds} completed stages; assets, progression, records, effects, reduced motion and adult-gated links.`);
window.close();