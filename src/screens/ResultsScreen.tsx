import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import {
  Award,
  BellOff,
  CheckCircle2,
  Crosshair,
  Crown,
  Download,
  Flame,
  Home,
  RotateCcw,
  Sparkles,
  Star,
  Swords,
  Target,
  Timer,
  TrendingUp,
  Trophy,
  Undo2,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { sfx } from '../audio/sfx';
import { useMatch } from '../context/MatchContext';
import { computeMatchStats, type DynamicAwardId } from '../engine';
import { generateLiveCapitalQuestions } from '../services/liveTrivia';
import { downloadResultCardPng } from '../utils/resultCardPng';

const AWARD_ICONS: Record<DynamicAwardId, LucideIcon> = {
  steal_king: Zap,
  sniper_600: Crosshair,
  hot_streak: Flame,
  buzzer_victim: BellOff,
  comeback: TrendingUp,
  category_master: Star,
  sharpshooter: Target,
};

export function ResultsScreen() {
  const { state, dispatch } = useMatch();
  const celebrated = useRef('');
  const [exportStatus, setExportStatus] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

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

  const report = useMemo(() => (state ? computeMatchStats(state) : null), [state]);

  if (!state || !report) return <Navigate to="/" replace />;
  const tie = state.phase === 'tiebreaker';
  if (!tie && state.phase !== 'finished') return <Navigate to="/game" replace />;

  const ranked = [...state.teams].sort((a, b) => b.score - a.score);
  const streak = Math.max(
    report.longestStreak,
    ...state.undoStack.flatMap((s) => s.teams.map((t) => t.streak)),
    ...ranked.map((t) => t.streak),
  );
  const steals = ranked.reduce((n, t) => n + t.stats.stealCount, 0);
  const total =
    state.playedUidsInMatch.length +
    Number(state.lastOutcome?.tileId.startsWith('tiebreaker:') ?? false);

  async function handleDownloadPng() {
    if (!report) return;
    setExportStatus('busy');
    try {
      const ok = await downloadResultCardPng(report);
      setExportStatus(ok ? 'done' : 'error');
      window.setTimeout(() => setExportStatus('idle'), 2600);
    } catch {
      setExportStatus('error');
      window.setTimeout(() => setExportStatus('idle'), 2600);
    }
  }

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

      {/* Section A: Fixed Core MVP (always shown, adapts to Local vs Host/Buzzer mode) */}
      <section className="panel awards-section stack" data-section="core-mvp" aria-labelledby="core-mvp-heading">
        <header className="row flex-wrap awards-head">
          <span className="awards-icon">
            <Award />
          </span>
          <h2 id="core-mvp-heading">نجم المباراة الأساسي</h2>
          <span className="tag ms-auto">
            {report.isHostPlayerMode ? 'وضع الهوست والجرس' : 'ملخص الجولة'}
          </span>
        </header>

        <div className="core-mvp-grid">
          <article
            className={'mvp-card stack ' + (report.core.champion?.teamColor ?? '')}
            data-highlight="champion"
          >
            <span className="mvp-label row">
              <Crown />
              الفريق البطل
            </span>
            {report.core.champion ? (
              <>
                <h3 className="row">
                  <i className="dot" />
                  {report.core.champion.teamName}
                </h3>
                <p>
                  <strong>{report.core.champion.score}</strong> نقطة ·{' '}
                  {report.core.champion.correctCount} إجابات صحيحة
                </p>
              </>
            ) : (
              <>
                <h3>تعادل في الصدارة</h3>
                <p>النتيجة متساوية عند {ranked[0]?.score ?? 0} نقطة</p>
              </>
            )}
          </article>

          <article
            className={'mvp-card stack ' + (report.core.topCorrectTeam?.teamColor ?? '')}
            data-highlight="top-correct"
          >
            <span className="mvp-label row">
              <CheckCircle2 />
              الأكثر إجابات صحيحة
            </span>
            {report.core.topCorrectTeam ? (
              <>
                <h3 className="row">
                  <i className="dot" />
                  {report.core.topCorrectTeam.teamName}
                </h3>
                <p>
                  <strong>{report.core.topCorrectTeam.correctCount}</strong> إجابات · دقّة{' '}
                  <bdi dir="ltr">{report.core.topCorrectTeam.accuracyPct}%</bdi>
                </p>
              </>
            ) : (
              <>
                <h3>لا توجد إجابات مسجّلة</h3>
                <p>ابدأ جولة كاملة لعرض إحصائيات الدقّة</p>
              </>
            )}
          </article>

          {report.isHostPlayerMode && report.core.playerMvp && (
            <article
              className={'mvp-card stack ' + report.core.playerMvp.teamColor}
              data-highlight="player-mvp"
            >
              <span className="mvp-label row">
                <Sparkles />
                نجم المباراة (Match MVP)
              </span>
              <h3 className="row">
                <i className="dot" />
                <bdi>{report.core.playerMvp.playerName}</bdi>
              </h3>
              <p>
                فريق {report.core.playerMvp.teamName} ·{' '}
                <strong>{report.core.playerMvp.correctCount}</strong> إجابات ·{' '}
                {report.core.playerMvp.points} نقطة
              </p>
            </article>
          )}

          {report.isHostPlayerMode && report.core.fastestBuzzer && (
            <article
              className={'mvp-card stack ' + report.core.fastestBuzzer.teamColor}
              data-highlight="fastest-buzzer"
            >
              <span className="mvp-label row">
                <Timer />
                أسرع يد بالجرس
              </span>
              <h3 className="row">
                <i className="dot" />
                <bdi>{report.core.fastestBuzzer.playerName}</bdi>
              </h3>
              <p>
                <strong dir="ltr">{report.core.fastestBuzzer.formattedAr}</strong> · فريق{' '}
                {report.core.fastestBuzzer.teamName}
              </p>
            </article>
          )}
        </div>

        {report.core.teams.some((t) => t.strongestCategory) && (
          <div className="strongest-wrap stack">
            <h3 className="strongest-title">أقوى فئة لكل فريق</h3>
            <div className="strongest-list">
              {report.core.teams.map((t) => (
                <div key={t.teamId} className={'strongest-item row ' + t.teamColor}>
                  <i className="dot" />
                  <b className="truncate">{t.teamName}</b>
                  <span className="ms-auto">
                    {t.strongestCategory
                      ? `${t.strongestCategory.packTitle} (${t.strongestCategory.points} ن)`
                      : '—'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Section B: Smart Gameplay-Driven Dynamic Awards (NEVER random, NEVER empty filler) */}
      <section
        className="panel awards-section stack"
        data-section="dynamic-awards"
        aria-labelledby="dynamic-awards-heading"
      >
        <header className="row flex-wrap awards-head">
          <span className="awards-icon">
            <Flame />
          </span>
          <h2 id="dynamic-awards-heading">ألقاب الجيم الديناميكية</h2>
          {report.dynamicAwards.length > 0 && (
            <span className="tag ms-auto">{report.dynamicAwards.length} ألقاب مستحقّة</span>
          )}
        </header>

        {report.dynamicAwards.length > 0 ? (
          <div className="dynamic-awards-grid">
            {report.dynamicAwards.map((award) => {
              const Icon = AWARD_ICONS[award.id];
              return (
                <article
                  key={award.id}
                  className={'award-card stack ' + (award.teamColor ?? '')}
                  data-award-id={award.id}
                >
                  <div className="row award-card-head">
                    <span className="award-card-icon">
                      <Icon />
                    </span>
                    <h3>{award.titleAr}</h3>
                  </div>
                  <div className="row flex-wrap award-holder">
                    {award.teamColor && <i className="dot" />}
                    <strong dir="auto">{award.holderName}</strong>
                    {award.holderType === 'player' && award.teamName && (
                      <small>فريق {award.teamName}</small>
                    )}
                  </div>
                  <p>{award.detailAr}</p>
                </article>
              );
            })}
          </div>
        ) : (
          <p className="awards-empty-note" role="status">
            لم تتفعّل ألقاب إضافية في هذه الجولة القصيرة — العبوا جولة كاملة لإشعال ألقاب فرّة!
          </p>
        )}
      </section>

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

      <div className="row flex-wrap justify-center results-actions">
        <button
          type="button"
          className="btn"
          data-action="download-result-png"
          disabled={exportStatus === 'busy'}
          onClick={() => void handleDownloadPng()}
        >
          <Download />
          {exportStatus === 'busy'
            ? 'جارٍ تجهيز البطاقة…'
            : exportStatus === 'done'
              ? 'تم تحميل بطاقة النتيجة!'
              : 'تحميل بطاقة النتيجة (PNG)'}
        </button>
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
