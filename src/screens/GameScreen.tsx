import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  Check,
  Crown,
  Home,
  Minus,
  Plus,
  ShieldCheck,
  SquarePen,
  Tv,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { sfx } from '../audio/sfx';
import { useMatch } from '../context/MatchContext';
import { useRoom } from '../context/RoomContext';
import { accent, CategoryArtwork, Modal } from '../components/UI';
import { RoomControls } from '../components/RoomControls';
import { QuestionStage } from '../components/QuestionStage';
import type { GameState } from '../engine';
import { parseArabicNumber } from '../utils/arabic';

function ScoreControls({ state }: { state: GameState }) {
  const { dispatch } = useMatch();
  const [modal, setModal] = useState<'adjust' | 'undo' | null>(null);
  const [value, setValue] = useState('100');
  const amount = parseArabicNumber(value);
  const valid = amount !== null && amount > 0 && Number.isSafeInteger(amount);
  return (
    <>
      <button
        aria-label="تعديل النقاط"
        title="تعديل النقاط"
        className="icon"
        onClick={() => setModal('adjust')}
      >
        <SquarePen />
      </button>
      <button
        aria-label="التراجع عن آخر سؤال"
        title="التراجع عن آخر سؤال"
        className="icon"
        disabled={!state.undoStack.length}
        onClick={() => setModal('undo')}
      >
        <Undo2 />
      </button>
      {modal === 'adjust' && (
        <Modal title="تعديل النقاط" close={() => setModal(null)}>
          <label>
            مقدار التعديل
            <input
              className="mt-2"
              inputMode="numeric"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </label>
          {!valid && <p role="alert">أدخل عددًا صحيحًا أكبر من صفر.</p>}
          {state.teams.map((t) => (
            <div className={'row ' + t.color} key={t.id}>
              <i className="dot" />
              <b className="grow">{t.name}</b>
              <strong>{t.score}</strong>
              {[-1, 1].map((sign) => (
                <button
                  key={sign}
                  className="icon"
                  disabled={!valid}
                  aria-label={(sign === 1 ? 'زيادة نقاط ' : 'خصم نقاط ') + t.name}
                  onClick={() =>
                    dispatch({ type: 'ADJUST_SCORE', teamId: t.id, delta: sign * amount! })
                  }
                >
                  {sign === 1 ? <Plus /> : <Minus />}
                </button>
              ))}
            </div>
          ))}
          <button className="btn primary" onClick={() => setModal(null)}>
            تم
          </button>
        </Modal>
      )}
      {modal === 'undo' && (
        <Modal title="التراجع عن آخر سؤال؟" close={() => setModal(null)}>
          <p>
            سيُفتح آخر سؤال مكتمل وتعود النقاط ووسائل المساعدة إلى حالتها السابقة.
            {state.activeTurn ? ' سيُلغى السؤال الحالي أيضًا.' : ''}
          </p>
          <button
            className="btn primary"
            onClick={() => {
              dispatch({ type: 'UNDO_LAST_TURN' });
              setModal(null);
            }}
          >
            تأكيد التراجع
          </button>
        </Modal>
      )}
    </>
  );
}

