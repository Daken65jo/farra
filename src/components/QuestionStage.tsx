import { useState } from 'react';
import {
  Check,
  Eye,
  EyeOff,
  Flag,
  Gift,
  Lightbulb,
  LockKeyhole,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Timer,
  Zap,
} from 'lucide-react';
import { useMatch } from '../context/MatchContext';
import {
  calculateAwardPoints,
  canActivatePowerUp,
  evaluateClosestWins,
  rapidStealOrder,
  POWER_UP_LIST,
  POWER_UPS_BY_ID,
  type ActiveTurnState,
  type GameState,
  type PowerUpId,
  type TeamState,
} from '../engine';
import { sfx } from '../audio/sfx';
import { isArabicAnswerMatch, parseArabicNumber } from '../utils/arabic';
import { ActingStage, BuzzResult } from './RoomControls';
import { useRoom } from '../context/RoomContext';
import { CategoryIcon, Modal } from './UI';
import { AudioDialogueStage, VideoClipStage } from './MediaWidgets';
import { VisualTriviaStage } from './VisualTriviaStage';

type Props = { state: GameState; turn: ActiveTurnState };
const modes = {
  charades: 'ولا كلمة',
  direct: 'سؤال مفتوح',
  multiple_choice: 'اختيار من متعدد',
  visual: 'تحدٍّ بصري',
  hint_ladder: 'سلّم التلميحات',
  closest_wins: 'الأقرب يفوز',
};

function Powers({ state, turn }: Props) {
  const { dispatch } = useMatch();
  const [pending, setPending] = useState<PowerUpId | null>(null);
  const pre = !turn.isQuestionRevealed;
  const timeOnly = turn.question.mode === 'charades';
  const timeLabel = 'تمديد الوقت 30 ثانية';
  const team = state.teams.find((t) => t.id === turn.pickerTeamId)!;
  const target = state.teams.find(
    (t) => t.id === (turn.pitTargetTeamId || turn.benchedTeamId || turn.trapTargetTeamId),
  );
  const power = turn.activePowerUp;
  const available = POWER_UP_LIST.filter((p) =>
    pre
      ? p.timing === 'pre_reveal'
      : p.timing === 'post_reveal' && team.selectedPowerUps.includes(p.id),
  );
  return (
    <div className="powers stack">
      {!pre && (
        <small className="row">
          <LockKeyhole />
          دبل النقاط والحفرة مغلقان بعد كشف السؤال
        </small>
      )}
      {power ? (
        <div className="row flex-wrap justify-center">
          <b className="tag">
            <Zap />
            {timeOnly && power === 'hint_or_time' ? timeLabel : POWER_UPS_BY_ID[power].nameAr}{' '}
            {target && ' · ' + target.name}
          </b>
          {power === 'two_shots' &&
            (turn.attemptsRemaining === 2 ? (
              <button className="btn" onClick={() => dispatch({ type: 'USE_FIRST_SHOT_MISS' })}>
                أخطأنا المحاولة الأولى
              </button>
            ) : (
              <b>بقيت محاولة واحدة</b>
            ))}
        </div>
      ) : (
        <div className="row flex-wrap justify-center">
          {available.map((p) => {
            const result = canActivatePowerUp(state, p.id);
            const locked = !result.allowed && result.code !== 'TARGET_REQUIRED';
            return (
              <button
                key={p.id}
                className="btn"
                disabled={locked || (turn.timer.waitingForMedia && !pre)}
                title={locked ? result.reasonAr : p.shortDescAr}
                onClick={() => setPending(p.id)}
              >
                {locked ? <LockKeyhole /> : <Zap />}
                {p.id === 'hint_or_time' && timeOnly ? timeLabel : p.nameAr}
              </button>
            );
          })}
        </div>
      )}
      {pending && (
        <Modal
          title={
            timeOnly && pending === 'hint_or_time' ? timeLabel : POWER_UPS_BY_ID[pending].nameAr
          }
          close={() => setPending(null)}
        >
          <p>
            {timeOnly && pending === 'hint_or_time'
              ? 'أضف 30 ثانية إلى وقت التمثيل.'
              : POWER_UPS_BY_ID[pending].shortDescAr}
          </p>
          {pending === 'the_pit' && (
            <p>
              الخصم {state.config.pitMode === 'classic' ? '100٪' : '50٪'} من قيمة السؤال.
              {state.teams.length >= 3
                ? ' يحصل الفريق المستهدف بعد الخصم على درع يحميه حتى نهاية الجولة.'
                : ''}
            </p>
          )}
          {POWER_UPS_BY_ID[pending].requiresTarget ? (
            state.teams
              .filter((t) => t.id !== team.id)
              .map((t) => {
                const valid = canActivatePowerUp(state, pending, t.id);
                return (
                  <button
                    className={'btn ' + t.color}
                    key={t.id}
                    disabled={!valid.allowed}
                    onClick={() => {
                      dispatch({
                        type: 'ACTIVATE_POWER_UP',
                        powerUpId: pending,
                        targetTeamId: t.id,
                      });
                      setPending(null);
                    }}
                  >
                    <i className="dot" />
                    {t.name}
                    {valid.code === 'ANTI_DOGPILE_SHIELD' && (
                      <>
                        <ShieldCheck />
                        محمي
                      </>
                    )}
                  </button>
                );
              })
          ) : pending === 'hint_or_time' ? (
            <>
              {!timeOnly && (
                <button
                  className="btn"
                  disabled={turn.hintsRevealed >= 2}
                  onClick={() => {
                    dispatch({
                      type: 'ACTIVATE_POWER_UP',
                      powerUpId: pending,
                      hintOrTimeChoice: 'free_hint',
                    });
                    setPending(null);
                  }}
                >
                  تلميح مجاني
                </button>
              )}
              <button
                className="btn"
                onClick={() => {
                  dispatch({
                    type: 'ACTIVATE_POWER_UP',
                    powerUpId: pending,
                    hintOrTimeChoice: 'extra_time',
                  });
                  setPending(null);
                }}
              >
                إضافة 30 ثانية
              </button>
            </>
          ) : (
            <button
              className="btn primary"
              disabled={!canActivatePowerUp(state, pending).allowed}
              onClick={() => {
                dispatch({ type: 'ACTIVATE_POWER_UP', powerUpId: pending });
                setPending(null);
              }}
            >
              تفعيل الوسيلة
            </button>
          )}
        </Modal>
      )}
    </div>
  );
}

