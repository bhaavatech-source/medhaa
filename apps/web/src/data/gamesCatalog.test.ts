import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { GAMES_CATALOG } from './gamesCatalog';
import { GAME_ENTRY_PATHS } from './gameEntryPaths';

type DailyEnglishChallenge = {
  correct_answer?: string;
  correct?: string;
  options: string[];
};

type DailyEnglishWord = {
  interactive_game_challenges?: DailyEnglishChallenge[];
  challenges?: DailyEnglishChallenge[];
};

type DailyEnglishCluster = {
  words: DailyEnglishWord[];
};

type DailyEnglishCurriculum = {
  phases?: { thematic_clusters: DailyEnglishCluster[] }[];
  thematic_clusters?: DailyEnglishCluster[];
  modules?: { challenges: DailyEnglishChallenge[] }[];
};

const seedSource = readFileSync(
  resolve(process.cwd(), '../../apps/api/prisma/seed.ts'),
  'utf8',
);
const studentGamesSource = readFileSync(
  resolve(process.cwd(), 'src/components/StudentGamesPage.tsx'),
  'utf8',
);
const prismaSchemaSource = readFileSync(
  resolve(process.cwd(), '../../apps/api/prisma/schema.prisma'),
  'utf8',
);
const gamesData = seedSource.match(/const gamesData = \[([\s\S]*?)\n  \];/)?.[1] ?? '';
const seededRows = gamesData.split(/\r?\n/).flatMap((line) => {
  const slug = line.match(/slug:\s*'([^']+)'/)?.[1];
  const entryPath = line.match(/entryPath:\s*'([^']+)'/)?.[1];
  const isFreeTier = line.match(/isFreeTier:\s*(true|false)/)?.[1] === 'true';
  return slug && entryPath ? [{ slug, entryPath, isFreeTier }] : [];
});
const activitySet = seedSource.match(/const ACTIVITY_SLUGS = new Set\(\[([\s\S]*?)\]\)/)?.[1] ?? '';
const seededActivities = new Set([...activitySet.matchAll(/'([^']+)'/g)].map((match) => match[1]));

function slugsFromLines(source: string) {
  return source.split(/\r?\n/).flatMap((line) => {
    const slug = line.match(/slug:\s*'([^']+)'/)?.[1];
    return slug ? [slug] : [];
  });
}

function fallbackSlugs(name: string) {
  const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const block = studentGamesSource.match(
    new RegExp(`const ${escapedName} = new Set\\(\\[([\\s\\S]*?)\\]\\);`),
  )?.[1] ?? '';
  return [...block.matchAll(/'([^']+)'/g)].map((match) => match[1]);
}

