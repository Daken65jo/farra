import { act, createElement } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { sfx } from '../audio/sfx';
import { QuestionSchema } from '../schema/pack';
import { LiveVisualScreen } from '../screens/LiveVisualScreen';
import {
  ANIME_SERIES_FILTERS,
  fetchLiveAnimeSeriesVisualQuestions,
  fetchLiveOnePieceVisualQuestions,
  generateLiveCapitalQuestions,
  generateLiveFlagQuestions,
  generateLivePokemonSilhouetteQuestions,
} from '../services/liveTrivia';
import * as visualEffects from '../utils/visualEffects';

describe('Live Public API Generators & Non-Musical SFX Engine', () => {
  it('generates valid FlagCDN visual questions and World Capital questions', () => {
    const flags = generateLiveFlagQuestions(6);
    expect(flags).toHaveLength(6);
    for (const q of flags) {
      const parsed = QuestionSchema.parse(q);
      expect(parsed.mode).toBe('visual');
      expect(parsed.media?.src).toMatch(/^https:\/\/flagcdn\.com\/w640\/[a-z]{2}\.png$/);
      expect(parsed.media?.isTransparent).toBe(false);
      expect(parsed.media?.effect).not.toBe('silhouette');
    }

    const capitals = generateLiveCapitalQuestions(6);
    expect(capitals).toHaveLength(6);
    for (const q of capitals) {
      QuestionSchema.parse(q);
    }
  });

  it('generates PokéAPI transparent silhouette questions with isTransparent: true', () => {
    const pokemon = generateLivePokemonSilhouetteQuestions(6);
    expect(pokemon).toHaveLength(6);
    for (const q of pokemon) {
      const parsed = QuestionSchema.parse(q);
      expect(parsed.mode).toBe('visual');
      expect(parsed.media?.effect).toBe('silhouette');
      expect(parsed.media?.isTransparent).toBe(true);
      expect(parsed.media?.src).toContain(
        'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/',
      );
      expect(parsed.acceptedAnswers.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('exposes all 10 required Arabic anime series filters and queries AniList directly without User-Agent', async () => {
    expect(ANIME_SERIES_FILTERS).toHaveLength(10);
    expect(ANIME_SERIES_FILTERS.map((f) => f.labelAr)).toEqual([
      'الكل',
      'ون بيس',
      'ناروتو',
      'دراغون بول',
      'هجوم العمالقة',
      'قاتل الشياطين',
      'جوجوتسو كايسن',
      'هنتر × هنتر',
      'بليتش',
      'ديث نوت',
    ]);

    const mockNodes = [
      {
        id: 40,
        name: { full: 'Monkey D. Luffy', native: 'モンキー・D・ルフィ' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b40.png' },
      },
      {
        id: 62,
        name: { full: 'Roronoa Zoro', native: 'ロロノア・ゾロ' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b62.png' },
      },
      {
        id: 723,
        name: { full: 'Nami', native: 'ナミ' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b723.png' },
      },
      {
        id: 305,
        name: { full: 'Sanji', native: 'サンジ' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b305.png' },
      },
      {
        id: 309,
        name: { full: 'Tony Tony Chopper', native: 'トニートニー・チョッパー' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b309.png' },
      },
      {
        id: 61,
        name: { full: 'Nico Robin', native: 'ニコ・ロビン' },
        image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b61.png' },
      },
    ];

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: {
          Media: {
            title: { english: 'One Piece', romaji: 'ONE PIECE' },
            characters: { nodes: mockNodes },
          },
        },
      }),
    } as Response);

    try {
      const questions = await fetchLiveOnePieceVisualQuestions(6);
      expect(fetchSpy).toHaveBeenCalledWith(
        'https://graphql.anilist.co',
        expect.objectContaining({ method: 'POST' }),
      );
      const init = fetchSpy.mock.calls[0][1] as RequestInit;
      const headers = (init.headers ?? {}) as Record<string, string>;
      expect(headers['User-Agent']).toBeUndefined();
      expect(headers['user-agent']).toBeUndefined();

      expect(questions).toHaveLength(6);
      for (const q of questions) {
        const parsed = QuestionSchema.parse(q);
        expect(parsed.mode).toBe('visual');
        expect(parsed.media?.src).toContain('s4.anilist.co');
        expect(parsed.media?.isTransparent).toBe(false);
        expect(parsed.media?.effect).not.toBe('silhouette');
      }
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('fetches series-filtered AniList characters for specific series (e.g. Naruto mediaId 20)', async () => {
    const mockNodes = [
      { id: 17, name: { full: 'Naruto Uzumaki', native: 'うずまきナルト' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b17.png' } },
      { id: 13, name: { full: 'Sasuke Uchiha', native: 'うちはサスケ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b13.png' } },
      { id: 85, name: { full: 'Kakashi Hatake', native: 'はたけカカシ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b85.png' } },
      { id: 14, name: { full: 'Itachi Uchiha', native: 'うちはイタチ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b14.png' } },
    ];

    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: {
          Media: {
            title: { english: 'Naruto', romaji: 'NARUTO' },
            characters: { nodes: mockNodes },
          },
        },
      }),
    } as Response);

    try {
      const qs = await fetchLiveAnimeSeriesVisualQuestions('naruto', 4);
      const body = JSON.parse(String((fetchSpy.mock.calls[0][1] as RequestInit).body)) as {
        variables: { mediaId: number };
      };
      expect(body.variables.mediaId).toBe(20);
      expect(qs).toHaveLength(4);
      expect(qs[0].promptAr).toContain('ناروتو');
    } finally {
      fetchSpy.mockRestore();
    }
  });

  it('SFX engine persists mute toggle and invokes all 5 procedural cues safely without throwing', () => {
    const initial = sfx.isMuted();
    sfx.setMuted(true);
    expect(sfx.isMuted()).toBe(true);
    expect(sfx.toggleMute()).toBe(false);

    expect(() => {
      sfx.playClick();
      sfx.playTick(5);
      sfx.playTick(2);
      sfx.playCorrect();
      sfx.playWrong();
      sfx.playApplause();
    }).not.toThrow();

    sfx.setMuted(initial);
  });
});

describe('LiveVisualScreen 5-mode wiring (AniList & PokéAPI)', () => {
  let root: Root;

  beforeEach(() => {
    vi.stubGlobal('IS_REACT_ACT_ENVIRONMENT', true);
    vi.spyOn(visualEffects, 'prefetchCategoryMedia').mockImplementation(() => {});
    vi.spyOn(visualEffects, 'loadDecodedImage').mockImplementation(async (src) => {
      const img = new Image();
      img.src = src;
      return img;
    });
    root = createRoot(document.body.appendChild(document.createElement('div')));
  });

  afterEach(async () => {
    await act(async () => root.unmount());
    document.body.replaceChildren();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders all 5 live modes, series strip for Anime, retry UI on failure, and Pokémon silhouettes with two-team scoring', async () => {
    await act(async () => root.render(createElement(LiveVisualScreen)));

    const modeButtons = document.querySelectorAll('.live-modes button');
    expect(modeButtons).toHaveLength(5);

    // Switch to Anime Characters and simulate an offline/rate-limit error -> Arabic retry button appears
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));
    const animeBtn = document.querySelector<HTMLButtonElement>('[data-live-mode="anime"]')!;
    await act(async () => animeBtn.click());

    expect(document.querySelectorAll('.series-chip')).toHaveLength(10);
    expect(document.querySelector('[role="alert"]')?.textContent).toContain('AniList');

    // Retry succeeds with AniList data
    fetchSpy.mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        data: {
          Page: {
            characters: [
              { id: 40, name: { full: 'Monkey D. Luffy', native: 'ルフィ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b40.png' }, media: { nodes: [{ title: { english: 'One Piece' } }] } },
              { id: 62, name: { full: 'Roronoa Zoro', native: 'ゾロ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b62.png' }, media: { nodes: [{ title: { english: 'One Piece' } }] } },
              { id: 723, name: { full: 'Nami', native: 'ナミ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b723.png' }, media: { nodes: [{ title: { english: 'One Piece' } }] } },
              { id: 305, name: { full: 'Sanji', native: 'サンジ' }, image: { large: 'https://s4.anilist.co/file/anilistcdn/character/large/b305.png' }, media: { nodes: [{ title: { english: 'One Piece' } }] } },
            ],
          },
        },
      }),
    } as Response);

    const retryBtn = document.querySelector<HTMLButtonElement>('[role="alert"] button')!;
    await act(async () => retryBtn.click());

    const animeImg = document.querySelector<HTMLImageElement>('.visual img');
    expect(animeImg?.src).toContain('s4.anilist.co');
    // Silhouette chip must NOT be offered for AniList portraits
    const effectLabels = Array.from(document.querySelectorAll('.chips button')).map(
      (b) => b.textContent,
    );
    expect(effectLabels).not.toContain('ظل أسود');

    // Switch to Pokémon Silhouettes -> true transparent silhouette + two-team scoring
    const pokemonBtn = document.querySelector<HTMLButtonElement>('[data-live-mode="pokemon"]')!;
    await act(async () => pokemonBtn.click());

    const pokeFigure = document.querySelector<HTMLElement>('.visual');
    expect(pokeFigure?.dataset.transparent).toBe('true');
    const pokeImg = document.querySelector<HTMLImageElement>('.visual img');
    expect(pokeImg?.src).toContain('raw.githubusercontent.com/PokeAPI');
    expect(pokeImg?.style.filter).toBe('brightness(0)');

    // Enable two-team scoring, reveal answer, award to Blue team (+3)
    const twoTeamBtn = document.querySelectorAll<HTMLButtonElement>('.segment button')[1];
    await act(async () => twoTeamBtn.click());
    const revealBtn = document.querySelector<HTMLButtonElement>('.split .primary')!;
    await act(async () => revealBtn.click());

    expect(document.querySelector('.live-alt-name')?.textContent).toBeTruthy();
    const awardBlue = document.querySelector<HTMLButtonElement>('.award.blue')!;
    await act(async () => awardBlue.click());
    expect(document.querySelector('.panel .blue strong')?.textContent).toBe('3');
  });
});
