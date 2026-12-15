import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { JSDOM } from 'jsdom';
import { afterEach, describe, expect, it, vi } from 'vitest';

const gameRoot = resolve(process.cwd(), 'public/games-static/power-on');
const hubHtml = readFileSync(
  resolve(gameRoot, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html'),
  'utf8',
);
const extendedLabHtml = readFileSync(
  resolve(gameRoot, 'Power_On_v2_—_Part_2__Worlds_06–10_(Smart_City,_Blackout_R.html'),
  'utf8',
);
const legacyHubHtml = readFileSync(
  resolve(gameRoot, 'Power_On_—_Unified_Mission_Hub___Integration_Shell.html'),
  'utf8',
);
const openGames: JSDOM[] = [];

function launchGame(
  html: string,
  filename: string,
  options: { url?: string; savedState?: Record<string, unknown> } = {},
) {
  let savedState = options.savedState ?? {};
  const dom = new JSDOM(html, {
    runScripts: 'dangerously',
    url: options.url ?? `https://medhaa.test/games-static/power-on/${filename}`,
    beforeParse(window) {
      Object.defineProperty(window, 'notebookAppApi', {
        configurable: true,
        value: {
          getAppState: async () => savedState,
          setAppState: async (state: Record<string, unknown>) => {
            savedState = state;
          },
          notifyAppReady: vi.fn(),
        },
      });
      Object.defineProperty(window, 'fetch', {
        configurable: true,
        value: async (input: string | URL) => {
          const file = decodeURIComponent(new URL(String(input), window.location.href).pathname.split('/').pop() ?? '');
          const content = readFileSync(resolve(gameRoot, file), 'utf8');
          return { ok: true, status: 200, json: async () => JSON.parse(content) };
        },
      });
    },
  });
  openGames.push(dom);
  return {
    dom,
    getSavedState: () => savedState,
  };
}

async function waitForGame(dom: JSDOM) {
  await new Promise((resolveWait) => setTimeout(resolveWait, 10));
  return dom;
}

afterEach(() => {
  openGames.splice(0).forEach((dom) => dom.window.close());
});

describe('Power On V2 integration', () => {
  it('redirects the previous hub URL to V2 while preserving query and section', () => {
    expect(legacyHubHtml).toContain(
      "'./Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html'",
    );
    expect(legacyHubHtml).toContain('target.search = window.location.search');
    expect(legacyHubHtml).toContain('target.hash = window.location.hash');
  });

  it('loads all five bundles and connects lessons, missions, simulations and checks', async () => {
    const { dom } = launchGame(hubHtml, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html');
    await waitForGame(dom);

    expect(dom.window.eval('Object.keys(POWER_ON_DATA).sort().join(",")'))
      .toBe('assessments,config,curriculum,missions,sims');
    expect(dom.window.eval('POWER_ON_DATA.curriculum.domains.reduce((count, domain) => count + domain.modules.length, 0)'))
      .toBe(30);
    expect(dom.window.eval(`(() => {
      const modules = new Set(POWER_ON_DATA.curriculum.domains.flatMap((domain) => domain.modules.map((module) => module.module_id)));
      const simulations = new Set(POWER_ON_DATA.sims.simulation_registry.map((simulation) => simulation.simulation_id));
      return POWER_ON_DATA.missions.missions.every((mission) =>
        mission.loop_stages.learn.concept_modules.every((id) => modules.has(id))
        && mission.linked_simulations.every((id) => simulations.has(id))
      );
    })()`)).toBe(true);

    dom.window.eval('appState.activeView = "mission"; appState.activeStep = 1; renderAll()');
    expect(dom.window.document.querySelector('#shell-main')?.textContent)
      .toContain('What you will learn');
    expect(dom.window.document.querySelector('#shell-main')?.textContent)
      .toContain('Build a solution');
  });

  it('uses the energy taxonomy, conversion matrix, chain losses and config-backed units', async () => {
    const { dom } = launchGame(hubHtml, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html', {
      url: 'https://medhaa.test/games-static/power-on/hub.html?tier=engineer',
    });
    await waitForGame(dom);
    dom.window.eval('appState.activeView = "mission"; appState.activeStep = 2; renderAll()');

    const content = dom.window.document.querySelector('#shell-main')?.textContent ?? '';
    expect(content).toContain('Explore 18 energy changes');
    expect(content).toContain('Meet the 11 forms of energy');
    expect(content.match(/Meet the 11 forms of energy/g)).toHaveLength(1);
    expect(content.match(/What changes when conditions change\?/g)).toHaveLength(1);
    expect(content).toContain('Follow energy through a real system');
    expect(content).toContain('Megajoules');
    expect(content).toContain('3.60 MJ');
    expect(content).not.toContain('Engineer Briefing');

    dom.window.eval('updateLabField("w1", "energyInput", 200, true)');
    expect(dom.window.eval('appState.labs.w1.energyInput')).toBe(200);
    dom.window.eval('appState.activeView = "map"; renderAll()');
    expect(dom.window.document.querySelector('#shell-main')?.textContent)
      .toContain('For ages 15+');
  });

  it('scores JSON-backed age-tier assessments, including numeric answers', async () => {
    const { dom } = launchGame(hubHtml, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html', {
      url: 'https://medhaa.test/games-static/power-on/hub.html?tier=engineer',
    });
    await waitForGame(dom);
    dom.window.eval("switchView('checkpoints')");

    const questions = dom.window.eval(
      'JSON.parse(JSON.stringify(POWER_ON_DATA.assessments.tiers.ages_15_plus.pre_assessment))',
    ) as { id: string; type: string; prompt: string; correct_index?: number; correct_value?: number }[];
    expect(dom.window.document.querySelector('#shell-main')?.textContent)
      .toContain(questions[0].prompt);
    expect(questions.some((question) => question.type === 'calculation')).toBe(true);

    questions.forEach((question) => {
      if (question.type === 'calculation') {
        dom.window.eval(`selectCheckpointValue('pre', ${JSON.stringify(question.id)}, ${question.correct_value})`);
      } else {
        dom.window.eval(`selectCheckpointAnswer('pre', ${JSON.stringify(question.id)}, ${question.correct_index})`);
      }
    });
    dom.window.eval("submitCheckpoint('pre')");
    expect(dom.window.eval('appState.preCheckpoint.score')).toBe(100);
  });

  it('uses mission-specific JSON questions to complete each world', async () => {
    const { dom } = launchGame(hubHtml, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html', {
      url: 'https://medhaa.test/games-static/power-on/hub.html?tier=engineer',
    });
    await waitForGame(dom);
    dom.window.eval('appState.activeView = "mission"; appState.activeStep = 3; renderAll()');

    expect(dom.window.document.querySelector('#shell-main')?.textContent)
      .toContain('Check what you have learned');
    dom.window.eval(`(() => {
      getMissionAssessment(1).questions.forEach((question) => {
        const answer = question.type === 'calculation' ? question.correct_value : question.correct_index;
        setMissionCheckAnswer(1, question.id, answer);
      });
      submitWorldCheck(1);
    })()`);

    expect(dom.window.eval('appState.completedWorlds[1]')).toBe(true);
    expect(dom.window.eval('appState.worldScores[1]')).toBe(100);
  });

  it('shares progress safely between the hub and extended activity without overwriting other state', async () => {
    const { dom: hub } = launchGame(hubHtml, 'Power_On_v2_—_Unified_Mission_Hub___Integration_Shell.html', {
      savedState: {
        unrelated: { kept: true },
        powerOnV2Part2: { completedWorlds: [7] },
      },
    });
    await waitForGame(hub);
    expect(hub.window.eval('appState.completedWorlds[7]')).toBe(true);

    const { dom: extension, getSavedState } = launchGame(
      extendedLabHtml,
      'Power_On_v2_—_Part_2__Worlds_06–10_(Smart_City,_Blackout_R.html',
      {
        url: 'https://medhaa.test/games-static/power-on/extended.html?tier=engineer&world=8',
        savedState: {
          unrelated: { kept: true },
          powerOnV2Hub: { completedWorlds: { 6: true } },
        },
      },
    );
    await waitForGame(extension);

    expect(extension.window.eval('appState.tier')).toBe('engineer');
    expect(extension.window.eval('appState.activeWorld')).toBe(8);
    expect(extension.window.eval('appState.completedWorlds.includes(6)')).toBe(true);
    expect(decodeURIComponent(extension.window.document.getElementById('return-to-hub')?.getAttribute('href') ?? ''))
      .toContain('tier=engineer&world=8');

    extension.window.eval("setTier('explorer')");
    await new Promise((resolveWait) => setTimeout(resolveWait, 0));
    expect(getSavedState()).toMatchObject({
      unrelated: { kept: true },
      powerOnV2Hub: { completedWorlds: { 6: true } },
      powerOnV2Part2: { tier: 'explorer', activeWorld: 8 },
    });
  });
});
