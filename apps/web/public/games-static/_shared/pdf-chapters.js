/* Medhā · PDF chapter reader
   Reads a PDF in the browser with PDF.js. The file is never uploaded:
   everything below runs on the reader's own device.

   window.MedhaPdf.readChapters(file, onProgress, opts) -> Promise

   opts: { fromPage, toPage }   // optional, limits what is read

   Success: { ok:true, docTitle, pageCount, readFrom, readTo, source, note,
              chapters:[{ title, depth, fromPage, toPage, terms:[...] }] }
   Failure: { ok:false, reason, message }
*/
import * as pdfjsLib from './pdfjs/pdf.min.mjs';

pdfjsLib.GlobalWorkerOptions.workerSrc =
  new URL('./pdfjs/pdf.worker.min.mjs', import.meta.url).href;

const MAX_BYTES = 40 * 1024 * 1024;   // 40 MB
const MAX_PAGES_SCANNED = 600;        // stop reading text beyond this
const MAX_ITEMS = 150;
const MAX_CHAPTER_CHARS = 120000;  // a very long chapter is trimmed in the reading panel                // most entries offered in the picker

/* Ordinary words, plus the debris that web-sourced PDFs leave in every footer. */
const STOP = new Set((
  'a about above after again against all along also although am an and another any are around as at '
+ 'available be because been before behind being below besides between both but by can cannot could '
+ 'did do does doing done down during each either else enough even every few first for from further '
+ 'get give given go goes going got had has have having he her here hers herself him himself his how '
+ 'however if in including inside instead into is it its itself just last later least less let like '
+ 'likely made make makes making many may me might more moreover most much must my myself near need '
+ 'neither next no nor not now of off often on once one only onto or other others otherwise our ours '
+ 'ourselves out outside over own particular per perhaps rather really same second see seem seems '
+ 'seen several shall she should show shown since so some something still such than that the their '
+ 'theirs them themselves then there therefore these they third this those though through thus to '
+ 'together too toward towards under unless until up upon us use used uses using usually very was '
+ 'way we well were what when where whereas whether which while who whom whose why will with within '
+ 'without would yet you your yours yourself yourselves '
// document furniture
+ 'chapter chapters section sections subsection unit units lesson lessons part parts module modules '
+ 'page pages figure figures fig table tables box boxes example examples exercise exercises question '
+ 'questions answer answers note notes summary introduction conclusion contents index glossary '
+ 'appendix bibliography references reference further reading review edition volume vol chap '
// web and citation debris
+ 'http https www com org net edu html htm php pdf wiki wikipedia wikibooks commons retrieved '
+ 'accessed doi isbn url link links image images file files upload uploads index title oldid curid '
+ 'cite citation source sources copyright license licence creative attribution sharealike '
// number words
+ 'one two three four five six seven eight nine ten zero'
).split(/\s+/));

/* ---------- small helpers ---------- */

function cleanTitle(s) {
  return String(s || '')
    .replace(/\s+/g, ' ')
    .replace(/[.·•\s]{3,}\s*\d+\s*$/, '')  // dot leaders + page number
    .replace(/\s+\d{1,4}$/, '')                      // bare trailing page number
    .replace(/^[\s.•·-]+/, '')
    .trim()
    .slice(0, 120);
}

function stripNoise(text) {
  return String(text || '')
    .replace(/https?:\/\/\S+/gi, ' ')
    .replace(/\bwww\.\S+/gi, ' ')
    .replace(/\b[\w.-]+\.(?:com|org|net|edu|gov|io|in)\b/gi, ' ')
    .replace(/\b[\w.-]+@[\w.-]+\b/g, ' ');
}

