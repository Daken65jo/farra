import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bell, Radio } from 'lucide-react';
import { joinPeer, roomLabels, type RoomStatus } from '../services/roomTransport';
import { normalizeRoomCode, type Snapshot, type Player } from '../services/hostRoom';
import { BuzzResult } from '../components/RoomControls';
import type { CharadesPayload } from '../utils/charades';
import { SecretCard } from './RevealScreen';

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
              {view.seconds !== null && (
                <span className="tag ms-2" role="timer">
                  {view.seconds} ث
                </span>
              )}
            </h2>
            {view.actor &&
              (view.actor.id === me.id ? (
                secret && <SecretCard payload={secret} />
              ) : (
                <h2 className="panel text-center">
                  انتظر... <bdi>{view.actor.name}</bdi> يمثّل الكلمة الآن!
                </h2>
              ))}
            <BuzzResult state={view} />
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
            {view.phase === 'question' &&
              !view.actor &&
              !view.buzzerState.open &&
              !view.buzzerState.winner && (
                <p className="text-center">تابع السؤال على شاشة الهوست.</p>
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
