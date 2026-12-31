import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Clock,
  Eye,
  Flag,
  Flame,
  Landmark,
  Lightbulb,
  PawPrint,
  RefreshCw,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { sfx } from '../audio/sfx';
import { Ladder } from '../components/UI';
import { EFFECT_LABELS_AR, VisualTriviaStage } from '../components/VisualTriviaStage';
import { COUNTRIES_DATASET } from '../data/countries';
import type { Question, VisualEffect } from '../schema/pack';
import {
  ANIME_SERIES_FILTERS,
  POKEMON_SILHOUETTE_ROSTER,
  fetchLiveAnimeSeriesVisualQuestions,
  generateLiveCapitalQuestions,
  generateLiveFlagQuestions,
  generateLivePokemonSilhouetteQuestions,
  type AnimeSeriesFilterId,
} from '../services/liveTrivia';
import { loadCategoryPack } from '../services/packLoader';
import { prefetchCategoryMedia } from '../utils/visualEffects';

const modes = [
  { id: 'flag', title: 'أعلام الدول', Icon: Flag },
  { id: 'capital', title: 'عواصم العالم', Icon: Landmark },
  { id: 'shadow', title: 'ظلال الحيوانات', Icon: PawPrint },
  { id: 'anime', title: 'شخصيات الأنمي', Icon: Flame },
  { id: 'pokemon', title: 'ظلال البوكيمون', Icon: Sparkles },
] as const;

type Mode = (typeof modes)[number]['id'];

async function loadLiveDeck(mode: Mode, animeSeries: AnimeSeriesFilterId): Promise<Question[]> {
  if (mode === 'shadow') {
    const pack = await loadCategoryPack('animals-visual');
    const animals = pack.questions.filter((q) => q.media?.isTransparent);
    for (let i = animals.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [animals[i], animals[j]] = [animals[j], animals[i]];
    }
    return animals;
  }

  if (mode === 'anime') {
    return fetchLiveAnimeSeriesVisualQuestions(animeSeries, 12);
  }

  if (mode === 'pokemon') {
    return generateLivePokemonSilhouetteQuestions(POKEMON_SILHOUETTE_ROSTER.length);
  }

  const flags = generateLiveFlagQuestions(COUNTRIES_DATASET.length);
  if (mode === 'flag') return flags;

  const capitals = generateLiveCapitalQuestions(COUNTRIES_DATASET.length);
  const byCapital = new Map(capitals.map((q) => [q.answerAr, q]));
  return flags.map((flag) => {
    const country = COUNTRIES_DATASET.find((c) => c.nameAr === flag.answerAr)!;
    const capital = byCapital.get(country.capitalAr)!;
    return {
      ...capital,
      mode: 'visual',
      media: flag.media,
      source: flag.source,
      promptAr: 'ما عاصمة الدولة التي يرمز إليها هذا العَلَم؟',
      hintsAr: [flag.hintsAr[0], 'هذا عَلَم ' + country.nameAr + '.'],
    };
  });
}

function getDefaultEffectForMode(mode: Mode): VisualEffect {
  return mode === 'shadow' || mode === 'pokemon' ? 'silhouette' : 'blur';
}

