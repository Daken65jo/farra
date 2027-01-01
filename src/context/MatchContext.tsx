import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useReducer,
  useState,
  type ReactNode,
} from 'react';
import { sfx } from '../audio/sfx';
import {
  createMatchState,
  gameReducer,
  type GameAction,
  type GameConfig,
  type GameState,
  type TeamSetupInput,
} from '../engine';
import type { CategoryMeta, Question } from '../schema/pack';
import { selectQuestionsForCategory, type CategoryResetNotice } from '../storage/antiRepetition';
import { loadCategoryPacks } from '../services/packLoader';
import {
  exportHistorySyncCode,
  importHistorySyncCode,
  storageAdapter,
} from '../storage/storageAdapter';
import { countBitsInBitset } from '../utils/bitset';
import { prefetchCategoryMedia } from '../utils/visualEffects';

interface StartMatchOptions {
  startingTeamIndex?: number;
  teams: TeamSetupInput[];
  categoryIds: string[];
  config: GameConfig;
  liveOverrides?: Record<string, Question[]>;
}

type MatchAction = GameAction | { type: 'CLEAR_CLOSEST_GUESS'; teamId: string };

interface MatchContextValue {
  state: GameState | null;
  hydrated: boolean;
  playedBitset: string;
  playedCount: number;
  resetNotices: CategoryResetNotice[];
  muted: boolean;
  dispatch: (action: MatchAction) => void;
  startMatch: (options: StartMatchOptions) => Promise<void>;
  startLiveShowcaseMatch: (params: {
    teams: TeamSetupInput[];
    categories: Array<{ category: CategoryMeta; questions: Question[] }>;
    config: GameConfig;
  }) => void;
  abandonMatch: () => Promise<void>;
  toggleMute: () => void;
  dismissResetNotices: () => void;
  getSyncCode: () => string;
  applySyncCode: (
    code: string,
    mode?: 'merge' | 'replace',
  ) => Promise<{ ok: boolean; playedCount: number; errorAr?: string }>;
}

const MatchContext = createContext<MatchContextValue | null>(null);

type InternalAction =
  | MatchAction
  | { type: '__HYDRATE__'; payload: GameState | null }
  | { type: '__START__'; payload: GameState }
  | { type: '__CLEAR__' };

function rootReducer(state: GameState | null, action: InternalAction): GameState | null {
  if (action.type === '__HYDRATE__') {
    return action.payload
      ? { ...action.payload, matchEvents: action.payload.matchEvents ?? [] }
      : null;
  }
  if (action.type === '__START__') return action.payload;
  if (action.type === '__CLEAR__') return null;
  if (!state) return null;
  // An empty or invalid numeric field must not leave a previous guess in the rankings.
  if (action.type === 'CLEAR_CLOSEST_GUESS') {
    const turn = state.activeTurn;
    if (!turn || state.phase !== 'question' || !(action.teamId in turn.closestGuesses))
      return state;
    const closestGuesses = { ...turn.closestGuesses };
    delete closestGuesses[action.teamId];
    return { ...state, activeTurn: { ...turn, closestGuesses } };
  }
  return gameReducer(state, action);
}