describe('game catalog parity', () => {
  it('keeps frontend games and entry paths aligned with the API seed', () => {
    const seedSlugs = seededRows.map((row) => row.slug).sort();
    const catalogSlugs = Object.keys(GAMES_CATALOG).sort();
    const staticGamesRoot = resolve(process.cwd(), 'public/games-static');

    expect(catalogSlugs).toEqual(seedSlugs);
    expect(seededRows.filter((row) => !existsSync(resolve(staticGamesRoot, row.entryPath))).map((row) => row.slug)).toEqual([]);
    expect(new Set(seedSlugs).size).toBe(seedSlugs.length);
  });

  it('bypasses the legacy guest play limit for open-access game launches', () => {
    const staticGamesRoot = resolve(process.cwd(), 'public/games-static');
    const bridgePaths = [
      resolve(staticGamesRoot, 'bhava-session.js'),
      ...readdirSync(staticGamesRoot, { withFileTypes: true })
        .filter((entry) => entry.isDirectory())
        .map((entry) => resolve(staticGamesRoot, entry.name, 'bhava-session.js')),
    ].filter(existsSync);

    expect(studentGamesSource).toContain("launchUrl.searchParams.set('openAccess', '1')");
    expect(bridgePaths.length).toBeGreaterThan(0);
    for (const bridgePath of bridgePaths) {
      const bridgeSource = readFileSync(bridgePath, 'utf8');
      expect(bridgeSource).toContain("params.get('openAccess') === '1'");
      expect(bridgeSource).toContain(
        'if (!openAccess && !isDevMode && !loggedIn && played.length >= WEB_PLAY_LIMIT)',
      );
    }
  });

  it('routes Build Anything and Samskritam Play to their own static games', () => {
    const staticGamesRoot = resolve(process.cwd(), 'public/games-static');
    for (const slug of ['build-anything', 'samskritam-play']) {
      const seededEntry = seededRows.find((game) => game.slug === slug)?.entryPath;
      expect(GAME_ENTRY_PATHS[slug]).toBe(seededEntry);
      expect(existsSync(resolve(staticGamesRoot, GAME_ENTRY_PATHS[slug]))).toBe(true);
    }
  });

  it('registers Power On for learners aged 10 and older', () => {
    const staticGamesRoot = resolve(process.cwd(), 'public/games-static');
    const seededGame = seededRows.find((game) => game.slug === 'power-on');

    expect(seededGame?.entryPath).toBe(
      'power-on/Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html',
    );
    expect(seededGame?.isFreeTier).toBe(false);
    expect(GAME_ENTRY_PATHS['power-on']).toBe(seededGame?.entryPath);
    expect(existsSync(resolve(staticGamesRoot, GAME_ENTRY_PATHS['power-on']))).toBe(true);
    expect(GAMES_CATALOG['power-on']).toMatchObject({
      title: 'Power On',
      domain: 'stem-engineering',
      ageMin: 10,
      ageMax: 99,
    });
  });

  it('publishes all Daily English learning paths under its new title', () => {
    const staticGamesRoot = resolve(process.cwd(), 'public/games-static');
    const dailyEnglishRoot = resolve(staticGamesRoot, 'daily-english');
    const files = [
      'daily_english_phase1_foundations.json',
      'daily_english_phase2_building_blocks.json',
      'daily_english_phase3_verb_mechanics.json',
      'daily_english_phase4_sentence_architecture.json',
      'daily_english_phase5_master_rules.json',
      'daily_english_expansion_punctuation.json',
      'daily_english_expansion_vocabulary.json',
      'daily_english_expansion_proofreader.json',
    ];
    const activityCount = files.reduce((total, file) => {
      const bank = JSON.parse(readFileSync(resolve(dailyEnglishRoot, file), 'utf8'));
      return total + (bank.exercises ?? bank.challenges).length;
    }, 0);

    expect(GAMES_CATALOG['grammar-pro'].title).toBe('Daily English');
    expect(GAMES_CATALOG['grammar-pro'].description).toContain('1,457');
    expect(activityCount).toBe(675);
    expect(existsSync(resolve(staticGamesRoot, 'grammar-galaxy.html'))).toBe(false);
    expect(seededRows.some((game) => game.slug === 'grammar-pro')).toBe(true);
    expect(seededRows.some((game) => game.slug === 'grammar-galaxy')).toBe(false);
  });

  it('loads all supplied vocabulary and spelling curricula as playable activities', () => {
    const dailyEnglishRoot = resolve(process.cwd(), 'public/games-static/daily-english');
    const gameSource = readFileSync(resolve(dailyEnglishRoot, 'game.js'), 'utf8');
    const packs = [
      { file: 'daily_english_vocab_phase1_a1_a2.json', kind: 'vocabulary', count: 101 },
      { file: 'daily_english_vocab_phase2_b1.json', kind: 'vocabulary', count: 100 },
      { file: 'daily_english_vocab_phase4_c1.json', kind: 'vocabulary', count: 100 },
      { file: 'daily_english_spelling_phase1.json', kind: 'spelling', count: 40 },
      { file: 'daily_english_spelling_phase2.json', kind: 'spelling', count: 40 },
      { file: 'daily_english_vocab_complete_master.json', kind: 'master', count: 401 },
    ];
    let activityCount = 0;

    for (const pack of packs) {
      expect(gameSource).toContain(pack.file);
      const data = JSON.parse(readFileSync(resolve(dailyEnglishRoot, pack.file), 'utf8')) as DailyEnglishCurriculum;
      const clusters = pack.kind === 'master'
        ? (data.phases ?? []).flatMap((phase) => phase.thematic_clusters)
        : data.thematic_clusters ?? [];
      const challenges = pack.kind === 'spelling'
        ? (data.modules ?? []).flatMap((module) => module.challenges)
        : clusters.flatMap((cluster) => cluster.words.flatMap(
          (word) => word.interactive_game_challenges ?? word.challenges ?? [],
        ));

      expect(challenges).toHaveLength(pack.count);
      for (const challenge of challenges) {
        const correctAnswer = challenge.correct_answer ?? challenge.correct;
        expect(typeof correctAnswer).toBe('string');
        if (typeof correctAnswer !== 'string') continue;
        const normalizeAnswer = (value: string) => value
          .trim()
          .replace(/\s+/g, ' ')
          .replace(/[.!?]+$/, '')
          .toLocaleLowerCase();
        expect(challenge.options.map(normalizeAnswer)).toContain(normalizeAnswer(correctAnswer));
      }
      activityCount += challenges.length;
    }

    expect(activityCount).toBe(782);
  });

  it('keeps anonymous fallback access tiers aligned with the seed', () => {
    const permanentFreeSlugs = seededRows.filter((row) => row.isFreeTier).map((row) => row.slug);
    const rotatingFreeData = gamesData.split('// Rotating Free')[1]?.split('// Premium Only')[0] ?? '';
    const rotatingFreeSlugs = slugsFromLines(rotatingFreeData);

    expect(fallbackSlugs('FALLBACK_PERMANENT_FREE_SLUGS').sort()).toEqual(permanentFreeSlugs.sort());
    expect(fallbackSlugs('FALLBACK_ROTATING_SLUGS').sort()).toEqual(rotatingFreeSlugs.sort());
  });

  it('keeps game/activity labels aligned with the Prisma kind column and seed', () => {
    const gameModel = prismaSchemaSource.match(/model Game \{([\s\S]*?)\n\}/)?.[1] ?? '';
    expect(gameModel).toMatch(/\bkind\s+String\s+@default\("game"\)/);
    expect([...seededActivities].filter((slug) => !seededRows.some((game) => game.slug === slug))).toEqual([]);

    for (const game of seededRows) {
      expect(GAMES_CATALOG[game.slug].kind ?? 'game').toBe(
        seededActivities.has(game.slug) ? 'activity' : 'game',
      );
    }
  });
});