function Clock({ state, turn }: Props) {
  const { dispatch } = useMatch();
  const {
    stage,
    remainingSec: sec,
    isPaused,
    waitingForMedia,
    pausedPrimaryRemainingSec,
  } = turn.timer;
  const order = rapidStealOrder(state);
  const current = order.findIndex((t) => t.id === turn.rapidTeamId);
  const pauseLabel = isPaused ? 'استئناف المؤقت' : 'إيقاف المؤقت مؤقتًا';
  return (
    <div className="row clock flex-wrap">
      {stage === 'idle' ? (
        <b>بدون مؤقت</b>
      ) : (
        <>
          <strong role="timer" className={sec <= 5 ? 'urgent' : sec <= 15 ? 'warning' : 'good'}>
            {stage === 'phone' ? <Phone /> : <Timer />}
            {stage === 'phone'
              ? 'اتصال'
              : stage === 'steal'
                ? 'سرقة'
                : stage === 'ended'
                  ? 'انتهى الوقت'
                  : ''}{' '}
            <bdi dir="ltr">
              {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}
            </bdi>
          </strong>
          <button
            className="icon"
            aria-label={pauseLabel}
            title={pauseLabel}
            disabled={stage === 'ended' || waitingForMedia}
            onClick={() => dispatch({ type: 'TOGGLE_PAUSE_TIMER' })}
          >
            {isPaused ? <Play /> : <Pause />}
          </button>
          {stage === 'phone' ? (
            <>
              <span>المؤقت الرئيسي متوقف {pausedPrimaryRemainingSec} ث</span>
              <button className="btn" onClick={() => dispatch({ type: 'END_PHONE_TIMER' })}>
                إنهاء الاتصال
              </button>
            </>
          ) : (
            <button
              className="btn"
              disabled={waitingForMedia}
              onClick={() => dispatch({ type: 'ADD_TIMER_SECONDS' })}
            >
              <bdi dir="ltr">+15</bdi>ث
            </button>
          )}
        </>
      )}
      {!turn.isTiebreaker && stage !== 'phone' && (
        <>
          {current < order.length - 1 && (
            <button
              className="btn"
              disabled={waitingForMedia}
              onClick={() => dispatch({ type: 'START_STEAL_TIMER' })}
            >
              ختم السرعة: مرّر للفريق التالي ({state.config.stealTimerSec === 15 ? 15 : 10} ث)
            </button>
          )}
          <div className="rapid-chain row flex-wrap" aria-label="ترتيب السرقة" aria-live="polite">
            {order.map((t, i) => (
              <span key={t.id} className={'row ' + t.color}>
                {i > 0 && <span aria-hidden="true">←</span>}
                <b aria-current={i === current} data-past={i < current}>
                  <i className="dot" />
                  {t.name}
                </b>
              </span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function Guesses({ turn, teams }: { turn: ActiveTurnState; teams: TeamState[] }) {
  const { dispatch } = useMatch();
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const closest = evaluateClosestWins(
    turn.closestGuesses,
    turn.question.numericAnswer!,
  ).closestTeamIds;
  return (
    <div className="guesses">
      {teams.map((t) => {
        const best = turn.isAnswerRevealed && closest.includes(t.id);
        const value = inputs[t.id] ?? String(turn.closestGuesses[t.id] ?? '');
        return (
          <label key={t.id} className={t.color}>
            <i className="dot" />
            {t.name}
            {turn.isAnswerRevealed ? (
              <strong className={best ? 'good' : ''}>
                {turn.closestGuesses[t.id] ?? '—'} {best && ' · الأقرب'}
              </strong>
            ) : (
              <input
                inputMode="decimal"
                placeholder={turn.question.numericUnitAr || 'التقدير'}
                value={value}
                aria-invalid={Boolean(value && parseArabicNumber(value) === null)}
                onChange={(e) => {
                  setInputs({ ...inputs, [t.id]: e.target.value });
                  const num = parseArabicNumber(e.target.value);
                  if (num !== null)
                    dispatch({ type: 'SUBMIT_CLOSEST_GUESS', teamId: t.id, value: num });
                  else dispatch({ type: 'CLEAR_CLOSEST_GUESS', teamId: t.id });
                }}
              />
            )}
          </label>
        );
      })}
    </div>
  );
}

function Judgment({
  turn,
  teams,
  points,
  steal,
}: {
  turn: ActiveTurnState;
  teams: TeamState[];
  points: number;
  steal: number;
}) {
  const { dispatch } = useMatch();
  const q = turn.question;
  const issue = new URLSearchParams({
    title: 'ملاحظة على السؤال ' + q.uid,
    body: [
      q.promptAr,
      'الإجابة المعروضة: ' + q.answerAr,
      'المصدر: ' + q.source,
      'معرّف السؤال: ' + q.slug,
      '',
      'ملاحظتي: ',
    ].join('\n'),
  });
  function judge(id?: string) {
    if (id) sfx.playCorrect();
    else sfx.playWrong();
    if (turn.isTiebreaker) dispatch({ type: 'RESOLVE_TIEBREAKER', winnerTeamId: id ?? null });
    else
      dispatch({
        type: 'JUDGE_QUESTION',
        awardType: !id ? 'nobody' : id === turn.answeringTeamId ? 'active' : 'steal',
        winnerTeamId: id,
      });
  }
  return (
    <div className="stack answer enter">
      <div>
        <small>الإجابة الصحيحة</small>
        <h2 dir="auto">{q.answerAr}</h2>
        <p>
          المصدر · <bdi>{q.source}</bdi>
        </p>
      </div>
      <div className="row flex-wrap justify-center">
        {teams.map((t) => {
          const active = turn.isTiebreaker || t.id === turn.answeringTeamId;
          return (
            <button key={t.id} className={'btn award ' + t.color} onClick={() => judge(t.id)}>
              <i className="dot" />
              {active ? 'نقاط لـ ' : 'سرقة لـ '}
              {t.name}
              <bdi dir="ltr">+{active ? points : steal}</bdi>
            </button>
          );
        })}
        <button className="btn" onClick={() => judge()}>
          لا أحد
        </button>
      </div>
      <a
        className="link self-center"
        target="_blank"
        rel="noopener noreferrer"
        href={'https://github.com/Daken65jo/farra/issues/new?' + issue}
      >
        <Flag />
        إبلاغ عن ملاحظة
      </a>
    </div>
  );
}

export const HOST_ANSWER_HIDDEN_KEY = 'farra.hostAnswerHidden';

function readHostAnswerHidden(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage?.getItem(HOST_ANSWER_HIDDEN_KEY) === '1';
  } catch {
    return false;
  }
}

function writeHostAnswerHidden(hidden: boolean): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage?.setItem(HOST_ANSWER_HIDDEN_KEY, hidden ? '1' : '0');
    }
  } catch {
    // Session only
  }
}

function HostAnswerPreview({ answer }: { answer: string }) {
  const [hidden, setHidden] = useState<boolean>(readHostAnswerHidden);
  function toggle() {
    const next = !hidden;
    setHidden(next);
    writeHostAnswerHidden(next);
  }
  return (
    <aside className="host-answer-bar row flex-wrap" aria-label="إجابة الهوست الخاصة">
      <span className="tag">
        <ShieldCheck />
        إجابة الهوست
      </span>
      {hidden ? (
        <span className="host-answer-muted">مخفية عن الشاشة</span>
      ) : (
        <b className="host-answer-text" dir="auto">
          {answer}
        </b>
      )}
      <button
        type="button"
        className="btn host-answer-toggle ms-auto"
        aria-pressed={!hidden}
        onClick={toggle}
      >
        {hidden ? <Eye /> : <EyeOff />}
        {hidden ? 'إظهار للهوست' : 'إخفاء عن الشاشة'}
      </button>
    </aside>
  );
}

export function QuestionStage({ state, turn }: Props) {
  const { dispatch } = useMatch();
  const room = useRoom();
  const hub = room?.active ? room.hub : null;
  const [choice, setChoice] = useState('');
  const column = state.board.find((c) => c.category.id === turn.categoryId);
  const tile = column?.tiles.find((t) => t.id === turn.tileId);
  const teams = state.teams
    .filter((t) => !turn.isTiebreaker || state.tiedTeamIds.includes(t.id))
    .sort((a, b) => Number(b.id === turn.answeringTeamId) - Number(a.id === turn.answeringTeamId));
  const team = teams.find((t) => t.id === (turn.rapidTeamId ?? turn.answeringTeamId))!;
  const q = turn.question;
  const acting = q.mode === 'charades';
  const revealed = turn.isAnswerRevealed;
  const points = (isSteal: boolean) =>
    tile ? calculateAwardPoints({ tile, turn, config: state.config, isSteal }) : 100;

  const buzzWinner = hub?.state.buzzerState.winner ?? null;
  const buzzReactionMs = hub?.state.buzzerState.reactionMs ?? undefined;
  const buzzTeam = buzzWinner ? state.teams[buzzWinner.teamIndex] : null;
  const buzzPoints = buzzTeam
    ? points(!turn.isTiebreaker && buzzTeam.id !== turn.answeringTeamId)
    : points(false);

  function awardBuzzerWinner() {
    if (!buzzTeam || !buzzWinner) return;
    sfx.playCorrect();
    if (turn.isTiebreaker) {
      dispatch({
        type: 'RESOLVE_TIEBREAKER',
        winnerTeamId: buzzTeam.id,
        viaBuzzer: true,
        playerId: buzzWinner.id,
        playerName: buzzWinner.name,
        buzzerReactionMs: buzzReactionMs,
      });
    } else {
      dispatch({
        type: 'JUDGE_QUESTION',
        awardType: buzzTeam.id === turn.answeringTeamId ? 'active' : 'steal',
        winnerTeamId: buzzTeam.id,
        viaBuzzer: true,
        playerId: buzzWinner.id,
        playerName: buzzWinner.name,
        buzzerReactionMs: buzzReactionMs,
      });
    }
  }

  function reopenBuzzerAfterMiss() {
    if (!hub) return;
    if (buzzWinner && buzzTeam) {
      sfx.playWrong();
      dispatch({
        type: 'RECORD_WRONG_BUZZ',
        teamId: buzzTeam.id,
        playerId: buzzWinner.id,
        playerName: buzzWinner.name,
        buzzerReactionMs: buzzReactionMs,
      });
    }
    hub.setBuzzer(true);
  }
  if (!turn.isQuestionRevealed)
    return (
      <section className={'panel gate stack enter ' + team.color}>
        {column && <CategoryIcon category={column.category} />}
        <h2>{column?.category.titleAr}</h2>
        <strong>{q.difficulty} نقطة</strong>
        <h3>
          <i className="dot" />
          دور فريق {team.name}
        </h3>
        <p>يمكنك استخدام وسيلة واحدة في هذا الدور. بعد كشف السؤال يُغلق الدبل والحفرة.</p>
        <Powers state={state} turn={turn} />
        <button
          className="btn primary"
          onClick={() =>
            dispatch({
              type: 'REVEAL_QUESTION',
              awaitActor: acting && hub?.players.some((p) => p.connected),
            })
          }
        >
          <Eye />
          اكشف السؤال
        </button>
        {!turn.activePowerUp && (
          <button
            className="link self-center"
            onClick={() => dispatch({ type: 'CANCEL_TILE_SELECTION' })}
          >
            العودة إلى اللوحة
          </button>
        )}
      </section>
    );

  return (
    <section className="panel stage stack enter">
      <div className="row flex-wrap stage-meta">
        {column ? (
          <>
            <CategoryIcon category={column.category} />
            <b>{column.category.titleAr}</b>
          </>
        ) : (
          <b>سؤال كسر التعادل</b>
        )}
        <span>{modes[q.mode]}</span>
        {!turn.isTiebreaker && (
          <span className={team.color}>
            <i className="dot" />
            {team.name}
          </span>
        )}
        <b className="tag ms-auto">
          {tile?.isHiddenTreasure && (
            <>
              <Gift />
              الكنز
            </>
          )}
          {points(Boolean(turn.rapidTeamId))} نقطة
        </b>
      </div>
      {!revealed && hub && <HostAnswerPreview answer={q.answerAr} />}
      {!revealed && hub && (
        <BuzzResult
          state={hub.state}
          points={buzzPoints}
          onCorrect={buzzTeam ? awardBuzzerWinner : undefined}
          reopen={reopenBuzzerAfterMiss}
        />
      )}
      {!revealed && <Clock state={state} turn={turn} />}
      {acting ? (
        !revealed && (
          <ActingStage
            question={q}
            category={column?.category.titleAr ?? 'ولا كلمة'}
            rapid={!!turn.rapidTeamId}
          />
        )
      ) : (
        <h1 className="prompt">
          {q.letter && <span className="letter-badge">حرف «{q.letter}»</span>}
          {q.promptAr}
        </h1>
      )}
      <div className={q.media || q.videoClip || q.audioDialogue ? 'split' : ''}>
        {q.media && (
          <VisualTriviaStage
            media={q.media}
            hintsRevealed={turn.hintsRevealed}
            isRevealed={revealed}
            onLoadingChange={(loading) => dispatch({ type: 'SET_MEDIA_READY', ready: !loading })}
          />
        )}
        {q.videoClip && <VideoClipStage clip={q.videoClip} isRevealed={revealed} />}
        {q.audioDialogue && <AudioDialogueStage dialogue={q.audioDialogue} />}
        <div className="stack">
          {q.mode === 'closest_wins' && <Guesses teams={teams} turn={turn} />}
          {!acting && (turn.choicesUnlocked || state.config.familyMode) && (
            <div className="options">
              {q.choicesAr.map((option, i) => (
                <button
                  key={i}
                  className="btn"
                  aria-pressed={choice === option}
                  disabled={revealed}
                  data-correct={
                    revealed && isArabicAnswerMatch(option, q.answerAr, q.acceptedAnswers)
                  }
                  onClick={() => setChoice(option)}
                >
                  <b>{'أبجد'[i]}</b>
                  {option}
                  {revealed && isArabicAnswerMatch(option, q.answerAr, q.acceptedAnswers) && (
                    <Check />
                  )}
                </button>
              ))}
            </div>
          )}
          {revealed ? (
            <Judgment turn={turn} teams={teams} points={points(false)} steal={points(true)} />
          ) : (
            <>
              {!acting &&
                q.hintsAr.slice(0, turn.hintsRevealed).map((hint, i) => (
                  <p key={i} className="hint enter">
                    <Lightbulb />
                    {hint}
                  </p>
                ))}
              <button
                className="btn primary reveal"
                onClick={() => dispatch({ type: 'REVEAL_ANSWER' })}
              >
                <Eye />
                اكشف الإجابة
              </button>
              {!acting && !turn.isTiebreaker && (
                <div className="assists" role="group" aria-label="وسائل مساعدة السؤال">
                  <button
                    disabled={turn.hintsRevealed >= 2}
                    onClick={() => dispatch({ type: 'REVEAL_HINT' })}
                  >
                    <Lightbulb />
                    {turn.hintsRevealed >= 2 ? (
                      'اكتملت التلميحات'
                    ) : (
                      <>
                        {turn.hintsRevealed ? 'تلميح ثانٍ' : 'تلميح'}
                        <bdi dir="ltr">
                          {turn.hintsRevealed - turn.freeHintsUsed === 0 ? '67%' : '33%'}
                        </bdi>
                      </>
                    )}
                  </button>
                  {!turn.choicesUnlocked && !state.config.familyMode && (
                    <button onClick={() => dispatch({ type: 'UNLOCK_CHOICES' })}>
                      إظهار الخيارات <bdi dir="ltr">−50%</bdi>
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
      {!turn.isTiebreaker && !revealed && <Powers state={state} turn={turn} />}
    </section>
  );
}
