import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const projectDir = resolve(scriptDir, '..');
const sourceDir = resolve(projectDir, '../web/public/games-static/bhava-smriti');
const webDir = resolve(projectDir, 'www');

await rm(webDir, { recursive: true, force: true });
await mkdir(webDir, { recursive: true });

for (const file of ['game.js', 'style.css', 'bhava-responsive.css']) {
  await cp(resolve(sourceDir, file), resolve(webDir, file));
}
await cp(resolve(projectDir, 'game.js'), resolve(webDir, 'game.js'));
await cp(resolve(projectDir, 'assets/smriti-title-lossless.webp'), resolve(webDir, 'smriti-art.webp'));
const supersededPortraits = new Set(['arjuna.webp', 'draupadi.webp', 'hanuman.webp', 'sita.webp', 'yudhishthira.webp']);
await cp(resolve(projectDir, 'assets/puranic-art'), resolve(webDir, 'puranic-art'), {
  recursive: true,
  filter: path => !/\.jpe?g$/i.test(path) && !supersededPortraits.has(path.split(/[\\/]/).pop())
});
const heldBackPictures = new Set(['ahalya.webp', 'bharata.webp', 'satrughna.webp', 'Akshya-kumara.webp', 'atikaaya.webp', 'nikumbha.webp', 'prahastha.webp']);
for (const folder of ['ramayana', 'mahabharata']) {
  await cp(resolve(projectDir, 'assets', folder), resolve(webDir, folder), {
    recursive: true,
    filter: path => !heldBackPictures.has(path.split(/[\\/]/).pop())
  });
}
for (const asset of ['space-sky.svg', 'space-card-back.svg', 'world-ocean.svg', 'world-garden.svg', 'world-travel.svg', 'world-card-backs.svg']) {
  await cp(resolve(projectDir, 'assets', asset), resolve(webDir, asset));
}
await cp(resolve(projectDir, 'branding.css'), resolve(webDir, 'branding.css'));
let privacyHtml = await readFile(resolve(projectDir, '../web/public/privacy-policy.html'), 'utf8');
privacyHtml = privacyHtml
  .replace(/<a\b[^>]*href="(?:https?:\/\/|mailto:)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi, '$1')
  .replace(/<a\b[^>]*href="\/(?:usage-policy)?"[^>]*>([\s\S]*?)<\/a>/gi, '$1');
await writeFile(resolve(webDir, 'privacy-policy.html'), privacyHtml);

let html = await readFile(resolve(sourceDir, 'index.html'), 'utf8');
html = html
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, '')
  .replace(/^\s*<!-- MEDHAA-SEO(?:-EXTRA)?-INJECTED -->\s*$/gm, '')
  .replace(/^\s*<meta (?:property="(?:og:|twitter:)[^"]*"|name="(?:description|twitter:card)")[^>]*>\s*$/gm, '')
  .replace(/^\s*<link rel="canonical"[^>]*>\s*$/gm, '')
  .replace(/<title>[\s\S]*?<\/title>/i, '<title>Smṛti</title>')
  .replace(/^\s*<script src="(?:bhava-bridge\.js|\.\.\/bhava-session\.js|\.\.\/bhava-game-nav\.js|bhava-responsive\.js)"><\/script>\s*$/gm, '')
  .replace(/<script>document\.title = "Medhā-smṛti";<\/script>\s*/g, '')
  .replace(/<div class="logo">[\s\S]*?<\/div>/, '<div class="logo" aria-hidden="true"></div>')
  .replace('<h1>Medhā-smṛti</h1>', '<h1>Smṛti</h1>')
  .replace('<button class="btn ghost" id="hardBtn">Hard</button>', '<button class="btn ghost" id="hardBtn">Hard</button><button class="btn ghost" id="hardest1Btn" disabled>Expert</button><button class="btn ghost" id="hardest2Btn" disabled>Master</button><button class="btn ghost" id="hardest3Btn" disabled>Legend</button>')
  .replace('<section class="hero" id="heroBox">', '<section class="hero" id="heroBox"><img class="smriti-title-art" src="smriti-art.webp" alt="Smṛti memory-match artwork" decoding="async" fetchpriority="high">')
  .replace('<div class="pill" id="goalPill">Match all pairs</div>', '<div class="pill" id="goalPill">Match all pairs</div><div class="match-fact" id="matchFact" role="status" aria-live="polite" hidden></div>')
  .replace('<div class="board" id="board"></div>', '<p class="best-result" id="bestResult" hidden></p><div class="board" id="board"></div>')
  .replace('<div class="win-actions">', '<p class="best-result" id="winBestResult"></p><div class="win-actions"><button class="btn primary" id="nextLevelBtn" hidden>Next Level →</button>')
  .replace('</head>', '  <link rel="stylesheet" href="branding.css">\n</head>')
  .replace('</body>', '  <footer class="brand-credit"><span>By Bhāva Tech</span><a href="https://medhaa.net" data-external-link>Website: medhaa.net</a><span>Support: support@medhaa.net</span><a href="https://medhaa.net/medhaa-feedback.html" data-external-link>Share feedback</a><a href="privacy-policy.html">Privacy policy</a></footer>\n  <script src="external-links.js"></script>\n</body>');

await writeFile(resolve(webDir, 'index.html'), html);
await build({
  entryPoints: [resolve(projectDir, 'scripts/external-links.js')],
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: ['es2020'],
  outfile: resolve(webDir, 'external-links.js')
});
console.log(`Prepared standalone game bundle at ${webDir}`);
