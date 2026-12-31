import { expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import {
  RoomHub,
  hostMessage,
  normalizeRoomCode,
  type HostMessage,
  type RoomTeam,
} from '../services/hostRoom';
import { CategoryPackSchema } from '../schema/pack';
import { createMatchState, DEFAULT_TEAM_POWER_UPS, gameReducer } from '../engine';

const teams: RoomTeam[] = [
  { name: 'أ', score: 0, color: 'blue' },
  { name: 'ب', score: 0, color: 'amber' },
];
function open(pack: string) {
  const data = CategoryPackSchema.parse(
    JSON.parse(readFileSync('public/data/packs/' + pack + '.json', 'utf8')),
  );
  const categories = Array.from({ length: 6 }, (_, i) => ({
    category: { ...data.category, id: 'test-' + i },
    questions: [200, 400, 600].flatMap((d) =>
      data.questions.filter((q) => q.difficulty === d).slice(0, 2),
    ),
  }));
  const state = createMatchState({
    teams: teams.map((t) => ({ ...t, selectedPowerUps: DEFAULT_TEAM_POWER_UPS })),
    categories,
    config: { timerPreset: 'off' },
  });
  const selected = gameReducer(state, { type: 'SELECT_TILE', tileId: state.board[0].tiles[0].id });
  return gameReducer(selected, { type: 'REVEAL_QUESTION', awaitActor: true });
}
function setup() {
  const buzz = vi.fn();
  const hub = new RoomHub(teams, () => {}, buzz);
  function join(teamIndex: number, token = crypto.randomUUID()) {
    const log: HostMessage[] = [];
    const send = (msg: HostMessage) => log.push(hostMessage.parse(msg));
    hub.attach(send);
    hub.receive(send, { type: 'join', name: 'لاعب ' + teamIndex, teamIndex, token });
    return { log, send, token };
  }
  return { hub, buzz, join, a: join(0), b: join(1) };
}

it('rejects out-of-range team references and oversized remote rosters', () => {
  const { hub } = setup();
  const raw = { type: 'state', state: hub.state, me: { ...hub.players[0], teamIndex: 3 } };
  expect(hostMessage.safeParse(raw).success).toBe(false);
  expect(
    hostMessage.safeParse({ ...raw, state: { ...hub.state, teams: Array(5).fill(teams[0]) } })
      .success,
  ).toBe(false);
});

it('accepts four Arabic or Latin digits and rejects invalid room codes', () => {
  expect(normalizeRoomCode('٤٨٢٩')).toBe('FARRA-4829');
  expect(normalizeRoomCode('farra-4829')).toBe('FARRA-4829');
  expect(normalizeRoomCode('123456')).toBe('');
});
it('binds a reconnect to its original seat, honors moves and rejects evicted clients', () => {
  const { hub, a, join } = setup();
  const id = hub.players[0].id;
  hub.move(id, 1);
  hub.detach(a.send);
  expect(hub.players[0].connected).toBe(false);
  const resumed = join(0, a.token);
  expect(hub.players).toHaveLength(2);
  expect(hub.players[0]).toMatchObject({ connected: true, teamIndex: 1, id });
  hub.remove(id);
  expect(resumed.log.at(-1)).toEqual({ type: 'removed' });
  expect(join(0, a.token).log.at(-1)).toEqual({ type: 'removed' });
  expect(hub.players).toHaveLength(1);
});
it('locks on first arrival, ignores forgeries, duplicates and stale rounds', () => {
  const { hub, buzz, a, b } = setup();
  hub.setBuzzer(true);
  expect(hub.state.buzzerState.open).toBe(false);
  const game = open('quran-juz');
  hub.sync(game);
  const msg = { type: 'buzz', round: hub.state.buzzerState.round };
  hub.receive(() => {}, msg);
  hub.receive(a.send, { ...msg, teamIndex: 1 });
  expect(buzz).not.toHaveBeenCalled();
  hub.receive(a.send, msg);
  hub.receive(b.send, msg);
  hub.sync(game);
  expect(buzz).toHaveBeenCalledTimes(1);
  expect(hub.state.buzzerState.winner).toEqual(hub.players[0]);
  hub.setBuzzer(true);
  hub.receive(a.send, msg);
  expect(hub.state.buzzerState.winner).toBeNull();
  hub.receive(b.send, { ...msg, round: hub.state.buzzerState.round });
  expect(hub.state.buzzerState.winner).toEqual(hub.players[1]);
  hub.sync(gameReducer(game, { type: 'REVEAL_ANSWER' }));
  expect(hub.state.buzzerState).toMatchObject({ open: false, winner: null });
});
it('starts a synchronized minute and delivers the word only to the active actor', () => {
  const { hub, a, b } = setup();
  const game = open('charades-general');
  expect(game.activeTurn?.timer).toMatchObject({ remainingSec: 60, isPaused: true });
  const word = { w: game.activeTurn!.question.answerAr, c: 'ولا كلمة', h: 'تلميح خاص' };
  hub.sync(game);
  hub.setBuzzer(true);
  expect(hub.state.buzzerState.open).toBe(false);
  expect(hub.selectActor(hub.players[1].id, word)).toBe(false);
  expect(hub.selectActor(hub.players[0].id, word)).toBe(true);
  const running = gameReducer(game, { type: 'START_CHARADES_TIMER' });
  hub.sync(gameReducer(running, { type: 'TICK_TIMER' }));
  expect(hub.state.seconds).toBe(59);
  expect(hub.state.actor?.id).toBe(hub.players[0].id);
  expect(a.log.filter((m) => m.type === 'secret')).toEqual([{ type: 'secret', word }]);
  expect(JSON.stringify(b.log)).not.toContain(word.w);
  expect(JSON.stringify(b.log)).not.toContain(word.h);
  expect(JSON.stringify(b.log)).not.toContain(a.token);
  hub.detach(a.send);
  expect(hub.state.actor).toBeNull();
  expect(hub.selectActor(hub.players[0].id, word)).toBe(false);
});