function Board({ state }: { state: GameState }) {
  const { dispatch, resetNotices, dismissResetNotices } = useMatch();
  const team = state.teams[state.activeTeamIndex];
  return (
    <div className="stack enter">
      {resetNotices.length > 0 && (
        <div className="row panel">
          <div>
            {resetNotices.map((n) => (
              <p key={n.categoryId}>{n.messageAr}</p>
            ))}
          </div>
          <button className="icon ms-auto" aria-label="إغلاق" onClick={dismissResetNotices}>
            <X />
          </button>
        </div>
      )}
      <div className={'row turn-title ' + team.color}>
        <Crown />
        <h2>دور فريق {team.name}</h2>
        <span className="ms-auto">
          السؤال {state.turnNumber} من {state.board.length * 6}
        </span>
      </div>
      <div className="board" data-columns={state.board.length}>
        {state.board.map(({ category, tiles }) => (
          <section className="column" key={category.id} style={accent(category.accentColor)}>
            <h3>
              <CategoryArtwork category={category} />
              {category.titleAr}
            </h3>
            <div className="tiles">
              {tiles.map((tile) => {
                const winner = state.teams.find((t) => t.id === tile.resolvedByTeamId);
                return (
                  <button
                    className={'tile ' + (winner?.color ?? '')}
                    data-value={tile.difficulty}
                    key={tile.id}
                    disabled={tile.status !== 'available'}
                    aria-label={
                      category.titleAr +
                      ' · ' +
                      tile.difficulty +
                      ' · ' +
                      ((tile.slotIndex % 2) + 1) +
                      (tile.status === 'answered' ? ' · ' + (winner?.name || 'لا أحد') : '')
                    }
                    onClick={() => dispatch({ type: 'SELECT_TILE', tileId: tile.id })}
                  >
                    {tile.status === 'available' ? (
                      tile.difficulty
                    ) : winner ? (
                      <>
                        <Check />
                        <span className="truncate">{winner.name}</span>
                      </>
                    ) : (
                      <Minus />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      {state.lastOutcome && (
        <p role="status" className="text-center">
          {state.lastOutcome.summaryAr}
        </p>
      )}
    </div>
  );
}

export function GameScreen({
  onHome,
  confirmingHome,
}: {
  onHome?: () => void;
  confirmingHome?: boolean;
}) {
  const { state, dispatch, muted, toggleMute } = useMatch();
  const room = useRoom();
  const [tv, setTv] = useState(false);
  const turn = state?.activeTurn;
  const timer = turn?.timer;
  const buzzerLocked = Boolean(room?.active && room.hub.state.buzzerState.winner);
  const running =
    !confirmingHome &&
    !buzzerLocked &&
    state?.phase === 'question' &&
    timer &&
    !timer.isPaused &&
    !timer.waitingForMedia;
  useEffect(() => {
    if (!running) return;
    const interval = window.setInterval(() => dispatch({ type: 'TICK_TIMER' }), 1000);
    return () => clearInterval(interval);
  }, [running, dispatch, timer?.stage, turn?.rapidTeamId, turn?.tileId]);
  useEffect(() => {
    if (running && timer.remainingSec <= 5) sfx.playTick(timer.remainingSec);
    if (timer?.stage === 'ended') sfx.playWrong();
  }, [timer?.remainingSec, timer?.stage, running]);
  useEffect(() => {
    function sync() {
      setTv(Boolean(document.fullscreenElement));
    }
    const small = window.matchMedia('(max-width: 767px)');
    function resized() {
      if (!small.matches) return;
      setTv(false);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    }
    small.addEventListener('change', resized);
    document.addEventListener('fullscreenchange', sync);
    return () => {
      document.removeEventListener('fullscreenchange', sync);
      small.removeEventListener('change', resized);
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    };
  }, []);
  useEffect(() => {
    if (state?.phase !== 'question') return;
    function shortcut(e: KeyboardEvent) {
      if (
        e.repeat ||
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        document.querySelector('dialog[open]') ||
        (e.target instanceof Element &&
          e.target.closest(
            'input,textarea,select,[contenteditable=true],button:focus-visible,a:focus-visible',
          ))
      )
        return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        dispatch({ type: e.code === 'Space' ? 'TOGGLE_PAUSE_TIMER' : 'REVEAL_ANSWER' });
      }
    }
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [state?.phase, dispatch]);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [state?.phase]);
  if (!state) return <Navigate to="/" replace />;
  if (state.phase === 'finished' || state.phase === 'tiebreaker')
    return <Navigate to="/results" replace />;
  const toggleTv = () => {
    setTv(!tv);
    if (tv) {
      if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    } else void document.documentElement.requestFullscreen?.().catch(() => {});
  };
  const muteLabel = muted ? 'تشغيل الصوت' : 'كتم الصوت';
  return (
    <main className={'page game stack ' + (tv ? 'tv' : '')}>
      <div className="scorebar row">
        <div className="scores">
          {state.teams.map((t, i) => (
            <div
              key={t.id}
              className={'score ' + t.color}
              data-active={
                turn?.isTiebreaker
                  ? state.tiedTeamIds.includes(t.id)
                  : turn?.rapidTeamId
                    ? turn.rapidTeamId === t.id
                    : i === state.activeTeamIndex
              }
            >
              <i className="dot" />
              <b className="truncate">{t.name}</b>
              {t.pitImmunity && <ShieldCheck aria-label="محمي من الحفرة" />}
              <strong>{t.score}</strong>
            </div>
          ))}
        </div>
        <div className="row score-actions">
          {onHome && (
            <button className="btn game-home" onClick={onHome}>
              <Home />
              الرئيسية
            </button>
          )}
          <RoomControls compact />
          <ScoreControls state={state} />
          <button
            className="btn tv-button"
            aria-label={tv ? 'إغلاق وضع التلفاز' : 'وضع التلفاز'}
            aria-pressed={tv}
            onClick={toggleTv}
          >
            <Tv />
            <span>{tv ? 'إغلاق وضع التلفاز' : 'وضع التلفاز'}</span>
          </button>
          <button className="icon" aria-label={muteLabel} title={muteLabel} onClick={toggleMute}>
            {muted ? <VolumeX /> : <Volume2 />}
          </button>
        </div>
      </div>
      {state.lastErrorAr && (
        <div className="row" role="alert">
          {state.lastErrorAr}
          <button
            className="icon"
            aria-label="إغلاق"
            onClick={() => dispatch({ type: 'CLEAR_ERROR' })}
          >
            <X />
          </button>
        </div>
      )}
      {turn ? (
        <QuestionStage key={turn.tileId} state={state} turn={turn} />
      ) : (
        <Board state={state} />
      )}
    </main>
  );
}
