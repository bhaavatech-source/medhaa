(() => {
  const scripts = [
    { id: 'off', label: 'English', lang: 'en' },
    { id: 'deva', label: 'Hindi', lang: 'hi' },
    { id: 'telu', label: 'Telugu', lang: 'te' },
    { id: 'knda', label: 'Kannada', lang: 'kn' },
    { id: 'mlym', label: 'Malayalam', lang: 'ml' },
    { id: 'beng', label: 'Bengali', lang: 'bn' },
    { id: 'orya', label: 'Odia', lang: 'or' },
    { id: 'gujr', label: 'Gujarati', lang: 'gu' },
    { id: 'taml', label: 'Tamil', lang: 'ta' },
    { id: 'arab', label: 'Arabic', lang: 'ar' },
    { id: 'pinyin', label: 'Chinese', lang: 'zh' },
  ];

  const scriptOffsets = {
    telu: 768,
    knda: 896,
    mlym: 1024,
    beng: 128,
    orya: 512,
    gujr: 384,
  };

  const scriptExceptions = {
    beng: { व: 'ব', ळ: 'ল়', ऴ: 'ল়' },
    orya: { व: 'ବ', य: 'ୟ' },
    gujr: { ऌ: 'ઌ' },
  };

  const phonemes = [
    { text: 'tʃ', consonant: 'च' },
    { text: 'dʒ', consonant: 'ज' },
    { text: 'aɪ', vowel: ['ऐ', 'ै'] },
    { text: 'aʊ', vowel: ['औ', 'ौ'] },
    { text: 'eɪ', vowel: ['ए', 'े'] },
    { text: 'oʊ', vowel: ['ओ', 'ो'] },
    { text: 'ɔɪ', vowel: ['ऑय', 'ॉय'] },
    { text: 'ɑː', vowel: ['आ', 'ा'] },
    { text: 'ɔː', vowel: ['आ', 'ा'] },
    { text: 'iː', vowel: ['ई', 'ी'] },
    { text: 'uː', vowel: ['ऊ', 'ू'] },
    { text: 'ɜː', vowel: ['अर', 'र'] },
    { text: 'ɪə', vowel: ['इअ', 'िअ'] },
    { text: 'eə', vowel: ['एअ', 'ेअ'] },
    { text: 'ʊə', vowel: ['उअ', 'ुअ'] },
    { text: 'ɚ', vowel: ['अर', 'र'] },
    { text: 'ɝ', vowel: ['अर', 'र'] },
    { text: 'ɪ', vowel: ['इ', 'ि'] },
    { text: 'ʊ', vowel: ['उ', 'ु'] },
    { text: 'ə', vowel: ['अ', ''] },
    { text: 'ʌ', vowel: ['अ', ''] },
    { text: 'æ', vowel: ['ऐ', 'ै'] },
    { text: 'ɑ', vowel: ['आ', 'ा'] },
    { text: 'ɒ', vowel: ['ऑ', 'ॉ'] },
    { text: 'ɔ', vowel: ['ऑ', 'ॉ'] },
    { text: 'ɛ', vowel: ['ए', 'े'] },
    { text: 'ɜ', vowel: ['अर', 'र'] },
    { text: 'i', vowel: ['ई', 'ी'] },
    { text: 'e', vowel: ['ए', 'े'] },
    { text: 'u', vowel: ['ऊ', 'ू'] },
    { text: 'o', vowel: ['ओ', 'ो'] },
    { text: 'a', vowel: ['आ', 'ा'] },
    { text: 'p', consonant: 'प' },
    { text: 'b', consonant: 'ब' },
    { text: 't', consonant: 'ट' },
    { text: 'd', consonant: 'ड' },
    { text: 'k', consonant: 'क' },
    { text: 'ɡ', consonant: 'ग' },
    { text: 'g', consonant: 'ग' },
    { text: 'm', consonant: 'म' },
    { text: 'n', consonant: 'न' },
    { text: 'ŋ', consonant: 'ङ' },
    { text: 'f', consonant: 'फ' },
    { text: 'v', consonant: 'व' },
    { text: 'θ', consonant: 'थ' },
    { text: 'ð', consonant: 'द' },
    { text: 's', consonant: 'स' },
    { text: 'z', consonant: 'ज' },
    { text: 'ʃ', consonant: 'श' },
    { text: 'ʒ', consonant: 'ज' },
    { text: 'h', consonant: 'ह' },
    { text: 'l', consonant: 'ल' },
    { text: 'r', consonant: 'र' },
    { text: 'ɹ', consonant: 'र' },
    { text: 'j', consonant: 'य' },
    { text: 'w', consonant: 'व' },
  ].sort((left, right) => right.text.length - left.text.length);

  function toDevanagari(ipa) {
    const source = String(ipa ?? '').replace(/[\/ˈˌ̃]/g, '').trim();
    let output = '';
    let previousWasConsonant = false;

    for (let index = 0; index < source.length;) {
      const phoneme = phonemes.find((candidate) => source.startsWith(candidate.text, index));
      if (!phoneme) {
        const character = source[index];
        if (/\s/.test(character)) {
          output += ' ';
          previousWasConsonant = false;
        } else if (!/[.·:~-]/.test(character)) {
          output += character;
        }
        index += 1;
        continue;
      }

      if (phoneme.consonant) {
        if (previousWasConsonant) output += '्';
        output += phoneme.consonant;
        previousWasConsonant = true;
      } else {
        output += phoneme.vowel[previousWasConsonant ? 1 : 0];
        previousWasConsonant = false;
      }
      index += phoneme.text.length;
    }

    return output;
  }

  // ── IPA tokeniser shared by the Tamil, Arabic and Pinyin engines ──
  const IPA_VOWELS = ['aɪ','aʊ','ɔɪ','eɪ','oʊ','əʊ','ɪə','eə','ʊə','iː','uː','ɑː','ɔː','ɜː','ɪ','ʊ','ə','ʌ','æ','ɑ','ɒ','ɔ','ɛ','ɜ','ɚ','ɝ','i','e','u','o','a'];
  const IPA_CONSONANTS = ['tʃ','dʒ','θ','ð','ʃ','ʒ','ŋ','ɡ','g','p','b','t','d','k','m','n','f','v','s','z','h','l','r','ɹ','j','w'];
  const IPA_SYMBOLS = [...IPA_VOWELS, ...IPA_CONSONANTS].sort((a, b) => b.length - a.length);

  // Returns [{ kind: 'v' | 'c' | 'b', sym }] ; 'b' marks a syllable or word break.
  function tokeniseIpa(ipa) {
    const source = String(ipa ?? '').replace(/[\/ˈˌ]/g, '');
    const tokens = [];
    for (let index = 0; index < source.length;) {
      const character = source[index];
      if (character === '.') { index += 1; continue; }
      if (/[\s-]/.test(character)) { tokens.push({ kind: 'b' }); index += 1; continue; }
      const sym = IPA_SYMBOLS.find((candidate) => source.startsWith(candidate, index));
      if (!sym) { index += 1; continue; }
      tokens.push({ kind: IPA_VOWELS.includes(sym) ? 'v' : 'c', sym });
      index += sym.length;
    }
    return tokens;
  }

  // ── Tamil ─────────────────────────────────────────────────────────
  const TAMIL_CONSONANTS = { p: 'ப', b: 'ப', t: 'ட', d: 'ட', k: 'க', g: 'க', ɡ: 'க', tʃ: 'ச', dʒ: 'ஜ', f: 'ஃப', v: 'வ', θ: 'த', ð: 'த', s: 'ஸ', z: 'ஸ', ʃ: 'ஷ', ʒ: 'ஜ', h: 'ஹ', m: 'ம', n: 'ன', ŋ: 'ங', l: 'ல', r: 'ர', ɹ: 'ர', j: 'ய', w: 'வ' };
  const TAMIL_INDEPENDENT = { a: 'அ', ʌ: 'அ', ə: 'அ', æ: 'அ', ɑ: 'ஆ', ɑː: 'ஆ', i: 'இ', ɪ: 'இ', iː: 'ஈ', u: 'உ', ʊ: 'உ', uː: 'ஊ', e: 'எ', ɛ: 'எ', eɪ: 'ஏ', o: 'ஒ', ɒ: 'ஒ', ɔ: 'ஒ', ɔː: 'ஓ', oʊ: 'ஓ', əʊ: 'ஓ', aɪ: 'ஐ', aʊ: 'ஔ', ɜ: 'அ', ɜː: 'அ', ɚ: 'அ', ɝ: 'அ' };
  const TAMIL_MATRA = { a: '', ʌ: '', ə: '', æ: '', ɑ: 'ா', ɑː: 'ா', i: 'ி', ɪ: 'ி', iː: 'ீ', u: 'ு', ʊ: 'ு', uː: 'ூ', e: 'ெ', ɛ: 'ெ', eɪ: 'ே', o: 'ொ', ɒ: 'ொ', ɔ: 'ொ', ɔː: 'ோ', oʊ: 'ோ', əʊ: 'ோ', aɪ: 'ை', aʊ: 'ௌ', ɜ: '', ɜː: '', ɚ: '', ɝ: '' };
  const PULLI = '்';

  function transliterateTamil(ipa) {
    let out = '';
    let afterConsonant = false;
    for (const token of tokeniseIpa(ipa)) {
      if (token.kind === 'b') { if (afterConsonant) out += PULLI; afterConsonant = false; out += ' '; continue; }
      if (token.kind === 'c') {
        if (afterConsonant) out += PULLI;
        out += TAMIL_CONSONANTS[token.sym] ?? '';
        afterConsonant = true;
        continue;
      }
      if (afterConsonant) out += TAMIL_MATRA[token.sym] ?? '';
      else out += TAMIL_INDEPENDENT[token.sym] ?? '';
      afterConsonant = false;
    }
    if (afterConsonant) out += PULLI;
    return out.replace(/ +$/, '').trim();
  }

  // ── Arabic ────────────────────────────────────────────────────────
  // Short vowels are shown as harakat; long vowels as letters. The output is
  // an approximation for recognising an English sound, not a spelling guide.
  const ARABIC_CONSONANTS = { p: 'ب', b: 'ب', t: 'ت', d: 'د', k: 'ك', g: 'ج', ɡ: 'ج', tʃ: 'تش', dʒ: 'ج', f: 'ف', v: 'ف', θ: 'ث', ð: 'ذ', s: 'س', z: 'ز', ʃ: 'ش', ʒ: 'ج', h: 'ه', m: 'م', n: 'ن', ŋ: 'ن', l: 'ل', r: 'ر', ɹ: 'ر', j: 'ي', w: 'و' };
  const ARABIC_SHORT = { a: 'َ', ʌ: 'َ', ə: 'َ', æ: 'َ', ɛ: 'َ', e: 'َ', ɒ: 'َ', i: 'ِ', ɪ: 'ِ', u: 'ُ', ʊ: 'ُ', o: 'ُ', ɔ: 'ُ' };
  const ARABIC_LONG = { ɑ: 'ا', ɑː: 'ا', iː: 'ي', uː: 'و', ɔː: 'و', oʊ: 'و', əʊ: 'و', eɪ: 'ي', aɪ: 'ي', aʊ: 'و', ɔɪ: 'و', ɜ: 'ر', ɜː: 'ر', ɚ: 'ر', ɝ: 'ر' };
  const ARABIC_INITIAL = { a: 'أَ', ʌ: 'أَ', ə: 'أَ', æ: 'أَ', ɛ: 'إِ', e: 'إِ', i: 'إِ', ɪ: 'إِ', u: 'أُ', ʊ: 'أُ', o: 'أُ', ɔ: 'أُ', ɒ: 'أَ', ɑ: 'آ', ɑː: 'آ', iː: 'إي', uː: 'أو', oʊ: 'أو', əʊ: 'أو', ɔː: 'أو', eɪ: 'أي', aɪ: 'أي', aʊ: 'أو', ɔɪ: 'أوي' };
  const SUKUN = 'ْ';

  function transliterateArabic(ipa) {
    let out = '';
    let afterConsonant = false;
    let wordStart = true;
    for (const token of tokeniseIpa(ipa)) {
      if (token.kind === 'b') { if (afterConsonant) out += SUKUN; afterConsonant = false; wordStart = true; out += ' '; continue; }
      if (token.kind === 'c') {
        if (afterConsonant) out += SUKUN;
        out += ARABIC_CONSONANTS[token.sym] ?? '';
        afterConsonant = true;
        wordStart = false;
        continue;
      }
      if (afterConsonant) {
        if (ARABIC_SHORT[token.sym] !== undefined) out += ARABIC_SHORT[token.sym];
        else out += ARABIC_LONG[token.sym] ?? '';
      } else if (wordStart || !afterConsonant) {
        out += ARABIC_INITIAL[token.sym] ?? (ARABIC_LONG[token.sym] ?? '');
      }
      afterConsonant = false;
      wordStart = false;
    }
    if (afterConsonant) out += SUKUN;
    return out.replace(/ +$/, '').trim();
  }

  // ── Chinese (pinyin, no tone marks) ───────────────────────────────
  // Gives Latin pinyin spelling of the English sound. It is a learner aid,
  // not a dictionary of Chinese characters.
  const PINYIN = { ə: 'e', ʌ: 'a', æ: 'a', ɑ: 'a', ɑː: 'a', ɪ: 'i', i: 'i', iː: 'i', ʊ: 'u', u: 'u', uː: 'u', e: 'e', ɛ: 'e', eɪ: 'ei', o: 'o', ɒ: 'o', ɔ: 'o', ɔː: 'ao', oʊ: 'ou', əʊ: 'ou', aɪ: 'ai', aʊ: 'ao', ɔɪ: 'oi', a: 'a', ɜ: 'er', ɜː: 'er', ɚ: 'er', ɝ: 'er',
    p: 'p', b: 'b', t: 't', d: 'd', k: 'k', ɡ: 'g', g: 'g', tʃ: 'ch', dʒ: 'j', f: 'f', v: 'w', θ: 's', ð: 'd', s: 's', z: 'z', ʃ: 'sh', ʒ: 'r', h: 'h', m: 'm', n: 'n', ŋ: 'ng', l: 'l', r: 'r', ɹ: 'r', j: 'y', w: 'w' };

  function transliteratePinyin(ipa) {
    return tokeniseIpa(ipa).map((token) => (token.kind === 'b' ? ' ' : (PINYIN[token.sym] ?? ''))).join('').replace(/ +/g, ' ').trim();
  }

  function toIndicScript(ipa, script) {
    if (script === 'off') return '';
    if (script === 'taml') return transliterateTamil(ipa);
    if (script === 'arab') return transliterateArabic(ipa);
    if (script === 'pinyin') return transliteratePinyin(ipa);
    const devanagari = toDevanagari(ipa);
    if (script === 'deva') return devanagari;

    const offset = scriptOffsets[script];
    if (!offset) throw new Error(`Unsupported reading script: ${script}`);
    const exceptions = scriptExceptions[script] ?? {};
    return Array.from(devanagari, (character) => {
      if (exceptions[character]) return exceptions[character];
      const codePoint = character.codePointAt(0);
      if (codePoint >= 0x0901 && codePoint <= 0x097f && ![0x0954, 0x0955, 0x0950].includes(codePoint)) {
        return String.fromCodePoint(codePoint + offset);
      }
      return character;
    }).join('');
  }

  window.DailyEnglishTransliteration = Object.freeze({ scripts, toIndicScript });
})();
