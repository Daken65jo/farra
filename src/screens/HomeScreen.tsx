import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronLeft,
  Gamepad2,
  Globe2,
  Infinity as Endless,
  Lightbulb,
  Play,
  Trash2,
  Trophy,
  Users,
  LayoutGrid,
  Layers,
} from 'lucide-react';
import { Emblem, Modal } from '../components/UI';
import { useMatch } from '../context/MatchContext';

function Majlis() {
  return (
    <div className="majlis" aria-hidden="true">
      <svg className="arch" viewBox="0 0 900 780" fill="none">
        <defs>
          <linearGradient id="gold" x2="0" y2="1">
            <stop stopColor="#ffcd63" />
            <stop offset="1" stopColor="#b58844" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="sky" x2="0" y2="1">
            <stop stopColor="#3864a2" stopOpacity=".2" />
            <stop offset="1" stopColor="#3864a2" stopOpacity="0" />
          </linearGradient>
          <path
            id="dome"
            d="M105 760V412Q105 380 80 356C80 129 376 133 450 33C524 133 820 129 820 356Q795 380 795 412V760"
          />
        </defs>
        <use
          href="#dome"
          stroke="url(#gold)"
          strokeOpacity=".48"
          strokeWidth="2"
          fill="url(#sky)"
        />
        <use
          href="#dome"
          transform="translate(18 14) scale(.96)"
          stroke="url(#gold)"
          strokeOpacity=".35"
        />
        <path d="m450 0 6 11-6 11-6-11z" fill="#efb847" />
        {[
          [205, 261],
          [656, 220],
          [287, 191],
          [735, 337],
          [174, 390],
          [602, 326],
          [333, 296],
          [547, 173],
        ].map(([x, y], i) => (
          <path
            key={i}
            transform={'translate(' + x + ' ' + y + ') scale(' + (i % 2 ? 0.65 : 1) + ')'}
            d="M0 -12 Q1 -1 10 0Q1 1 0 12Q-1 1 -10 0 Q-1 -1 0 -12"
            fill="#f8c556"
          />
        ))}
      </svg>
      {[Globe2, Trophy, Gamepad2, Lightbulb].map((Icon, i) => (
        <div key={i} className={'float-card art-' + i}>
          <Icon strokeWidth={1.65} />
        </div>
      ))}
    </div>
  );
}

function Picture() {
  return (
    <svg aria-hidden="true" className="picture" viewBox="0 0 90 80">
      <rect
        x="19"
        y="12"
        width="57"
        height="59"
        rx="11"
        fill="#734CD1"
        stroke="#b29bff"
        strokeWidth="2"
        transform="rotate(14 48 41)"
      />
      <g transform="rotate(-9 39 42)">
        <rect
          x="9"
          y="13"
          width="60"
          height="57"
          rx="10"
          fill="#134d7f"
          stroke="#77e4ff"
          strokeWidth="2"
        />
        <circle cx="26" cy="30" r="7" fill="#ffe17e" />
        <path d="M15 57 30 41 38 50 51 33 63 49V60Q63 64 59 64H19Q15 64 15 60Z" fill="#42d3d1" />
        <path d="M15 59 29 48 47 64H19Q15 64 15 59" fill="#87f3dc" />
      </g>
      <path d="M77 0Q78 11 88 12Q78 13 77 24Q76 13 66 12Q76 11 77 0" fill="#ffda76" />
    </svg>
  );
}

export function HomeScreen() {
  const { state, abandonMatch } = useMatch();
  const [confirm, setConfirm] = useState(false);
  const results = state?.phase === 'finished' || state?.phase === 'tiebreaker';
  return (
    <main className="home">
      <Majlis />
      <div className="hero enter">
        <Emblem />
        <h1>فرّة</h1>
        <p>لعبة المسابقات الجماعية لجلسات الأهل والأصدقاء</p>
        <div className="facts row">
          <span>
            <Users />
            ٢–٤ فرق
          </span>
          <span>
            <LayoutGrid />
            ٦–١٢ فئة
          </span>
          <span>
            <Layers />
            ٣٦–٧٢ سؤالًا
          </span>
        </div>
        <Link to="/setup" className="btn primary start">
          <Play className="fill-current rtl:rotate-180" />
          ابدأ جولة جديدة
          <ArrowLeft className="ms-auto" />
        </Link>
        <Link to="/join" className="link">
          انضم إلى غرفة
        </Link>
        {state && (
          <div className="panel resume row">
            <Link to={results ? '/results' : '/game'} className="grow text-start">
              <h3>{results ? 'عرض نتيجة الجولة' : 'استئناف الجولة الحالية'}</h3>
              <div className="row flex-wrap">
                {state.teams.map((t) => (
                  <span className={t.color} key={t.id}>
                    <i className="dot" />
                    {t.name} <b>{t.score}</b>
                  </span>
                ))}
              </div>
              {!results && (
                <small>
                  الأسئلة المتبقية {state.board.length * 6 - state.playedUidsInMatch.length} من{' '}
                  {state.board.length * 6}
                </small>
              )}
            </Link>
            <button
              className="icon danger"
              aria-label="حذف الجولة"
              onClick={() => setConfirm(true)}
            >
              <Trash2 />
            </button>
          </div>
        )}
        <Link to="/live" className="live-link row text-start">
          <Picture />
          <div>
            <h2>التحدي البصري الحر</h2>
            <span className="row">
              <Endless />
              لا نهائي <b>·</b> خمّن الصورة قبل انكشافها
            </span>
          </div>
          <ChevronLeft className="ms-auto" />
        </Link>
      </div>
      {confirm && (
        <Modal title="حذف الجولة؟" close={() => setConfirm(false)}>
          <p>ستُحذف الجولة المحفوظة مع بقاء سجل الأسئلة.</p>
          <button
            className="btn danger"
            onClick={() => {
              void abandonMatch();
              setConfirm(false);
            }}
          >
            حذف الجولة
          </button>
        </Modal>
      )}
    </main>
  );
}