function countWords(text) {
  const counts = new Map();
  const words = stripNoise(text).toLowerCase()
    .match(/[a-zÀ-ɏ][a-zÀ-ɏ'-]{3,}/g) || [];
  for (const w of words) {
    const t = w.replace(/^'+|'+$/g, '');
    if (t.length < 4 || STOP.has(t)) continue;
    counts.set(t, (counts.get(t) || 0) + 1);
  }
  return counts;
}

/* Pick the words that mark THIS chapter out from the rest of the book.
   A word in every chapter is a running header, not a topic, so it scores low. */
function distinctiveTerms(counts, docFreq, chapterCount, n) {
  const N = Math.max(1, chapterCount);
  const scored = [];
  for (const [term, c] of counts) {
    if (c < 2) continue;
    const df = docFreq.get(term) || 1;
    if (N >= 4 && df > N * 0.6) continue;          // appears nearly everywhere: furniture
    scored.push([term, c * Math.log(1 + N / df)]);
  }
  scored.sort((a, b) => b[1] - a[1]);
  return scored.slice(0, n || 8).map(([t]) => t);
}

/* Group a page's text items into rows. PDF.js reports fontName as an internal id
   with no weight in it, so each run keeps its id and emphasis is worked out later
   by comparing against the font most of the book is set in. */
function pageRows(items) {
  const rows = new Map();
  for (const it of items) {
    const str = it.str || '';
    if (!str) continue;
    const tr = it.transform || [0, 0, 0, 0, 0, 0];
    const y = Math.round(tr[5] / 2) * 2;
    const x = tr[4];
    const size = Math.abs(tr[0]) || it.height || 0;
    const row = rows.get(y) || { y, runs: [], size: 0, endX: null };
    // Many PDFs space words by position rather than by a space character.
    if (row.endX !== null && size && x - row.endX > size * 0.18) {
      const prev = row.runs[row.runs.length - 1];
      if (prev && !/\s$/.test(prev.t) && !/^\s/.test(str)) row.runs.push({ t: ' ', f: prev.f });
    }
    const last = row.runs[row.runs.length - 1];
    if (last && last.f === it.fontName) last.t += str;
    else row.runs.push({ t: str, f: it.fontName });
    if (size > row.size) row.size = size;
    row.endX = x + (it.width || 0);
    rows.set(y, row);
  }
  const out = [];
  for (const r of [...rows.values()].sort((a, b) => b.y - a.y)) {
    r.runs = r.runs.map(x => ({ t: x.t.replace(/\s+/g, ' '), f: x.f })).filter(x => x.t.length);
    r.text = r.runs.map(x => x.t).join('').replace(/\s+/g, ' ').trim();
    if (r.text) out.push(r);
  }
  return out;
}

function pageLines(items) { return pageRows(items).map(r => ({ text: r.text, size: r.size })); }

/* Turn a page's rows into reading blocks: headings, paragraphs, nothing else.
   Wrapped lines are joined back into paragraphs; a big vertical gap starts a new one. */
function rowsToBlocks(rows, bodySize, skip, bodyFont) {
  const emph = (run) => !!bodyFont && run.f !== bodyFont && !!run.t.trim();
  const blocks = [];
  let para = null;
  // Line spacing is measured between body-sized rows only: heading gaps are much
  // larger and would otherwise hide the smaller jump that marks a new paragraph.
  const gaps = [];
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1], b = rows[i];
    if (bodySize && (a.size > bodySize * 1.15 || b.size > bodySize * 1.15)) continue;
    gaps.push(Math.abs(a.y - b.y));
  }
  gaps.sort((a, b) => a - b);
  const normalGap = gaps.length ? gaps[Math.floor(gaps.length * 0.3)] : 0;
  const flush = () => { if (para && para.runs.length) blocks.push(para); para = null; };

  for (let i = 0; i < rows.length; i++) {
    const r = rows[i];
    const t = r.text;
    if (!t) continue;
    if (skip && skip.has(t)) continue;                                        // running header or footer
    if (/^[\s.\u2022\u00b7-]*\d{1,4}[\s.\u2022\u00b7-]*$/.test(t)) continue;   // a bare page number
    const words = t.split(' ').length;
    const solid = r.runs.filter(x => x.t.trim());
    const allEmph = solid.length > 0 && solid.every(emph);
    const big = bodySize > 0 && r.size >= bodySize * 1.18;
    const veryBig = bodySize > 0 && r.size >= bodySize * 1.5;
    const heading = (t.length <= 95 && words <= 14 && (big || (allEmph && !/[.!?,;:]$/.test(t)))) || HEADING_RE.test(t);
    if (heading) { flush(); blocks.push({ kind: 'h', runs: [{ t, b: false }], big: !!veryBig }); continue; }
    const gapBefore = i > 0 ? Math.abs(rows[i - 1].y - r.y) : 0;
    const prevEnded = i > 0 && /[.!?:]$/.test(rows[i - 1].text);
    if (para && normalGap && gapBefore > normalGap * 1.25 && prevEnded) flush();
    if (!para) para = { kind: 'p', runs: [] };
    if (para.runs.length && !/\s$/.test(para.runs[para.runs.length - 1].t) && !/^\s/.test(r.runs[0].t))
      para.runs.push({ t: ' ', b: false });
    for (const run of r.runs) para.runs.push({ t: run.t, b: emph(run) });
  }
  flush();
  return blocks;
}

