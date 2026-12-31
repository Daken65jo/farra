import { z } from 'zod';
import type { GameState } from '../engine';
import { payloadSchema, type CharadesPayload } from '../utils/charades';

const team = z.object({
  name: z.string(),
  color: z.enum(['blue', 'amber', 'emerald', 'rose']),
  score: z.number(),
});
const index = z.number().int().min(0).max(3);
const name = z.string().trim().min(1).max(24);
const player = z.object({ id: z.string(), name, teamIndex: index, connected: z.boolean() });
const snapshot = z.object({
  // Reject oversized remote rosters before parsing any of their elements.
  teams: z
    .custom<unknown[]>((v) => Array.isArray(v) && v.length >= 2 && v.length <= 4)
    .pipe(z.array(team)),
  phase: z.enum([
    'lobby',
    'board',
    'pre_reveal',
    'question',
    'answer_revealed',
    'tiebreaker',
    'finished',
  ]),
  activeTurn: index,
  questionStatus: z.enum(['waiting', 'open', 'charades', 'revealed']),
  seconds: z.number().nullable(),
  actor: player.nullable(),
  buzzerState: z.object({
    enabled: z.boolean(),
    open: z.boolean(),
    round: z.number(),
    winner: player.nullable(),
  }),
});
export const hostMessage = z
  .discriminatedUnion('type', [
    z.object({ type: z.literal('state'), state: snapshot, me: player.nullable() }),
    z.object({ type: z.literal('secret'), word: payloadSchema }),
    z.object({ type: z.literal('removed') }),
  ])
  .refine(
    (msg) =>
      msg.type !== 'state' ||
      (msg.state.activeTurn < msg.state.teams.length &&
        (!msg.me || msg.me.teamIndex < msg.state.teams.length)),
  );
const clientMessage = z.discriminatedUnion('type', [
  z.object({ type: z.literal('join'), name, teamIndex: index, token: z.string().uuid() }).strict(),
  z.object({ type: z.literal('buzz'), round: z.number().int() }).strict(),
]);
export type RoomTeam = z.infer<typeof team>;
export type Player = z.infer<typeof player>;
export type Snapshot = z.infer<typeof snapshot>;
export type HostMessage = z.infer<typeof hostMessage>;
export type ClientMessage = z.infer<typeof clientMessage>;
type Send = (msg: HostMessage) => void;
type Member = { player: Player; token: string; send?: Send };

export function normalizeRoomCode(input: string) {
  const digits = input
    .trim()
    .toUpperCase()
    .replace(/^FARRA[- ]?/, '')
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 1632));
  return /^\d{4}$/.test(digits) ? 'FARRA-' + digits : '';
}

function waiting(teams: RoomTeam[]): Snapshot {
  return {
    teams,
    phase: 'lobby',
    activeTurn: 0,
    questionStatus: 'waiting',
    seconds: null,
    actor: null,
    buzzerState: { enabled: false, open: false, round: 0, winner: null },
  };
}

// Only explicitly public fields ever cross the wire. The board contains every answer.
export function gameView(game: GameState) {
  const turn = game.activeTurn;
  const active = game.teams.findIndex((t) => t.id === (turn?.rapidTeamId ?? turn?.answeringTeamId));
  const status: Snapshot['questionStatus'] =
    game.phase === 'question'
      ? turn?.question.mode === 'charades' && !turn.rapidTeamId
        ? 'charades'
        : 'open'
      : game.phase === 'answer_revealed'
        ? 'revealed'
        : 'waiting';
  return {
    teams: game.teams.map(({ name, color, score }) => ({ name, color, score })),
    phase: game.phase,
    activeTurn: active < 0 ? game.activeTeamIndex : active,
    questionStatus: status,
    seconds:
      game.phase === 'question' && turn && turn.timer.stage !== 'idle'
        ? turn.timer.remainingSec
        : null,
  };
}