export function MatchProvider({ children }: { children: ReactNode }) {
  const [state, rawDispatch] = useReducer(rootReducer, null);
  const [hydrated, setHydrated] = useState(false);
  const [playedBitset, setPlayedBitset] = useState('');
  const [resetNotices, setResetNotices] = useState<CategoryResetNotice[]>([]);
  const [muted, setMuted] = useState(() => sfx.isMuted());

  // Hydrate saved active match + played bitset on startup
  useEffect(() => {
    let active = true;
    Promise.all([
      storageAdapter.loadActiveMatch<GameState>(),
      storageAdapter.loadPlayedBitset(),
    ]).then(([savedMatch, bitset]) => {
      if (!active) return;
      setPlayedBitset(bitset);
      rawDispatch({ type: '__HYDRATE__', payload: savedMatch });
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Zero-loss auto-save active match on every state change
  useEffect(() => {
    if (!hydrated) return;
    if (state) {
      void storageAdapter.saveActiveMatch(state);
    } else {
      void storageAdapter.clearActiveMatch();
    }
  }, [state, hydrated]);

  // Persist played UIDs into Base64 bitset whenever tiles are judged
  useEffect(() => {
    if (!hydrated || !state || state.playedUidsInMatch.length === 0) return;
    const realPackUids = state.playedUidsInMatch.filter((uid) => uid > 0 && uid < 900000);
    if (realPackUids.length === 0) return;

    void storageAdapter.markUidsPlayed(realPackUids).then((updated) => {
      setPlayedBitset(updated);
    });
  }, [hydrated, state?.playedUidsInMatch.length]);

  const dispatch = useCallback((action: MatchAction) => {
    sfx.unlock();
    rawDispatch(action);
  }, []);

  const startMatch = useCallback(
    async ({ teams, categoryIds, config, liveOverrides, startingTeamIndex }: StartMatchOptions) => {
      sfx.unlock();
      const packs = await loadCategoryPacks(categoryIds);

      let workingBitset = await storageAdapter.loadPlayedBitset();
      const notices: CategoryResetNotice[] = [];
      const selectedCategories: Array<{ category: CategoryMeta; questions: Question[] }> = [];

      for (const pack of packs) {
        const overrideQuestions = liveOverrides?.[pack.category.id];
        if (overrideQuestions && overrideQuestions.length === 6) {
          selectedCategories.push({
            category: pack.category,
            questions: overrideQuestions,
          });
          continue;
        }

        const selection = selectQuestionsForCategory(pack, workingBitset);
        workingBitset = selection.updatedBitset;
        if (selection.resetNotice) {
          notices.push(selection.resetNotice);
        }
        selectedCategories.push({
          category: pack.category,
          questions: selection.selectedQuestions,
        });
      }

      if (notices.length > 0) {
        await storageAdapter.savePlayedBitset(workingBitset);
        setPlayedBitset(workingBitset);
        setResetNotices(notices);
      } else {
        setResetNotices([]);
      }

      const matchState = createMatchState({
        teams,
        categories: selectedCategories,
        startingTeamIndex,
        config,
      });

      // Prefetch all visual media for the chosen categories immediately at match start
      const allSelectedQuestions = selectedCategories.flatMap((c) => c.questions);
      prefetchCategoryMedia(allSelectedQuestions);

      rawDispatch({ type: '__START__', payload: matchState });
    },
    [],
  );

  const startLiveShowcaseMatch = useCallback(
    (params: {
      teams: TeamSetupInput[];
      categories: Array<{ category: CategoryMeta; questions: Question[] }>;
      config: GameConfig;
    }) => {
      sfx.unlock();
      const matchState = createMatchState(params);
      prefetchCategoryMedia(params.categories.flatMap((c) => c.questions));
      setResetNotices([]);
      rawDispatch({ type: '__START__', payload: matchState });
    },
    [],
  );

  const abandonMatch = useCallback(async () => {
    rawDispatch({ type: '__CLEAR__' });
    await storageAdapter.clearActiveMatch();
  }, []);

  const toggleMute = useCallback(() => {
    const next = sfx.toggleMute();
    setMuted(next);
  }, []);

  const dismissResetNotices = useCallback(() => {
    setResetNotices([]);
  }, []);

  const getSyncCode = useCallback(() => exportHistorySyncCode(playedBitset), [playedBitset]);

  const applySyncCode = useCallback(
    async (code: string, mode: 'merge' | 'replace' = 'merge') => {
      const result = importHistorySyncCode(code, playedBitset, mode);
      if (result.ok) {
        await storageAdapter.savePlayedBitset(result.bitset);
        setPlayedBitset(result.bitset);
      }
      return {
        ok: result.ok,
        playedCount: result.playedCount,
        errorAr: result.errorAr,
      };
    },
    [playedBitset],
  );

  return (
    <MatchContext.Provider
      value={{
        state,
        hydrated,
        playedBitset,
        playedCount: countBitsInBitset(playedBitset),
        resetNotices,
        muted,
        dispatch,
        startMatch,
        startLiveShowcaseMatch,
        abandonMatch,
        toggleMute,
        dismissResetNotices,
        getSyncCode,
        applySyncCode,
      }}
    >
      {children}
    </MatchContext.Provider>
  );
}

export function useMatch(): MatchContextValue {
  const ctx = useContext(MatchContext);
  if (!ctx) throw new Error('useMatch must be used inside MatchProvider');
  return ctx;
}
