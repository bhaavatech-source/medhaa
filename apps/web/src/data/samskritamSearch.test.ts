import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { runInNewContext } from 'node:vm';
import { describe, expect, it } from 'vitest';

type SearchApi = {
  matches: (text: string, query: string) => boolean;
};

const sandbox: { SamskritamSearch?: SearchApi } = {};
const scriptPath = resolve(
  process.cwd(),
  'public/games-static/samskritam-play/assets/samskritam-search.js',
);
runInNewContext(readFileSync(scriptPath, 'utf8'), sandbox);

describe('Samskritam cross-script search', () => {
  const matches = sandbox.SamskritamSearch!.matches;

  it('matches Romanized input against Devanagari roots', () => {
    expect(matches('अस्', 'As')).toBe(true);
  });

  it('matches Sanskrit diacritics without requiring them', () => {
    expect(matches('रामः', 'Rama')).toBe(true);
    expect(matches('ātman', 'atman')).toBe(true);
  });

  it('matches Devanagari input against Romanized text', () => {
    expect(matches('as', 'अस्')).toBe(true);
  });

  it('does not match short queries inside unrelated words', () => {
    expect(matches('to exist, class 1', 'as')).toBe(false);
    expect(matches('asati', 'as')).toBe(true);
  });

  it('does not match unrelated content', () => {
    expect(matches('रामः', 'As')).toBe(false);
  });
});
