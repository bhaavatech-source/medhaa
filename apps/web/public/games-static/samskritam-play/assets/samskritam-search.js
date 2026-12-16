(function (root) {
  const consonants = new Map([
    ["क", "k"], ["ख", "kh"], ["ग", "g"], ["घ", "gh"], ["ङ", "ṅ"],
    ["च", "c"], ["छ", "ch"], ["ज", "j"], ["झ", "jh"], ["ञ", "ñ"],
    ["ट", "ṭ"], ["ठ", "ṭh"], ["ड", "ḍ"], ["ढ", "ḍh"], ["ण", "ṇ"],
    ["त", "t"], ["थ", "th"], ["द", "d"], ["ध", "dh"], ["न", "n"],
    ["प", "p"], ["फ", "ph"], ["ब", "b"], ["भ", "bh"], ["म", "m"],
    ["य", "y"], ["र", "r"], ["ल", "l"], ["व", "v"], ["श", "ś"],
    ["ष", "ṣ"], ["स", "s"], ["ह", "h"], ["ळ", "ḷ"]
  ]);
  const vowels = new Map([
    ["अ", "a"], ["आ", "ā"], ["इ", "i"], ["ई", "ī"], ["उ", "u"],
    ["ऊ", "ū"], ["ऋ", "ṛ"], ["ॠ", "ṝ"], ["ऌ", "ḷ"], ["ॡ", "ḹ"],
    ["ए", "e"], ["ऐ", "ai"], ["ओ", "o"], ["औ", "au"]
  ]);
  const vowelSigns = new Map([
    ["ा", "ā"], ["ि", "i"], ["ी", "ī"], ["ु", "u"], ["ू", "ū"],
    ["ृ", "ṛ"], ["ॄ", "ṝ"], ["ॢ", "ḷ"], ["ॣ", "ḹ"], ["े", "e"],
    ["ै", "ai"], ["ो", "o"], ["ौ", "au"]
  ]);
  const marks = new Map([["ं", "ṃ"], ["ँ", "m̐"], ["ः", "ḥ"], ["ऽ", "'"], ["ॐ", "oṃ"]]);

  function romanize(text) {
    let result = "";
    let pendingConsonant = false;

    for (const character of text) {
      if (consonants.has(character)) {
        if (pendingConsonant) result = result.slice(0, -1);
        result += consonants.get(character) + "a";
        pendingConsonant = true;
      } else if (character === "्") {
        if (pendingConsonant) result = result.slice(0, -1);
        pendingConsonant = false;
      } else if (vowelSigns.has(character)) {
        if (pendingConsonant) result = result.slice(0, -1);
        result += vowelSigns.get(character);
        pendingConsonant = false;
      } else if (vowels.has(character)) {
        result += vowels.get(character);
        pendingConsonant = false;
      } else if (marks.has(character)) {
        result += marks.get(character);
        pendingConsonant = false;
      } else {
        result += character;
        pendingConsonant = false;
      }
    }

    return result;
  }

  function normalize(text) {
    return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  }

  function containsTerm(text, term) {
    if (term.includes(" ")) return text.includes(term);
    return text.split(/[^\p{L}\p{N}]+/u).some((word) => word.startsWith(term));
  }

  function matches(text, query) {
    const needle = normalize(query);
    if (!needle) return true;

    const romanizedNeedle = normalize(romanize(query));
    const candidate = normalize(text);
    const romanizedCandidate = normalize(romanize(text));

    return containsTerm(candidate, needle) ||
      containsTerm(candidate, romanizedNeedle) ||
      containsTerm(romanizedCandidate, needle) ||
      containsTerm(romanizedCandidate, romanizedNeedle);
  }

  root.SamskritamSearch = { matches };
})(globalThis);
