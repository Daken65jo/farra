import { useState } from 'react';
import { Bell, Check, Copy, Radio, RotateCcw, Timer, UserMinus, Users } from 'lucide-react';
import { useRoom } from '../context/RoomContext';
import { useMatch } from '../context/MatchContext';
import { roomLabels } from '../services/roomTransport';
import type { CharadesQuestion } from '../engine';
import type { Snapshot } from '../services/hostRoom';
import { Modal } from './UI';
import { QrCode, CharadesCode } from './CharadesCode';

function Lobby() {
  const room = useRoom()!;
  const [copy, setCopy] = useState('');
  const { hub, active, status, code } = room;
  const { teams, buzzerState } = hub.state;
  const link = location.origin + location.pathname + '#/join/' + code;
  if (!active)
    return (
      <div className="stack">
        <p>
          يتابع اللاعبون النقاط من هواتفهم، ويتسابقون على الجرس ويتلقّون كلمات التمثيل سرًّا. أبقِ صفحة
          الهوست مفتوحة أثناء اللعب.
        </p>
        <button className="btn primary" onClick={room.start}>
          <Radio />
          إنشاء غرفة هوست
        </button>
      </div>
    );
  return (
    <div className="room-lobby stack">
      <div className="row flex-wrap">
        <span className="tag" role="status">
          {roomLabels[status]}
        </span>
        {status === 'failed' && (
          <button className="btn" onClick={room.start}>
            إعادة المحاولة
          </button>
        )}
        <button className="link danger ms-auto" onClick={room.stop}>
          إغلاق الغرفة
        </button>
      </div>
      {code && (
        <>
          <div className="room-invite">
            <QrCode url={link} label="امسح الرمز للانضمام إلى الغرفة" />
            <div className="stack">
              <strong dir="ltr">{code}</strong>
              <button
                className="btn"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(link);
                    setCopy('نُسخ رابط الانضمام');
                  } catch {
                    setCopy(link);
                  }
                }}
              >
                <Copy />
                نسخ رابط الانضمام
              </button>
              {copy && (
                <small role="status" dir="auto">
                  {copy}
                </small>
              )}
            </div>
          </div>
          <button
            className="btn"
            aria-pressed={buzzerState.enabled}
            onClick={() => hub.setBuzzer(!buzzerState.enabled)}
          >
            <Bell /> وضع سين جرس (الجرس المباشر) · {buzzerState.enabled ? 'مفعّل' : 'متوقف'}
          </button>
          <p>يفتح الجرس مع كشف السؤال. يفوز أول ضغط يصل إلى جهاز الهوست.</p>
          <div className="room-roster">
            {teams.map((t, i) => {
              const list = hub.players.filter((p) => p.teamIndex === i);
              return (
                <section key={i} className={t.color}>
                  <h3>
                    <i className="dot" />
                    {t.name} · {list.filter((p) => p.connected).length}
                  </h3>
                  {list.length === 0 && <small>بانتظار اللاعبين</small>}
                  {list.map((p) => (
                    <div className="row" key={p.id}>
                      <span className="grow">
                        <bdi>{p.name}</bdi>
                        <small>{p.connected ? 'متصل' : 'غير متصل'}</small>
                      </span>
                      <select
                        aria-label={'نقل ' + p.name}
                        value={i}
                        onChange={(e) => hub.move(p.id, Number(e.target.value))}
                      >
                        {teams.map((other, j) => (
                          <option key={j} value={j}>
                            {other.name}
                          </option>
                        ))}
                      </select>
                      <button
                        className="icon danger"
                        aria-label={'إزالة ' + p.name}
                        onClick={() => hub.remove(p.id)}
                      >
                        <UserMinus />
                      </button>
                    </div>
                  ))}
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

export function RoomControls({ compact = false }: { compact?: boolean }) {
  const room = useRoom();
  const [show, setShow] = useState(false);
  if (!room) return null;
  const title = 'وضع الهوست واللاعبين';
  return compact ? (
    <>
      <button
        title={title}
        aria-label={title}
        className="icon"
        aria-pressed={room.active}
        onClick={() => setShow(true)}
      >
        <Users />
      </button>
      {show && (
        <Modal title={title} close={() => setShow(false)}>
          <Lobby />
        </Modal>
      )}
    </>
  ) : (
    <details className="panel">
      <summary className="row">
        <Radio />
        {title}
        {room.code && <bdi className="tag ms-auto">{room.code}</bdi>}
      </summary>
      <div className="mt-5">
        <Lobby />
      </div>
    </details>
  );
}

function formatBuzzerSecondsAr(sec: number | null) {
  if (sec === null) return '';
  if (sec <= 0) return 'انتهى وقت الإجابة!';
  if (sec === 1) return 'ثانية واحدة للإجابة';
  if (sec === 2) return 'ثانيتان للإجابة';
  return `${sec} ثوانٍ للإجابة`;
}

export function BuzzResult({
  state,
  points,
  onCorrect,
  reopen,
}: {
  state: Snapshot;
  points?: number;
  onCorrect?: () => void;
  reopen?: () => void;
}) {
  const { winner, enabled, open, countdownSec } = state.buzzerState;
  if (!enabled || (!winner && !open)) return null;
  const winnerTeam = winner ? state.teams[winner.teamIndex] : null;
  const urgent = countdownSec !== null && countdownSec <= 2;

  return (
    <div
      className={'buzz-result stack ' + (winnerTeam ? winnerTeam.color : '')}
      data-winner={Boolean(winner)}
      role="status"
      aria-live="assertive"
    >
      <div className="row flex-wrap justify-center">
        <Bell />
        {winner ? (
          <>
            <strong>
              <bdi>{winner.name}</bdi> · {winnerTeam?.name}
            </strong>
            {countdownSec !== null && (
              <span className={'tag buzz-countdown ' + (urgent ? 'urgent' : 'warning')} role="timer">
                <Timer />
                {formatBuzzerSecondsAr(countdownSec)}
              </span>
            )}
          </>
        ) : (
          <b>سين جرس · الجرس مفتوح</b>
        )}
      </div>
      {winner && (onCorrect || reopen) && (
        <div className="row flex-wrap justify-center buzz-actions">
          {onCorrect && (
            <button className="btn primary" onClick={onCorrect}>
              <Check />
              إجابة صحيحة {points !== undefined && <bdi dir="ltr">+{points}</bdi>}
            </button>
          )}
          {reopen && (
            <button className="btn" onClick={reopen}>
              <RotateCcw />
              خطأ / انتهى الوقت — إعادة فتح الجرس
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export function ActingStage({
  question,
  category,
  rapid,
}: {
  question: CharadesQuestion;
  category: string;
  rapid: boolean;
}) {
  const { dispatch } = useMatch();
  const room = useRoom();
  const [qr, setQr] = useState(false);
  const hub = room?.active ? room.hub : null;
  const connected = hub?.players.filter((p) => p.connected) ?? [];
  const actor = hub?.state.actor;
  function start() {
    dispatch({ type: 'START_CHARADES_TIMER' });
  }
  if (rapid && hub && connected.length)
    return <h1 className="prompt">ختم السرعة · من يعرف الكلمة؟</h1>;
  if (hub && connected.length && !qr) {
    const choices = connected.filter((p) => p.teamIndex === hub.state.activeTurn);
    return (
      <div className="stack text-center">
        <h1 className="prompt">
          {actor ? (
            <>
              <bdi>{actor.name}</bdi> يمثّل الكلمة الآن!
            </>
          ) : (
            'اختر اللاعب الممثّل'
          )}
        </h1>
        {actor ? (
          <button className="link self-center" onClick={() => hub.clearActor()}>
            تغيير الممثّل
          </button>
        ) : (
          <div className="row flex-wrap justify-center">
            {!choices.length && <p>لا يوجد لاعب متصل في الفريق صاحب الدور.</p>}
            {choices.map((p) => (
              <button
                className="btn primary"
                key={p.id}
                onClick={() => {
                  if (
                    hub.selectActor(p.id, {
                      w: question.answerAr,
                      c: question.categoryLabel ?? category,
                      h: question.hint ?? question.hintsAr[0],
                    })
                  )
                    start();
                }}
              >
                {p.name}
              </button>
            ))}
          </div>
        )}
        <button
          className="link self-center"
          onClick={() => {
            hub.clearActor();
            setQr(true);
            start();
          }}
        >
          عرض رمز QR بدلاً من ذلك
        </button>
      </div>
    );
  }
  return (
    <>
      <div className="charades-stage">
        <CharadesCode question={question} category={category} />
        <h1 className="prompt">
          يمثّل اللاعب الكلمة بالإشارة بدون كلام — امسح رمز QR بجوالك لكشف الكلمة سراً
        </h1>
      </div>
      {hub && connected.length > 0 && (
        <button className="link self-center" onClick={() => setQr(false)}>
          اختر اللاعب الممثّل
        </button>
      )}
    </>
  );
}