// Host authority is synchronous: two messages cannot both win the same round.
export class RoomHub {
  private members = new Map<string, Member>();
  private guests = new Set<Send>();
  private removed = new Set<string>();
  private serial = 0;
  private key = '';
  private data: Snapshot;
  private changed: () => void;
  private onBuzz: () => void;
  constructor(teams: RoomTeam[], changed = () => {}, onBuzz = () => {}) {
    this.data = waiting(teams);
    this.changed = changed;
    this.onBuzz = onBuzz;
  }
  get state() {
    return this.data;
  }
  get players() {
    return [...this.members.values()].map((m) => m.player);
  }
  attach(send: Send) {
    this.guests.add(send);
    send({ type: 'state', state: waiting(this.data.teams), me: null });
  }
  detach(send: Send) {
    this.guests.delete(send);
    const member = this.find(send);
    if (!member) return;
    member.send = undefined;
    member.player = { ...member.player, connected: false };
    this.publish();
  }
  private find(send: Send) {
    return [...this.members.values()].find((m) => m.send === send);
  }
  private publish() {
    const actor = this.data.actor;
    if (
      actor &&
      (!this.members.get(actor.id)?.send ||
        this.members.get(actor.id)?.player.teamIndex !== this.data.activeTurn)
    )
      this.data = { ...this.data, actor: null };
    for (const send of this.guests)
      send({ type: 'state', state: waiting(this.data.teams), me: null });
    for (const m of this.members.values())
      m.send?.({ type: 'state', state: this.data, me: m.player });
    this.changed();
  }
  receive(send: Send, raw: unknown) {
    const result = clientMessage.safeParse(raw);
    if (!result.success) return;
    const msg = result.data;
    if (msg.type === 'join') {
      if (!this.guests.has(send)) return;
      const existing = [...this.members.values()].find((m) => m.token === msg.token);
      if (this.removed.has(msg.token) || (!existing && !this.data.teams[msg.teamIndex])) {
        this.guests.delete(send);
        send({ type: 'removed' });
        return;
      }
      this.guests.delete(send);
      const p = existing?.player ?? {
        id: String(++this.serial),
        name: msg.name,
        teamIndex: msg.teamIndex,
      };
      this.members.set(p.id, { player: { ...p, connected: true }, token: msg.token, send });
      if (this.data.actor?.id === p.id) this.data = { ...this.data, actor: null };
      this.publish();
      return;
    }
    const buzzer = this.data.buzzerState;
    const member = this.find(send);
    if (!member || !buzzer.open || buzzer.round !== msg.round) return;
    this.data = { ...this.data, buzzerState: { ...buzzer, open: false, winner: member.player } };
    this.publish();
    this.onBuzz();
  }
  move(id: string, teamIndex: number) {
    const m = this.members.get(id);
    if (!m || !this.data.teams[teamIndex]) return;
    m.player = { ...m.player, teamIndex };
    this.publish();
  }
  remove(id: string) {
    const m = this.members.get(id);
    if (!m) return;
    this.removed.add(m.token);
    this.members.delete(id);
    m.send?.({ type: 'removed' });
    this.publish();
  }
  sync(game: GameState | null, roster = this.data.teams) {
    const next = game ? gameView(game) : waiting(roster);
    const key = game
      ? [game.matchId, game.turnNumber, game.activeTurn?.tileId, game.phase, next.activeTurn].join(
          '/',
        )
      : '';
    const reset = key !== this.key;
    this.key = key;
    const { actor, buzzerState } = this.data;
    this.data = { ...next, actor: reset ? null : actor, buzzerState };
    for (const m of this.members.values())
      if (!next.teams[m.player.teamIndex]) m.player = { ...m.player, teamIndex: 0 };
    if (reset) this.resetBuzzer(buzzerState.enabled);
    this.publish();
  }
  private resetBuzzer(enabled: boolean) {
    const open = enabled && this.data.questionStatus === 'open';
    this.data = {
      ...this.data,
      buzzerState: { enabled, open, round: this.data.buzzerState.round + 1, winner: null },
    };
  }
  setBuzzer(enabled: boolean) {
    this.resetBuzzer(enabled);
    this.publish();
  }
  selectActor(id: string, word: CharadesPayload) {
    const m = this.members.get(id);
    if (
      !m?.send ||
      this.data.questionStatus !== 'charades' ||
      m.player.teamIndex !== this.data.activeTurn
    )
      return false;
    this.data = { ...this.data, actor: m.player, seconds: 60 };
    this.publish();
    m.send({ type: 'secret', word });
    return true;
  }
  clearActor() {
    this.data = { ...this.data, actor: null };
    this.publish();
  }
  close() {
    for (const m of this.members.values()) m.send?.({ type: 'removed' });
    this.data = { ...this.data, actor: null };
    this.removed.clear();
    this.members.clear();
    this.guests.clear();
  }
}