function blocksText(blocks) {
  return blocks.map(b => b.runs.map(r => r.t).join('')).join('\n');
}

/* Safe HTML for the reading panel. The module escapes, so callers can insert this directly. */
function escHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
function runsHtml(runs) {
  let out = '', buf = '', bold = false;
  const push = () => {
    if (!buf) return;
    if (bold) {
      const m = buf.match(/^(\s*)([\s\S]*?)(\s*)$/);
      out += m[1] + (m[2] ? '<b>' + escHtml(m[2]) + '</b>' : '') + m[3];
    } else out += escHtml(buf);
    buf = '';
  };
  for (const r of runs) { if (!!r.b !== bold) { push(); bold = !!r.b; } buf += r.t; }
  push();
  return out;
}
function blocksToHtml(blocks) {
  if (!blocks || !blocks.length) return '<p class="rb-empty">No text could be read for these pages.</p>';
  const parts = [];
  for (const b of blocks) {
    if (b.kind === 'page') parts.push('<div class="rb-page">page ' + escHtml(String(b.n)) + '</div>');
    else if (b.kind === 'h') parts.push('<h5 class="rb-h' + (b.big ? ' rb-h-big' : '') + '">' + runsHtml(b.runs) + '</h5>');
    else parts.push('<p class="rb-p">' + runsHtml(b.runs) + '</p>');
  }
  return parts.join('');
}

const HEADING_RE = /^(chapter|unit|lesson|section|part|module|topic)\s+([0-9]{1,3}|[ivxlcIVXLC]{1,6})\b/i;
const NUMBERED_RE = /^\d{1,2}(\.\d{1,2})?[.)\s]\s*[A-ZÀ-ɏ]/;

function looksLikeHeading(line, bodySize) {
  const t = line.text;
  if (!t || t.length < 3 || t.length > 90) return false;
  if (/[.!?]$/.test(t) && !HEADING_RE.test(t)) return false;
  if (HEADING_RE.test(t)) return true;
  const big = bodySize > 0 && line.size >= bodySize * 1.35;
  if (big && t.split(' ').length <= 12) return true;
  if (big && NUMBERED_RE.test(t)) return true;
  return false;
}

/* ---------- outline (the PDF's own table of contents) ---------- */

async function pageOfDest(doc, dest) {
  try {
    let d = dest;
    if (typeof d === 'string') d = await doc.getDestination(d);
    if (!Array.isArray(d) || !d.length) return null;
    return (await doc.getPageIndex(d[0])) + 1;
  } catch (_) { return null; }
}

async function fromOutline(doc, outline) {
  let level = outline;
  while (level.length === 1 && level[0].items && level[0].items.length > 1) level = level[0].items;
  if (level.length < 3) {
    const kids = level.flatMap(n => n.items || []);
    if (kids.length >= 3) level = kids;
  }
  const out = [];
  for (const node of level) {
    const title = cleanTitle(node.title);
    if (title) {
      out.push({ title, depth: 0, fromPage: await pageOfDest(doc, node.dest), toPage: null, terms: [] });
    }
    for (const kid of (node.items || [])) {          // one level of sub-topics
      const kt = cleanTitle(kid.title);
      if (!kt) continue;
      out.push({ title: kt, depth: 1, fromPage: await pageOfDest(doc, kid.dest), toPage: null, terms: [] });
      if (out.length >= MAX_ITEMS) return out;
    }
    if (out.length >= MAX_ITEMS) break;
  }
  return out;
}

/* ---------- main ---------- */

