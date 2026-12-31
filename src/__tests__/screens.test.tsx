import { act, type ReactNode } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import confetti from 'canvas-confetti';
import { sfx } from '../audio/sfx';
import { MatchProvider } from '../context/MatchContext';
import { createMatchState, DEFAULT_TEAM_POWER_UPS, type GameState } from '../engine';
import { QuestionSchema, CategoryPackSchema } from '../schema/pack';
import { GameScreen } from '../screens/GameScreen';
import { ResultsScreen } from '../screens/ResultsScreen';
import { storageAdapter } from '../storage/storageAdapter';
import { readFileSync } from 'node:fs';

vi.mock('canvas-confetti', () => ({ default: vi.fn() }));

function fixture() {
  const categories = [
    'world-cup',
    'cars-world',
    'space-astronomy',
    'world-capitals',
    'science-medicine',
    'proverbs-riddles',
  ].map((id) => {
    const pack = CategoryPackSchema.parse(
      JSON.parse(readFileSync('public/data/packs/' + id + '.json', 'utf8')),
    );
    const questions = [200, 400, 600].flatMap((points) =>
      pack.questions
        .filter((q) => q.difficulty === points)
        .sort((a, b) => Number(b.mode === 'closest_wins') - Number(a.mode === 'closest_wins'))
        .slice(0, 2),
    );
    return { category: pack.category, questions };
  });
  return createMatchState({
    teams: [
      { name: 'ألف', color: 'blue', selectedPowerUps: DEFAULT_TEAM_POWER_UPS },
      { name: 'باء', color: 'amber', selectedPowerUps: DEFAULT_TEAM_POWER_UPS },
    ],
    categories,
    config: { hiddenTreasure: false },
  });
}

let root: Root;
async function render(state: GameState, screen: ReactNode = <GameScreen />) {
  vi.spyOn(storageAdapter, 'loadActiveMatch').mockResolvedValue(state);
  vi.spyOn(storageAdapter, 'loadPlayedBitset').mockResolvedValue('');
  vi.spyOn(storageAdapter, 'saveActiveMatch').mockResolvedValue();
  vi.spyOn(storageAdapter, 'markUidsPlayed').mockResolvedValue('');
  await act(async () =>
    root.render(
      <MemoryRouter>
        <MatchProvider>
          <Routes>
            <Route path="/" element={screen} />
            <Route path="/game" element={<GameScreen />} />
          </Routes>
        </MatchProvider>
      </MemoryRouter>,
    ),
  );
}
async function click(selector: string) {
  const button = document.querySelector<HTMLButtonElement>(selector);
  expect(button, selector).toBeTruthy();
  await act(async () => button!.click());
}

beforeEach(() => {
  vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn() })),
  );
  vi.stubGlobal('scrollTo', vi.fn());
  root = createRoot(document.body.appendChild(document.createElement('div')));
});
afterEach(async () => {
  await act(async () => root.unmount());
  document.body.replaceChildren();
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

describe('Arabic game screens', () => {
  it('keeps the answer and post-reveal powers out of the gate and shows family choices at full value', async () => {
    const state = fixture();
    state.config.familyMode = true;
    await render(state);
    expect(document.querySelectorAll('.tile')).toHaveLength(36);
    await click('.tile');
    expect(document.querySelector('.prompt')).toBeNull();
    expect(document.querySelectorAll('.powers button')).toHaveLength(2);
    await click('.gate .primary');
    expect(document.querySelector('.powers .lucide-lock-keyhole')).toBeTruthy();
    expect(document.querySelectorAll('.options button')).toHaveLength(4);
    expect(document.querySelector('.stage-meta .tag')?.textContent).toContain('200');
    await click('.reveal');
    expect(document.querySelector('.answer a')?.getAttribute('href')).toContain(
      'Daken65jo/farra/issues/new?',
    );
    await click('.award');
    expect(document.querySelector('.score strong')?.textContent).toBe('200');
    expect(document.querySelector('.score[data-active=true] b')?.textContent).toBe('باء');
  });

  it('hides secret words even in family mode, then awards the round normally', async () => {
    const state = fixture();
    state.config.familyMode = true;
    const first = state.board[0].tiles[0];
    first.question = QuestionSchema.parse({
      ...first.question,
      mode: 'charades',
      promptAr: 'تفاحة',
      answerAr: 'تفاحة',
      hint: 'فاكهة',
      choicesAr: ['تفاحة'],
    });
    await render(state);
    await click('.tile');
    await click('.gate .primary');
    expect(document.querySelector('.charades-code path')).toBeTruthy();
    expect(document.body.textContent).not.toContain('تفاحة');
    expect(document.body.textContent).not.toContain('فاكهة');
    expect(document.querySelector('.assists, .options')).toBeNull();
    expect(document.querySelector('[role=timer]')).toBeTruthy();
    await click('.reveal');
    expect(document.querySelector('.answer h2')?.textContent).toBe('تفاحة');
    await click('.award');
    expect(document.querySelector('.score strong')?.textContent).toBe('200');
  });

  it('shows the letter medallion only after opening a question', async () => {
    const state = fixture();
    state.board[0].tiles[0].question.letter = 'م';
    await render(state);
    await click('.tile');
    expect(document.querySelector('.letter-badge')).toBeNull();
    await click('.gate .primary');
    expect(document.querySelector('.letter-badge')?.textContent).toBe('حرف «م»');
  });

  it('removes a cleared Arabic guess before picking the closest team', async () => {
    const state = fixture();
    const tile = state.board[0].tiles.find((t) => t.question.mode === 'closest_wins')!;
    await render(state);
    await click('.column:first-child .tile:nth-child(' + (tile.slotIndex + 1) + ')');
    await click('.gate .primary');
    const inputs = document.querySelectorAll<HTMLInputElement>('.guesses input');
    async function enter(index: number, value: string) {
      await act(async () => {
        Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value')!.set!.call(
          inputs[index],
          value,
        );
        inputs[index].dispatchEvent(new Event('input', { bubbles: true }));
      });
    }
    await enter(0, String(tile.question.numericAnswer));
    await enter(1, '١٢٣');
    await enter(0, '');
    await click('.reveal');
    expect(document.querySelector('.guesses .good')?.textContent).toContain('123');
  });

  it('waits for a winner before celebrating and offers a playable tiebreaker', async () => {
    const state = fixture();
    state.phase = 'tiebreaker';
    state.tiedTeamIds = state.teams.map((t) => t.id);
    const applause = vi.spyOn(sfx, 'playApplause');
    await render(state, <ResultsScreen />);
    expect(applause).not.toHaveBeenCalled();
    expect(confetti).not.toHaveBeenCalled();
    await click('.results>.primary');
    expect(document.querySelector('.stage-meta')?.textContent).toContain('كسر التعادل');
  });

  it('plays applause but suppresses confetti for reduced motion', async () => {
    const state = fixture();
    state.phase = 'finished';
    state.teams[0].score = 200;
    state.winnerTeamId = state.teams[0].id;
    const applause = vi.spyOn(sfx, 'playApplause');
    await render(state, <ResultsScreen />);
    expect(applause).toHaveBeenCalledOnce();
    expect(confetti).not.toHaveBeenCalled();
  });
});
