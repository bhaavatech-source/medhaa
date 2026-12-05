import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

type Transliteration = {
  scripts: { id: string; label: string; lang: string }[];
  toIndicScript: (ipa: string, script: string) => string;
};

const source = readFileSync(
  resolve(process.cwd(), 'public/games-static/daily-english/transliteration.js'),
  'utf8',
);

function loadTransliteration(): Transliteration {
  const sandbox: { window: { DailyEnglishTransliteration?: Transliteration } } = {
    window: {},
  };
  runInNewContext(source, sandbox);
  const transliteration = sandbox.window.DailyEnglishTransliteration;
  if (!transliteration) throw new Error('Daily English transliteration helper did not load.');
  return transliteration;
}

describe('Daily English pronunciation guide', () => {
  it('renders IPA with long vowels in Devanagari and Telugu', () => {
    const { toIndicScript } = loadTransliteration();

    expect(toIndicScript('/ˈneɪ.bər/', 'deva')).toBe('नेबर');
    expect(toIndicScript('/ˈneɪ.bər/', 'telu')).toBe('నేబర');
    expect(toIndicScript('/hiː/', 'deva')).toBe('ही');
    expect(toIndicScript('/hiː/', 'telu')).toBe('హీ');
    expect(toIndicScript('/ˈhæb.ɪ.tæt/', 'deva')).toBe('हैबिटैट');
    expect(toIndicScript('/əˈkaʊnt fɔːr/', 'deva')).toBe('अकौन्ट फार');
    expect(toIndicScript('/əˈkaʊnt fɔːr/', 'telu')).toContain(' ');
  });

  it('offers the supported Indic scripts and English-only option', () => {
    const { scripts } = loadTransliteration();

    expect(scripts.map(({ id }) => id)).toEqual([
      'off', 'deva', 'telu', 'knda', 'mlym', 'beng', 'orya', 'gujr', 'taml', 'arab', 'pinyin',
    ]);
  });
});