async function readChapters(file, onProgress, opts) {
  const say = (msg, pct) => { try { onProgress && onProgress(msg, pct); } catch (_) {} };
  opts = opts || {};

  if (!file) return { ok: false, reason: 'nofile', message: 'No file was chosen.' };
  if (!/\.pdf$/i.test(file.name || '') && file.type !== 'application/pdf')
    return { ok: false, reason: 'notpdf', message: 'That is not a PDF file. Choose a file ending in .pdf.' };
  if (file.size > MAX_BYTES)
    return { ok: false, reason: 'toobig',
             message: `This PDF is ${(file.size / 1048576).toFixed(0)} MB. Please use one under 40 MB, or type the chapters in yourself.` };

  let doc;
  try {
    say('Opening the PDF…', 2);
    const data = new Uint8Array(await file.arrayBuffer());
    doc = await pdfjsLib.getDocument({ data, isEvalSupported: false }).promise;
  } catch (e) {
    if (e && e.name === 'PasswordException')
      return { ok: false, reason: 'encrypted', message: 'This PDF is password protected, so it cannot be read here.' };
    return { ok: false, reason: 'broken', message: 'This PDF could not be opened. It may be damaged.' };
  }

  const pageCount = doc.numPages;
  let docTitle = '';
  try {
    const meta = await doc.getMetadata();
    docTitle = cleanTitle(meta && meta.info && meta.info.Title)
      .replace(/^Microsoft\s+Word\s*-\s*/i, '')
      .replace(/\.(pdf|docx?|odt|tex)$/i, '')
      .trim();
    if (docTitle.length < 3 || /^(untitled|unknown|document\d*|doc\d*|output|new document|pdf)$/i.test(docTitle))
      docTitle = '';
  } catch (_) {}

  // Which pages to read.
  let readFrom = Math.max(1, Math.min(pageCount, parseInt(opts.fromPage, 10) || 1));
  let readTo = parseInt(opts.toPage, 10) || pageCount;
  readTo = Math.max(readFrom, Math.min(pageCount, readTo));
  if (readTo - readFrom + 1 > MAX_PAGES_SCANNED) readTo = readFrom + MAX_PAGES_SCANNED - 1;

  // 1. Read the text, collecting headings as we go.
  const pageRowsOf = {};
  const pageBody = {};
  const headingHits = [];
  const edgeCount = new Map();
  const fontChars = new Map();
  let totalChars = 0;
  const span = readTo - readFrom + 1;

  for (let p = readFrom; p <= readTo; p++) {
    let items = [];
    try { items = (await doc.getPage(p).then(pg => pg.getTextContent())).items || []; } catch (_) {}
    const rows = pageRows(items);
    pageRowsOf[p] = rows;
    totalChars += rows.reduce((n, r) => n + r.text.length, 0);
    for (const r of rows) for (const run of r.runs) fontChars.set(run.f, (fontChars.get(run.f) || 0) + run.t.length);

    const sizes = rows.map(r => r.size).filter(Boolean).sort((a, b) => a - b);
    const bodySize = sizes.length ? sizes[Math.floor(sizes.length / 2)] : 0;
    pageBody[p] = bodySize;
    for (const r of rows) {
      if (looksLikeHeading({ text: r.text, size: r.size }, bodySize))
        headingHits.push({ page: p, title: cleanTitle(r.text), size: r.size });
    }
    // Running headers and footers live in the top and bottom rows of a page.
    for (const r of [rows[0], rows[1], rows[rows.length - 2], rows[rows.length - 1]]) {
      if (r && r.text) edgeCount.set(r.text, (edgeCount.get(r.text) || 0) + 1);
    }
    const done = p - readFrom + 1;
    if (done % 5 === 0 || p === readTo) say(`Reading page ${p} of ${readTo}\u2026`, 2 + Math.round((done / span) * 72));
  }

  // A line sitting at the edge of many pages is furniture, not content.
  const skip = new Set();
  for (const [text, n] of edgeCount) if (n >= Math.max(3, span * 0.25)) skip.add(text);

  // Most of a book is set in one font. Anything else inside a paragraph is emphasis.
  let bodyFont = null, mostChars = -1;
  for (const [f, n] of fontChars) if (n > mostChars) { mostChars = n; bodyFont = f; }

  const pageBlocks = {};
  const pageText = {};
  for (let p = readFrom; p <= readTo; p++) {
    const blocks = rowsToBlocks(pageRowsOf[p] || [], pageBody[p] || 0, skip, bodyFont);
    pageBlocks[p] = blocks;
    pageText[p] = blocksText(blocks);
    pageRowsOf[p] = null;
  }

  if (totalChars < 200 || totalChars / span < 40) {
    return { ok: false, reason: 'scanned', pageCount,
             message: 'This PDF looks like a scan or photographs of pages, so there is no text to read. You can still type the chapters in yourself.' };
  }

  // 2. Chapters: the PDF's own contents list first, headings as the fallback.
  say('Looking for chapters…', 84);
  let chapters = [];
  let source = 'headings';
  try {
    const outline = await doc.getOutline();
    if (outline && outline.length) {
      const all = await fromOutline(doc, outline);
      // Keep only what falls inside the pages actually read.
      const inRange = all.filter(c => !c.fromPage || (c.fromPage >= readFrom && c.fromPage <= readTo));
      if (inRange.filter(c => c.depth === 0).length >= 2) { chapters = inRange; source = 'outline'; }
    }
  } catch (_) {}

  if (!chapters.length && headingHits.length) {
    const explicit = headingHits.filter(h => HEADING_RE.test(h.title));
    const pool = explicit.length >= 2 ? explicit : headingHits;
    const seen = new Set();
    for (const h of pool) {
      const key = h.title.toLowerCase();
      if (!h.title || seen.has(key)) continue;
      seen.add(key);
      chapters.push({ title: h.title, depth: 0, fromPage: h.page, toPage: null, terms: [] });
      if (chapters.length >= MAX_ITEMS) break;
    }
  }

  if (!chapters.length) {
    return { ok: false, reason: 'nochapters', pageCount,
             message: 'The text was read, but no chapter headings could be found in it. You can type the chapters in yourself.' };
  }

  // 3. Page ranges. A chapter runs to the start of whatever comes next at its own level or above.
  say('Working out the page ranges…', 88);
  chapters.sort((a, b) => (a.fromPage || 0) - (b.fromPage || 0) || a.depth - b.depth);
  for (let i = 0; i < chapters.length; i++) {
    const c = chapters[i];
    if (!c.fromPage) continue;
    let end = readTo;
    for (let j = i + 1; j < chapters.length; j++) {
      const nx = chapters[j];
      if (!nx.fromPage || nx.fromPage <= c.fromPage) continue;
      if (nx.depth <= c.depth) { end = Math.max(c.fromPage, nx.fromPage - 1); break; }
    }
    c.toPage = Math.min(end, readTo);
  }

  // 4. The words that mark each chapter out, measured against the rest of the book.
  say('Picking out the key words…', 93);
  const tops = chapters.filter(c => c.depth === 0 && c.fromPage);
  const docFreq = new Map();
  const countsFor = new Map();
  const textOf = (c) => {
    let t = '';
    for (let p = c.fromPage; p <= Math.min(c.toPage || c.fromPage, readTo); p++) t += (pageText[p] || '') + '\n';
    return t;
  };
  for (const c of tops) {
    const counts = countWords(textOf(c));
    countsFor.set(c, counts);
    for (const term of counts.keys()) docFreq.set(term, (docFreq.get(term) || 0) + 1);
  }
  for (const c of chapters) {
    const body = textOf(c);
    const counts = countsFor.get(c) || countWords(body);
    c.terms = distinctiveTerms(counts, docFreq, tops.length, 8);
    // The real length of the chapter, so the game can show an honest reading time
    // instead of promising one.
    c.words = (body.match(/[^\s]+/g) || []).length;
  }

  // 5. The pages themselves, kept as headings and paragraphs so they can be read here.
  say('Laying out the pages\u2026', 97);
  for (const c of chapters) {
    if (!c.fromPage) { c.blocks = []; continue; }
    const out = [];
    let chars = 0, cut = false;
    for (let p = c.fromPage; p <= Math.min(c.toPage || c.fromPage, readTo); p++) {
      const blocks = pageBlocks[p] || [];
      if (!blocks.length) continue;
      out.push({ kind: 'page', n: p });
      for (const b of blocks) {
        out.push(b);
        chars += b.runs.reduce((n, r) => n + r.t.length, 0);
        if (chars > MAX_CHAPTER_CHARS) { cut = true; break; }
      }
      if (cut) break;
    }
    if (cut) out.push({ kind: 'p', runs: [{ t: '\u2026 the rest of this chapter was left out here because it is very long. Open the PDF itself to read on.', b: false }] });
    c.blocks = out;
  }

  let note = source === 'outline'
    ? 'Chapters came from the PDF’s own contents list.'
    : 'There was no contents list in this PDF, so the chapters were worked out from the headings. Check them before you start.';
  if (readFrom > 1 || readTo < pageCount) note += ` Pages ${readFrom} to ${readTo} were read, out of ${pageCount}.`;

  say('Done.', 100);
  try { doc.destroy(); } catch (_) {}
  return { ok: true, docTitle, pageCount, readFrom, readTo, source, chapters, note };
}

window.MedhaPdf = { readChapters, blocksToHtml };