export function LiveVisualScreen() {
  const [mode, setMode] = useState<Mode>('flag');
  const [animeSeries, setAnimeSeries] = useState<AnimeSeriesFilterId>('all');
  const [effect, setEffect] = useState<VisualEffect>('blur');
  const [queue, setQueue] = useState<Question[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [retrySeed, setRetrySeed] = useState(0);
  const [hints, setHints] = useState(0);
  const [shown, setShown] = useState(false);
  const [two, setTwo] = useState(false);
  const [scores, setScores] = useState([0, 0]);
  const [awarded, setAwarded] = useState<number | null>(null);
  const [number, setNumber] = useState(1);
  const [loading, setLoading] = useState(true);
  const [elapsedSec, setElapsedSec] = useState(0);

  const question = queue[0];
  const points = 3 - hints;

  // Enforce non-silhouette effect for non-transparent artwork (e.g., AniList portraits & flags)
  const effectiveEffect: VisualEffect =
    effect === 'silhouette' && !question?.media?.isTransparent ? 'blur' : effect;

  // Fetch / replenish live deck
  useEffect(() => {
    if (queue.length > 2 || errorMessage) return;
    let active = true;
    loadLiveDeck(mode, animeSeries)
      .then((batch) => {
        if (!active || batch.length === 0) return;
        const copy = [...batch];
        if (copy[0].media?.src === queue[0]?.media?.src) copy.reverse();
        setQueue((prev) => prev.concat(copy));
      })
      .catch(() => {
        if (!active) return;
        setErrorMessage(
          mode === 'anime'
            ? 'تعذّر الاتصال بخادم AniList (قد تكون غير متصل أو تجاوزت حد الطلبات المؤقت). أعد المحاولة بعد لحظة.'
            : 'تعذّر تحميل صور هذا التحدي. تحقق من الاتصال بالإنترنت ثم أعد المحاولة.',
        );
      });
    return () => {
      active = false;
    };
  }, [mode, animeSeries, queue, errorMessage, retrySeed]);

  // Prefetch next 2 images in background for instant transitions
  useEffect(() => {
    const upcoming = queue.slice(1, 3);
    if (upcoming.length > 0) {
      prefetchCategoryMedia(upcoming);
    }
  }, [queue]);

  // Live round timer — strictly paused until img.decode() resolves (loading === false)
  useEffect(() => {
    if (!question || loading || shown || errorMessage) return;
    const interval = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(interval);
  }, [question?.uid, loading, shown, errorMessage]);

  function resetQuestion() {
    setLoading(true);
    setHints(0);
    setShown(false);
    setAwarded(null);
    setElapsedSec(0);
  }

  function changeMode(id: Mode) {
    if (id === mode) return;
    setQueue([]);
    setErrorMessage(null);
    setMode(id);
    resetQuestion();
    setEffect(getDefaultEffectForMode(id));
  }

  function changeAnimeSeries(seriesId: AnimeSeriesFilterId) {
    if (seriesId === animeSeries) return;
    setQueue([]);
    setErrorMessage(null);
    setAnimeSeries(seriesId);
    resetQuestion();
    setEffect((prev) => (prev === 'silhouette' ? 'blur' : prev));
  }

  function retryFetch() {
    setErrorMessage(null);
    setRetrySeed((s) => s + 1);
  }

  function next() {
    if (shown && awarded === null) sfx.playWrong();
    resetQuestion();
    setNumber((n) => n + 1);
    setQueue((prev) => prev.slice(1));
  }

  // Keyboard support: Enter reveals answer or moves to next round
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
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
      ) {
        return;
      }
      if (e.key === 'Enter' && question && !loading) {
        e.preventDefault();
        if (!shown) {
          setShown(true);
        } else {
          next();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [question, loading, shown, awarded]);

  const secondaryAnswerName =
    question &&
    (mode === 'pokemon' || mode === 'anime') &&
    question.acceptedAnswers.find(
      (alt) => alt && alt !== question.answerAr && alt !== question.answerAr.split(' ')[0],
    );

  return (
    <main className="page stack live enter">
      <div className="row flex-wrap">
        <h1>التحدي البصري الحر</h1>
        <div className="segment row ms-auto">
          {['فردي', 'فريقان'].map((label, i) => (
            <button
              key={label}
              aria-pressed={two === Boolean(i)}
              onClick={() => setTwo(Boolean(i))}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="row flex-wrap live-modes" role="group" aria-label="أنماط التحدي البصري">
        {modes.map(({ id, title, Icon }) => (
          <button
            className="btn grow"
            key={id}
            data-live-mode={id}
            aria-pressed={mode === id}
            onClick={() => changeMode(id)}
          >
            <Icon />
            {title}
          </button>
        ))}
      </div>

      {mode === 'anime' && (
        <div className="series-strip row" role="group" aria-label="تصفية مسلسلات الأنمي">
          {ANIME_SERIES_FILTERS.map((series) => (
            <button
              key={series.id}
              type="button"
              className="btn series-chip"
              data-series={series.id}
              aria-pressed={animeSeries === series.id}
              onClick={() => changeAnimeSeries(series.id)}
            >
              {series.labelAr}
            </button>
          ))}
        </div>
      )}

      <section className="panel stack">
        <div className="row flex-wrap">
          <b>السؤال {number}</b>
          <span className="tag live-timer" aria-label="مؤقت الجولة">
            <Clock />
            <bdi dir="ltr">{loading ? '…' : `${elapsedSec}s`}</bdi>
          </span>
          {scores.slice(0, two ? 2 : 1).map((score, i) => (
            <span key={i} className={i ? 'amber' : 'blue'}>
              <i className="dot" />
              {two ? (i ? 'الذهبي' : 'الأزرق') : 'رصيدي'} <strong>{score}</strong>
            </span>
          ))}
          <button
            className="icon ms-auto"
            title="تصفير النقاط"
            aria-label="تصفير النقاط"
            onClick={() => {
              setScores([0, 0]);
              setNumber(1);
              setAwarded(null);
            }}
          >
            <RotateCcw />
          </button>
        </div>

        {errorMessage && (
          <div className="stack items-center text-center py-6" role="alert">
            <p>{errorMessage}</p>
            <button type="button" className="btn primary" onClick={retryFetch}>
              <RefreshCw />
              إعادة المحاولة
            </button>
          </div>
        )}

        {!errorMessage && question?.media ? (
          <div className="split" key={question.uid}>
            <VisualTriviaStage
              media={{ ...question.media, effect: effectiveEffect }}
              hintsRevealed={hints}
              isRevealed={shown}
              onLoadingChange={setLoading}
            />
            <div className="stack text-center">
              <h2 className="prompt">
                {mode === 'shadow' ? 'ما الحيوان الظاهر في الصورة؟' : question.promptAr}
              </h2>
              {!shown ? (
                <>
                  <div className="row flex-wrap justify-center chips">
                    {(Object.keys(EFFECT_LABELS_AR) as VisualEffect[])
                      .filter(
                        (e) =>
                          e !== 'none' &&
                          (e !== 'silhouette' || question.media!.isTransparent),
                      )
                      .map((e) => (
                        <button
                          key={e}
                          className="btn"
                          aria-pressed={e === effectiveEffect}
                          onClick={() => setEffect(e)}
                        >
                          {EFFECT_LABELS_AR[e]}
                        </button>
                      ))}
                  </div>
                  {question.hintsAr.slice(0, hints).map((hint) => (
                    <p className="hint enter" key={hint}>
                      <Lightbulb />
                      {hint}
                    </p>
                  ))}
                  <Ladder live count={hints} next={() => setHints((n) => Math.min(2, n + 1))} />
                  <button className="btn primary" onClick={() => setShown(true)} disabled={loading}>
                    <Eye />
                    اكشف الإجابة
                  </button>
                </>
              ) : (
                <div className="stack answer enter" aria-live="polite">
                  <div>
                    <h2>{question.answerAr}</h2>
                    {secondaryAnswerName && (
                      <p className="live-alt-name">
                        <bdi dir="ltr">{secondaryAnswerName}</bdi>
                      </p>
                    )}
                    <p>{question.source}</p>
                  </div>
                  <div className="row justify-center flex-wrap">
                    {scores.slice(0, two ? 2 : 1).map((_, i) => (
                      <button
                        key={i}
                        disabled={awarded !== null}
                        className={'btn award ' + (i ? 'amber' : 'blue')}
                        onClick={() => {
                          setAwarded(i);
                          setScores((prev) => prev.map((n, j) => (i === j ? n + points : n)));
                          sfx.playCorrect();
                        }}
                      >
                        {awarded === i
                          ? 'أُضيفت النقاط'
                          : two
                            ? i
                              ? 'للذهبي'
                              : 'للأزرق'
                            : 'أجبت صح'}{' '}
                        <bdi dir="ltr">+{points}</bdi>
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <button className={'btn ' + (shown ? 'primary' : '')} onClick={next}>
                التالي
                <ArrowLeft />
              </button>
            </div>
          </div>
        ) : (
          !errorMessage && (
            <p role="status" className="text-center py-6">
              {mode === 'anime'
                ? 'جارٍ جلب شخصيات الأنمي مباشرةً من AniList…'
                : 'جارٍ تحضير الصور…'}
            </p>
          )
        )}
      </section>
    </main>
  );
}
