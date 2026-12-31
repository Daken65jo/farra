import { useEffect, useRef } from 'react';
import { Link, Navigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { Crown, Home, RotateCcw, Swords, Trophy, Undo2 } from 'lucide-react';
import { sfx } from '../audio/sfx';
import { useMatch } from '../context/MatchContext';
import { generateLiveCapitalQuestions } from '../services/liveTrivia';

export function ResultsScreen() {
  const { state, dispatch } = useMatch();
  const celebrated = useRef('');
  useEffect(() => {
    if (state?.phase !== 'finished' || !state.winnerTeamId || celebrated.current === state.matchId)
      return;
    celebrated.current = state.matchId;
    sfx.playApplause();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      void confetti({
        particleCount: 140,
        spread: 100,
        origin: { y: 0.55 },
        disableForReducedMotion: true,
        colors: ['#FFC348', '#53DDC3', '#639BFF', '#FC758D'],
      });
    }
  }, [state]);
  if (!state) return <Navigate to="/" replace />;
  const tie = state.phase === 'tiebreaker';
  if (!tie && state.phase !== 'finished') return <Navigate to="/game" replace />;
  const ranked = [...state.teams].sort((a, b) => b.score - a.score);
  const streak = Math.max(
    ...state.undoStack.flatMap((s) => s.teams.map((t) => t.streak)),
    ...ranked.map((t) => t.streak),
  );
  const steals = ranked.reduce((n, t) => n + t.stats.stealCount, 0);
  const total =
    state.playedUidsInMatch.length +
    Number(state.lastOutcome?.tileId.startsWith('tiebreaker:') ?? false);
  return (
    <main className="page results stack enter">
      <Trophy className="trophy" />
      <h1>
        {tie
          ? 'تعادل في الصدارة'
          : state.winnerTeamId
            ? 'مبروك لفريق «' + ranked[0].name + '»!'
            : 'انتهت الجولة بالتعادل'}
      </h1>
      <div className="podium">
        {ranked.map((t) => {
          const rank = ranked.findIndex((other) => other.score === t.score) + 1;
          return (
            <article className={'panel ' + t.color} key={t.id} data-rank={rank}>
              {rank === 1 ? <Crown /> : <bdi>#{rank}</bdi>}
              <h2>{t.name}</h2>
              <strong>{t.score}</strong>
              <p>إجابات صحيحة · {t.stats.correctCount}</p>
              <p>سرقات · {t.stats.stealCount}</p>
            </article>
          );
        })}
      </div>
      <div className="row stats">
        <span>
          <strong>{total}</strong>الأسئلة
        </span>
        <span>
          <strong>{steals}</strong>السرقات
        </span>
        <span>
          <strong>{streak}</strong>أفضل سلسلة
        </span>
      </div>
      {tie && (
        <button
          className="btn primary"
          onClick={() =>
            dispatch({
              type: 'START_TIEBREAKER_QUESTION',
              question: generateLiveCapitalQuestions(1)[0],
            })
          }
        >
          <Swords />
          سؤال كسر التعادل · 100 نقطة
        </button>
      )}
      <div className="row flex-wrap justify-center">
        <Link className={'btn ' + (!tie ? 'primary' : '')} to="/setup">
          <RotateCcw />
          جولة جديدة
        </Link>
        <Link className="btn" to="/">
          <Home />
          العودة للرئيسية
        </Link>
        {state.undoStack.length > 0 && (
          <button className="btn" onClick={() => dispatch({ type: 'UNDO_LAST_TURN' })}>
            <Undo2 />
            التراجع عن آخر سؤال
          </button>
        )}
      </div>
    </main>
  );
}
