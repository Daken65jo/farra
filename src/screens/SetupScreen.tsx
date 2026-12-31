import { useRoom } from '../context/RoomContext';
import { RoomControls } from '../components/RoomControls';
import { useEffect, useState, useLayoutEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  ChevronDown,
  Dices,
  Search,
  Shuffle,
  SlidersHorizontal,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { accent, CategoryArtwork, CategoryIcon, Modal } from '../components/UI';
import { useMatch } from '../context/MatchContext';
import {
  requiredCategoryCount,
  DEFAULT_GAME_CONFIG,
  DEFAULT_TEAM_POWER_UPS,
  POWER_UP_LIST,
  TEAM_COLOR_ORDER,
  type GameConfig,
  type PowerUpId,
  type TeamSetupInput,
  type TimerPreset,
} from '../engine';
import type { CategoryPack, PackManifest } from '../schema/pack';
import { loadCategoryPacks, loadManifest } from '../services/packLoader';
import { getUnplayedCountsByTier } from '../storage/antiRepetition';
import { normalizeArabicForMatch } from '../utils/arabic';

const names = ['الأزرق', 'الذهبي', 'الأخضر', 'المرجاني'];
const presets: TimerPreset[] = [30, 60, 90, 120, 'graded', 'off'];
const details = {
  double_points: 'ضاعف نقاطك قبل كشف السؤال.',
  the_pit: 'اخصم من منافس أو اخسر 25٪ إن أخطأت.',
  two_shots: 'احصل على محاولتين للإجابة.',
  phone_friend: 'استعن بصديق لمدة 60 ثانية.',
  the_trap: 'مرّر السؤال إلى منافس تختاره.',
  bench: 'أرح أقوى لاعب لدى منافسك لسؤال واحد.',
  hint_or_time: 'اطلب تلميحًا مجانيًا أو 30 ثانية إضافية.',
};

function Settings({
  config,
  update,
}: {
  config: GameConfig;
  update: (patch: Partial<GameConfig>) => void;
}) {
  return (
    <details className="panel">
      <summary className="row">
        <SlidersHorizontal />
        إعدادات الجولة
        <ChevronDown className="ms-auto" />
      </summary>
      <div className="stack mt-5">
        <h3>وقت الإجابة بالثواني</h3>
        <div className="row flex-wrap">
          {presets.map((value) => (
            <button
              key={value}
              className="btn"
              aria-pressed={config.timerPreset === value}
              onClick={() => update({ timerPreset: value })}
            >
              {value === 'graded' ? 'متدرج' : value === 'off' ? 'بدون مؤقت' : value}
            </button>
          ))}
        </div>
        {config.timerPreset === 'graded' && <p>45 أو 60 أو 90 ثانية حسب صعوبة السؤال.</p>}
        <div className="row flex-wrap">
          <b>ختم السرعة · وقت كل فريق</b>
          {([10, 15] as const).map((n) => (
            <button
              className="btn"
              key={n}
              aria-pressed={config.stealTimerSec === n}
              onClick={() => update({ stealTimerSec: n })}
            >
              {n === 10 ? '10 ثوانٍ' : '15 ثانية'}
            </button>
          ))}
        </div>
        <div className="row flex-wrap">
          <b>خصم الحفرة</b>
          {(['balanced', 'classic'] as const).map((mode) => (
            <button
              key={mode}
              className="btn"
              aria-pressed={config.pitMode === mode}
              onClick={() => update({ pitMode: mode })}
            >
              {mode === 'balanced' ? 'متوازن 50٪' : 'كلاسيكي 100٪'}
            </button>
          ))}
        </div>
        {(
          [
            ['familyMode', 'الوضع العائلي · أربعة خيارات دون خصم'],
            ['hatTrickBonus', 'هاتريك · 100 نقطة إضافية لكل ثلاث إجابات متتالية'],
            ['hiddenTreasure', 'بلاطة الكنز · ضعف النقاط لسؤال مخفي'],
          ] as const
        ).map(([key, label]) => (
          <label key={key} className="row">
            <input
              type="checkbox"
              checked={config[key]}
              onChange={(e) => update({ [key]: e.target.checked })}
            />
            {label}
          </label>
        ))}
      </div>
    </details>
  );
}

export function SetupScreen() {
  const { startMatch, state, playedBitset } = useMatch();
  const navigate = useNavigate();
  const [manifest, setManifest] = useState<PackManifest>();
  const [packs, setPacks] = useState<CategoryPack[]>([]);
  const [retry, setRetry] = useState(0);
  const [error, setError] = useState('');
  const [count, setCount] = useState(2);
  const [teams, setTeams] = useState(() =>
    TEAM_COLOR_ORDER.map((color, i) => ({
      color,
      name: names[i],
      powers: [...DEFAULT_TEAM_POWER_UPS],
    })),
  );
  const required = requiredCategoryCount(count);
  const [first, setFirst] = useState(0);
  const hub = useRoom()?.hub;
  const [rolling, setRolling] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const [choices, setChoices] = useState<PowerUpId[]>([]);
  const [config, setConfig] = useState(DEFAULT_GAME_CONFIG);
  const [group, setGroup] = useState('');
  const [search, setSearch] = useState('');
  const [ids, setIds] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [replace, setReplace] = useState(false);

  useLayoutEffect(() => {
    if (!hub) return;
    const roster = teams
      .slice(0, count)
      .map((t, i) => ({ color: t.color, name: t.name.trim() || names[i], score: 0 }));
    const catById = new Map(packs.map((p) => [p.category.id, p.category]));
    const selectedTitles = ids
      .map((id) => catById.get(id)?.titleAr)
      .filter((t): t is string => Boolean(t));
    const catalogGroups = (manifest?.groups ?? [])
      .map((g) => ({
        groupId: g.id,
        groupTitleAr: g.titleAr,
        categories: packs
          .filter((p) => p.category.groupId === g.id)
          .map((p) => ({
            id: p.category.id,
            titleAr: p.category.titleAr,
            icon: p.category.icon,
            accentColor: p.category.accentColor,
          })),
      }))
      .filter((g) => g.categories.length > 0);
    hub.syncLobby(roster, {
      requiredCount: required,
      selectedTitles,
      totalCatalogCount: packs.length,
      catalog: catalogGroups,
    });
  }, [hub, teams, count, required, ids, manifest, packs]);

  useEffect(() => {
    let active = true;
    loadManifest()
      .then(async (m) => {
        const data = await loadCategoryPacks(m.categories.map((c) => c.id));
        if (active) {
          setManifest(m);
          setPacks(data);
        }
      })
      .catch(() => {
        if (active) setError('تعذّر تحميل الفئات. تحقق من الاتصال.');
      });
    return () => {
      active = false;
    };
  }, [retry]);

  useEffect(() => {
    if (!rolling) return;
    const interval = window.setInterval(() => setFirst((i) => (i + 1) % count), 95);
    const end = window.setTimeout(() => {
      setRolling(false);
      setFirst(Math.floor(Math.random() * count));
    }, 900);
    return () => {
      clearInterval(interval);
      clearTimeout(end);
    };
  }, [rolling, count]);

  const categories = packs.map((pack) => {
    const counts = Object.values(getUnplayedCountsByTier(pack, playedBitset));
    return {
      ...pack.category,
      left: counts.reduce((a, b) => a + b, 0),
      fresh: Math.min(...counts) >= 2,
    };
  });
  const selected = ids.map((id) => categories.find((c) => c.id === id)!);
  const groups = (manifest?.groups ?? []).filter((g) => categories.some((c) => c.groupId === g.id));
  const query = normalizeArabicForMatch(search);
  const filtered = categories.filter(
    (c) =>
      (!group || c.groupId === group) &&
      normalizeArabicForMatch([c.titleAr, c.descriptionAr, c.groupTitleAr].join(' ')).includes(
        query,
      ),
  );
  function randomize() {
    // Draw one fresh pack per group before starting another pass.
    const remaining = [...groups];
    const chosen: string[] = [];
    while (chosen.length < required && chosen.length < categories.length) {
      if (!remaining.length) remaining.push(...groups);
      const [draw] = remaining.splice(Math.floor(Math.random() * remaining.length), 1);
      const pool = categories.filter((c) => c.groupId === draw.id && !chosen.includes(c.id));
      if (!pool.length) continue;
      const fresh = pool.filter((c) => c.fresh);
      const candidates = fresh.length ? fresh : pool;
      chosen.push(candidates[Math.floor(Math.random() * candidates.length)].id);
    }
    setIds(chosen);
    setGroup('');
    setSearch('');
  }
  function toggle(id: string) {
    setIds((prev) =>
      prev.includes(id)
        ? prev.filter((x) => x !== id)
        : prev.length < required
          ? [...prev, id]
          : prev,
    );
  }
  async function start() {
    setBusy(true);
    setError('');
    setReplace(false);
    try {
      const lineup = teams.slice(0, count).map((t, i) => ({
        color: t.color,
        name: t.name.trim() || names[i],
        selectedPowerUps: t.powers as TeamSetupInput['selectedPowerUps'],
      }));
      await startMatch({
        teams: lineup,
        startingTeamIndex: first,
        categoryIds: ids,
        config,
      });
      navigate('/game');
    } catch {
      setError('تعذّر بدء الجولة. حاول مجددًا.');
      setBusy(false);
    }
  }
  const active = state && state.phase !== 'finished';
  return (
    <main className="page setup stack enter">
      <h1>إعداد الجولة</h1>
      <section className="panel stack">
        <div className="row flex-wrap">
          <h2 className="row">
            <Users />
            الفرق
          </h2>
          <div className="row segment">
            {[2, 3, 4].map((n) => (
              <button
                key={n}
                aria-label={n + ' فرق'}
                disabled={rolling}
                aria-pressed={count === n}
                onClick={() => {
                  setCount(n);
                  setIds((prev) => prev.slice(0, requiredCategoryCount(n)));
                  setFirst(0);
                }}
              >
                {n}
              </button>
            ))}
          </div>
          <button className="btn ms-auto" disabled={rolling} onClick={() => setRolling(true)}>
            <Dices className={rolling ? 'animate-spin' : ''} />
            قرعة الفريق البادئ
          </button>
        </div>
        <div className="team-grid">
          {teams.slice(0, count).map((team, i) => (
            <div className={'setup-team ' + team.color} data-first={first === i} key={team.color}>
              <label className="row">
                <i className="dot" />
                <input
                  maxLength={22}
                  value={team.name}
                  placeholder={names[i]}
                  aria-label={'اسم الفريق ' + (i + 1)}
                  onChange={(e) =>
                    setTeams(teams.map((t, j) => (i === j ? { ...t, name: e.target.value } : t)))
                  }
                />
              </label>
              <div className="row flex-wrap">
                <button
                  className="link"
                  onClick={() => {
                    setEditing(i);
                    setChoices(team.powers);
                  }}
                >
                  <Zap />
                  وسائل المساعدة <bdi>3/3</bdi>
                </button>
                {first === i && <span className="tag ms-auto">يبدأ اللعب</span>}
              </div>
            </div>
          ))}
        </div>
      </section>
      <RoomControls />
      <Settings config={config} update={(patch) => setConfig({ ...config, ...patch })} />
      <div className="row flex-wrap mt-3">
        <h2>
          اختر {required} {required === 12 ? 'فئة' : 'فئات'}{' '}
          {manifest && 'من أصل ' + categories.length}
        </h2>
        <button className="btn ms-auto" disabled={!manifest} onClick={randomize}>
          <Shuffle />
          اختيار عشوائي ذكي ({required} {required === 12 ? 'فئة' : 'فئات'})
        </button>
      </div>
      <label className="row search">
        <Search />
        <input
          type="search"
          placeholder="ابحث عن فئة…"
          aria-label="البحث في الفئات"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>
      <div className="row flex-wrap chips">
        {[{ id: '', titleAr: 'الكل' }, ...groups].map((g) => (
          <button
            className="btn"
            key={g.id}
            aria-pressed={group === g.id}
            onClick={() => setGroup(g.id)}
          >
            {g.titleAr}
          </button>
        ))}
      </div>
      {!manifest &&
        (error ? (
          <button
            className="btn"
            onClick={() => {
              setError('');
              setRetry(retry + 1);
            }}
          >
            إعادة المحاولة
          </button>
        ) : (
          <p>جارٍ تحميل الفئات…</p>
        ))}
      {manifest && !filtered.length && <p>لا توجد فئة مطابقة. جرّب كلمة أخرى أو اختر «الكل».</p>}
      {groups.map((g) => {
        const items = filtered.filter((c) => c.groupId === g.id);
        if (!items.length) return null;
        const color = items[0].accentColor;
        return (
          <section
            className="pack-section"
            key={g.id}
            data-group={g.id}
            aria-labelledby={'group-' + g.id}
            style={accent(color)}
          >
            <header className="row">
              <CategoryIcon category={{ icon: g.icon, accentColor: color }} />
              <h2 id={'group-' + g.id}>{g.titleAr}</h2>
              <span className="pack-count">
                {items.length === 1
                  ? 'فئة واحدة'
                  : items.length === 2
                    ? 'فئتان'
                    : items.length + ' فئات'}
              </span>
            </header>
            <div className="catalog">
              {items.map((c) => {
                const on = ids.includes(c.id);
                return (
                  <button
                    key={c.id}
                    className="panel category text-start"
                    style={accent(c.accentColor)}
                    disabled={!on && ids.length === required}
                    aria-pressed={on}
                    onClick={() => toggle(c.id)}
                  >
                    <span className="row">
                      <CategoryArtwork category={c} />
                      <span className="box ms-auto">{on && <Check />}</span>
                    </span>
                    <h3>{c.titleAr}</h3>
                    <p>{c.descriptionAr}</p>
                    <small>الأسئلة المتبقية · {c.left}</small>
                  </button>
                );
              })}
            </div>
          </section>
        );
      })}
      <div className="dock">
        {error && <p role="alert">{error}</p>}
        <div className="row wrap-width">
          <bdi dir="ltr">
            {ids.length}/{required}
          </bdi>
          <div className="slots">
            {Array.from({ length: required }, (_, i) =>
              selected[i] ? (
                <button
                  key={i}
                  title={selected[i].titleAr}
                  aria-label={'إزالة ' + selected[i].titleAr}
                  onClick={() => toggle(ids[i])}
                >
                  <CategoryArtwork category={selected[i]} />
                  <span className="truncate">{selected[i].titleAr}</span>
                  <X />
                </button>
              ) : (
                <span key={i}>{i + 1}</span>
              ),
            )}
          </div>
          <button
            className="btn primary"
            disabled={busy || rolling || ids.length !== required}
            onClick={() => (active ? setReplace(true) : void start())}
          >
            {busy ? 'جارٍ التحضير…' : 'انطلاق الجولة'}
            <ArrowLeft />
          </button>
        </div>
      </div>
      {replace && (
        <Modal title="بدء جولة جديدة؟" close={() => setReplace(false)}>
          <p>ستحل الجولة الجديدة محل الجولة المحفوظة.</p>
          <button className="btn primary" onClick={start}>
            بدء الجولة
          </button>
        </Modal>
      )}
      {editing !== null && (
        <Modal
          title={'وسائل مساعدة فريق ' + (teams[editing].name || names[editing])}
          close={() => setEditing(null)}
        >
          <p>اختر ثلاث وسائل. يمكن استخدام كل وسيلة مرة واحدة في الجولة.</p>
          <div className="stack gap-2">
            {POWER_UP_LIST.map((p) => {
              const on = choices.includes(p.id);
              return (
                <button
                  className="power-choice text-start"
                  key={p.id}
                  aria-pressed={on}
                  disabled={!on && choices.length === 3}
                  onClick={() =>
                    setChoices(on ? choices.filter((id) => id !== p.id) : [...choices, p.id])
                  }
                >
                  <span className="box">{on && <Check />}</span>
                  <div>
                    <b>{p.nameAr}</b>
                    <p>{details[p.id]}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <button
            className="btn primary"
            disabled={choices.length !== 3}
            onClick={() => {
              setTeams(teams.map((t, i) => (i === editing ? { ...t, powers: choices } : t)));
              setEditing(null);
            }}
          >
            حفظ الاختيارات <bdi>{choices.length}/3</bdi>
          </button>
        </Modal>
      )}
    </main>
  );
}
