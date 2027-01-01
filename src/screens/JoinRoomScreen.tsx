import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Award,
  Bell,
  Check,
  ChevronDown,
  Crown,
  Flame,
  LayoutGrid,
  Lightbulb,
  Pause,
  Radio,
  Sparkles,
  Timer,
} from 'lucide-react';
import { joinPeer, roomLabels, type RoomStatus } from '../services/roomTransport';
import {
  normalizeRoomCode,
  type BoardSnapshot,
  type LiveQuestionSnapshot,
  type LobbySnapshot,
  type Player,
  type ResultsSnapshot,
  type Snapshot,
} from '../services/hostRoom';
import { BuzzResult } from '../components/RoomControls';
import { AudioDialogueStage, VideoClipStage } from '../components/MediaWidgets';
import { accent, CategoryIcon } from '../components/UI';
import { VisualTriviaStage } from '../components/VisualTriviaStage';
import { isArabicAnswerMatch } from '../utils/arabic';
import type { CharadesPayload } from '../utils/charades';
import { SecretCard } from './RevealScreen';

function LobbyMirror({ lobby }: { lobby: LobbySnapshot }) {
  return (
    <section className="stack phone-lobby" aria-label="معاينة اختيار الفئات">
      <div className="panel stack">
        <div className="row flex-wrap">
          <b>الفئات المختارة</b>
          <span className="tag ms-auto" dir="ltr">
            {lobby.selectedTitles.length}/{lobby.requiredCount}
          </span>
        </div>
        {lobby.selectedTitles.length > 0 ? (
          <div className="row flex-wrap phone-lobby-pills">
            {lobby.selectedTitles.map((title) => (
              <span className="tag" key={title}>
                {title}
              </span>
            ))}
          </div>
        ) : (
          <p>بانتظار اختيار الهوست للفئات…</p>
        )}
      </div>

      {lobby.catalog.length > 0 && (
        <details className="panel phone-catalog">
          <summary className="row">
            <LayoutGrid />
            استعراض الفئات المتاحة ({lobby.totalCatalogCount} فئة)
            <ChevronDown className="ms-auto" />
          </summary>
          <p className="mt-3">معاينة للقراءة فقط — اقترح الفئات التي تفضّلها على الهوست.</p>
          <div className="stack mt-4">
            {lobby.catalog.map((group) => (
              <div key={group.groupId} className="stack phone-catalog-group">
                <h3>
                  {group.groupTitleAr}{' '}
                  <small>({group.categories.length})</small>
                </h3>
                <div className="phone-catalog-items">
                  {group.categories.map((cat) => (
                    <span
                      key={cat.id}
                      className="phone-catalog-pill row"
                      style={accent(cat.accentColor)}
                    >
                      <CategoryIcon category={cat} />
                      <span>{cat.titleAr}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </details>
      )}
    </section>
  );
}

function BoardMirror({ board, preparing }: { board: BoardSnapshot; preparing: boolean }) {
  return (
    <section className="stack phone-board-wrap" aria-label="لوحة الأسئلة للقراءة فقط">
      <div className="row flex-wrap">
        <span className="tag">
          <LayoutGrid />
          لوحة الأسئلة (للمشاهدة)
        </span>
        <small className="ms-auto">
          المتبقي {board.remainingCount} من {board.totalCount}
        </small>
      </div>
      {preparing && (
        <p className="panel text-center" role="status">
          الهوست يجهّز السؤال المختار…
        </p>
      )}
      <div className="phone-board">
        {board.categories.map((cat) => (
          <article
            key={cat.id}
            className="panel phone-board-cat stack"
            style={accent(cat.accentColor)}
          >
            <h3 className="row">
              <CategoryIcon category={{ icon: cat.icon, accentColor: cat.accentColor }} />
              <span>{cat.title}</span>
            </h3>
            <div className="phone-board-tiles">
              {cat.tiles.map((tile) => (
                <span
                  key={tile.id}
                  className={'phone-tile ' + (tile.winnerColor ?? '')}
                  data-value={tile.value}
                  data-used={tile.used}
                  aria-label={cat.title + ' ' + tile.value + (tile.used ? ' مستخدم' : ' متاح')}
                >
                  {tile.used ? <Check /> : null}
                  <span>{tile.value}</span>
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function QuestionMirror({ question }: { question: LiveQuestionSnapshot }) {
  const sec = question.timerSeconds;
  return (
    <section className="panel stack phone-question enter" aria-label="السؤال الحالي">
      <div className="row flex-wrap stage-meta">
        <CategoryIcon
          category={{ icon: question.categoryIcon, accentColor: question.categoryColor }}
        />
        <b>{question.categoryTitle}</b>
        <span className="tag ms-auto">{question.points} نقطة</span>
        {sec !== null && (
          <span
            className={'tag ' + (sec <= 5 ? 'urgent' : sec <= 15 ? 'warning' : 'good')}
            role="timer"
          >
            {question.timerRunning ? <Timer /> : <Pause />}
            <bdi dir="ltr">
              {Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}
            </bdi>
          </span>
        )}
      </div>

      {question.mode !== 'charades' && (
        <h2 className="prompt phone-prompt">
          {question.letter && <span className="letter-badge">حرف «{question.letter}»</span>}
          {question.prompt}
        </h2>
      )}

      {question.visual && (
        <VisualTriviaStage
          media={{
            type: 'image',
            src: question.visual.imageUrl,
            fallbackSrc: question.visual.fallbackUrl ?? undefined,
            altAr: question.visual.altAr,
            effect: question.visual.effect,
            isTransparent: question.visual.isTransparent,
            focusPoint: question.visual.focusPoint ?? undefined,
          }}
          hintsRevealed={question.visual.revealStage}
          isRevealed={question.answerRevealed}
        />
      )}

      {question.videoClip && (
        <VideoClipStage clip={question.videoClip} isRevealed={question.answerRevealed} />
      )}

      {question.audioDialogue && (
        <AudioDialogueStage
          dialogue={{
            script: question.audioDialogue.script,
            audioUrl: question.audioDialogue.audioUrl ?? undefined,
            speakerHint: question.audioDialogue.speakerHint ?? undefined,
          }}
        />
      )}

      {question.hintsRevealed.length > 0 && (
        <div className="stack">
          {question.hintsRevealed.map((hint, idx) => (
            <p className="hint enter" key={idx}>
              <Lightbulb />
              {hint}
            </p>
          ))}
        </div>
      )}

      {question.choicesVisible && question.choices.length > 0 && (
        <div className="phone-options" aria-label="الخيارات">
          {question.choices.map((option, idx) => {
            const isCorrect =
              question.answerRevealed &&
              Boolean(question.revealedAnswer) &&
              isArabicAnswerMatch(option, question.revealedAnswer!);
            return (
              <div
                key={idx}
                className="phone-option row"
                data-correct={isCorrect}
              >
                <b>{'أبجد'[idx]}</b>
                <span className="grow">{option}</span>
                {isCorrect && <Check />}
              </div>
            );
          })}
        </div>
      )}

      {question.answerRevealed && question.revealedAnswer && (
        <div className="answer enter" aria-live="polite">
          <small>الإجابة الصحيحة</small>
          <h2 dir="auto">{question.revealedAnswer}</h2>
        </div>
      )}
    </section>
  );
}

function ResultsMirror({ results }: { results: ResultsSnapshot }) {
  return (
    <section className="stack phone-results enter" aria-label="نجم المباراة وألقاب الجولة">
      <div className="panel stack">
        <div className="row flex-wrap">
          <Award />
          <b>نجم المباراة الأساسي</b>
        </div>
        {results.championName && (
          <div className={'phone-result-row row ' + (results.championColor ?? '')}>
            <Crown />
            <span>الفريق البطل:</span>
            <b className="ms-auto">{results.championName}</b>
          </div>
        )}
        {results.topCorrectTeam && (
          <div className={'phone-result-row row ' + results.topCorrectTeam.teamColor}>
            <i className="dot" />
            <span>الأكثر صوابًا:</span>
            <b className="ms-auto">
              {results.topCorrectTeam.teamName} ({results.topCorrectTeam.correctCount} ·{' '}
              {results.topCorrectTeam.accuracyPct}%)
            </b>
          </div>
        )}
        {results.playerMvp && (
          <div className={'phone-result-row row ' + results.playerMvp.teamColor}>
            <Sparkles />
            <span>نجم المباراة:</span>
            <b className="ms-auto">
              <bdi>{results.playerMvp.playerName}</bdi> ({results.playerMvp.correctCount} صح)
            </b>
          </div>
        )}
        {results.fastestBuzzer && (
          <div className={'phone-result-row row ' + results.fastestBuzzer.teamColor}>
            <Timer />
            <span>أسرع يد بالجرس:</span>
            <b className="ms-auto">
              <bdi>{results.fastestBuzzer.playerName}</bdi> ·{' '}
              <bdi dir="ltr">{results.fastestBuzzer.formattedAr}</bdi>
            </b>
          </div>
        )}
      </div>

      {results.dynamicAwards.length > 0 && (
        <div className="panel stack">
          <div className="row flex-wrap">
            <Flame />
            <b>ألقاب الجيم الديناميكية</b>
          </div>
          {results.dynamicAwards.map((award) => (
            <div
              key={award.id}
              className={'phone-award-item stack ' + (award.teamColor ?? '')}
            >
              <div className="row flex-wrap">
                <b>{award.titleAr}</b>
                <span className="tag ms-auto" dir="auto">
                  {award.holderName}
                </span>
              </div>
              <small>{award.detailAr}</small>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

function PlayerRoom({ code }: { code: string }) {
  const connection = useRef<ReturnType<typeof joinPeer> | null>(null);
  const [status, setStatus] = useState<RoomStatus>('connecting');
  const [name, setName] = useState('');
  const [index, setIndex] = useState(0);
  const [view, setView] = useState<Snapshot>();
  const [me, setMe] = useState<Player | null>(null);
  const [secret, setSecret] = useState<CharadesPayload | null>(null);
  const [pressed, setPressed] = useState(-1);

  useEffect(() => {
    const client = joinPeer(
      code,
      (s) => {
        setStatus(s);
        if (s !== 'connected') {
          setSecret(null);
          setView(undefined);
          setMe(null);
          setPressed(-1);
        }
      },
      (msg) => {
        if (msg.type === 'state') {
          setView(msg.state);
          setMe(msg.me);
          if (!msg.me || msg.state.actor?.id !== msg.me.id) setSecret(null);
        } else if (msg.type === 'secret') setSecret(msg.word);
      },
    );
    connection.current = client;
    return () => {
      connection.current = null;
      client.close();
    };
  }, [code]);

  const selected = view?.teams[index] ? index : 0;

  return (
    <main className="page join stack">
      <header className="row flex-wrap">
        <h1 dir="ltr">{code}</h1>
        <span className="tag" role="status">
          {roomLabels[status]}
        </span>
        <Link to="/join" className="link ms-auto">
          {me ? 'مغادرة' : 'تغيير الرمز'}
        </Link>
      </header>

      {status === 'failed' && (
        <button className="btn" onClick={() => connection.current?.retry()}>
          إعادة المحاولة
        </button>
      )}

      {view &&
        (!me ? (
          <form
            className="panel stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim())
                connection.current?.send({
                  type: 'join',
                  name: name.trim(),
                  teamIndex: selected,
                  token: crypto.randomUUID(),
                });
            }}
          >
            <label>
              اسم اللاعب
              <input
                dir="auto"
                required
                maxLength={24}
                autoComplete="nickname"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <h2>اختر فريقك</h2>
            <div className="phone-teams">
              {view.teams.map((t, i) => (
                <button
                  key={i}
                  type="button"
                  className={'btn ' + t.color}
                  aria-pressed={selected === i}
                  onClick={() => setIndex(i)}
                >
                  <i className="dot" />
                  {t.name}
                </button>
              ))}
            </div>
            <button className="btn primary" disabled={!name.trim()}>
              انضم إلى الغرفة
            </button>
          </form>
        ) : (
          <>
            <div className={'row ' + view.teams[me.teamIndex].color}>
              <i className="dot" />
              <bdi>{me.name}</bdi> · {view.teams[me.teamIndex].name}
            </div>

            <div className="phone-teams">
              {view.teams.map((t, i) => (
                <div
                  key={i}
                  className={'score ' + t.color}
                  data-active={
                    view.phase !== 'lobby' && view.phase !== 'finished' && view.activeTurn === i
                  }
                >
                  <b className="truncate">{t.name}</b>
                  <strong>{t.score}</strong>
                </div>
              ))}
            </div>

            <h2 className="text-center">
              {view.phase === 'lobby'
                ? 'بانتظار بدء الجولة'
                : view.phase === 'finished'
                  ? 'انتهت الجولة'
                  : view.phase === 'tiebreaker'
                    ? 'كسر التعادل'
                    : 'دور فريق ' + view.teams[view.activeTurn].name}
              {!view.question && view.seconds !== null && (
                <span className="tag ms-2" role="timer">
                  {view.seconds} ث
                </span>
              )}
            </h2>

            {/* Lobby Read-Only Category Preview & 52-Pack Catalog */}
            {view.phase === 'lobby' && view.lobby && <LobbyMirror lobby={view.lobby} />}

            {/* Live Board Mirror (Read-Only) */}
            {(view.phase === 'board' || view.phase === 'pre_reveal') && view.board && (
              <BoardMirror board={view.board} preparing={view.phase === 'pre_reveal'} />
            )}

            {/* Post-Match MVP & Dynamic Awards Mirror */}
            {(view.phase === 'finished' || view.phase === 'tiebreaker') && view.results && (
              <ResultsMirror results={view.results} />
            )}

            {/* Charades Private Actor-Only Delivery */}
            {view.actor &&
              (view.actor.id === me.id ? (
                secret && <SecretCard payload={secret} />
              ) : (
                <h2 className="panel text-center">
                  انتظر... <bdi>{view.actor.name}</bdi> يمثّل الكلمة الآن!
                </h2>
              ))}
            {view.questionStatus === 'charades' && !view.actor && !view.question && (
              <p className="panel text-center">بانتظار اختيار الهوست للاعب الممثّل…</p>
            )}

            {/* Live Buzzer Status & 5s Answer Countdown */}
            <BuzzResult state={view} />

            {/* Live Question Mirror (Synced Real-Time, Zero Unrevealed Answers) */}
            {view.question && <QuestionMirror question={view.question} />}

            {/* Giant Tactile Buzzer Button right below the live question */}
            {view.buzzerState.open && (
              <button
                className="btn primary phone-buzzer"
                disabled={pressed === view.buzzerState.round}
                onClick={() => {
                  setPressed(view.buzzerState.round);
                  connection.current?.send({ type: 'buzz', round: view.buzzerState.round });
                }}
              >
                <Bell />
                اضغط الجرس!
              </button>
            )}
          </>
        ))}
    </main>
  );
}

export function JoinRoomScreen() {
  const { roomCode } = useParams();
  const [input, setInput] = useState('');
  const navigate = useNavigate();
  const code = normalizeRoomCode(roomCode ?? '');
  if (code) return <PlayerRoom key={code} code={code} />;
  return (
    <main className="page join stack">
      <form
        className="panel stack"
        onSubmit={(e) => {
          e.preventDefault();
          if (normalizeRoomCode(input)) navigate('/join/' + normalizeRoomCode(input));
        }}
      >
        <h1 className="row">
          <Radio />
          انضم إلى غرفة
        </h1>
        {roomCode && <p role="alert">رمز الغرفة غير صالح.</p>}
        <label>
          رمز الغرفة
          <input
            placeholder="FARRA-4829"
            dir="ltr"
            inputMode="numeric"
            maxLength={10}
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </label>
        <p>أدخل الأرقام الأربعة الظاهرة على شاشة الهوست.</p>
        <button className="btn primary" disabled={!normalizeRoomCode(input)}>
          متابعة
        </button>
      </form>
    </main>
  );
}
