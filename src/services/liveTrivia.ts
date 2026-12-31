import { COUNTRIES_DATASET, getFlagCdnUrl } from '../data/countries';
import type { Difficulty, Question, VisualEffect } from '../schema/pack';

/**
 * Live Public API Trivia Generators — zero API keys, native browser CORS:
 * 1) AniList GraphQL API (graphql.anilist.co + s4.anilist.co — never Jikan, never proxy, no custom User-Agent)
 * 2) FlagCDN (flagcdn.com/w640/{cca2}.png) + bundled countries dataset
 * 3) PokéAPI official transparent artwork (raw.githubusercontent.com/PokeAPI/sprites/...)
 */

const ANILIST_ENDPOINT = 'https://graphql.anilist.co';
const POKEAPI_ARTWORK_BASE =
  'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';

const DIFFICULTIES_6: readonly Difficulty[] = [200, 200, 400, 400, 600, 600];
const NON_SILHOUETTE_EFFECTS: readonly VisualEffect[] = ['blur', 'zoom', 'pixelate'];

let liveUidCounter = 900000;
function nextLiveUid(): number {
  liveUidCounter += 1;
  return liveUidCounter;
}

function shuffle<T>(items: readonly T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickFourChoices(correct: string, pool: readonly string[]): [string, string, string, string] {
  const distractors = shuffle(pool.filter((x) => x !== correct)).slice(0, 3);
  while (distractors.length < 3) {
    distractors.push(`خيار ${distractors.length + 1}`);
  }
  const mixed = shuffle([correct, ...distractors]);
  return [mixed[0], mixed[1], mixed[2], mixed[3]];
}

// --- 1. AniList GraphQL API (General Anime & Series-Filtered Visual Rounds) ---

export interface AnimeSeriesFilter {
  id:
    | 'all'
    | 'one-piece'
    | 'naruto'
    | 'dragon-ball'
    | 'aot'
    | 'demon-slayer'
    | 'jjk'
    | 'hxh'
    | 'bleach'
    | 'death-note';
  labelAr: string;
  mediaId: number | null;
}

export const ANIME_SERIES_FILTERS: readonly AnimeSeriesFilter[] = [
  { id: 'all', labelAr: 'الكل', mediaId: null },
  { id: 'one-piece', labelAr: 'ون بيس', mediaId: 21 },
  { id: 'naruto', labelAr: 'ناروتو', mediaId: 20 },
  { id: 'dragon-ball', labelAr: 'دراغون بول', mediaId: 813 },
  { id: 'aot', labelAr: 'هجوم العمالقة', mediaId: 16498 },
  { id: 'demon-slayer', labelAr: 'قاتل الشياطين', mediaId: 101922 },
  { id: 'jjk', labelAr: 'جوجوتسو كايسن', mediaId: 113415 },
  { id: 'hxh', labelAr: 'هنتر × هنتر', mediaId: 11061 },
  { id: 'bleach', labelAr: 'بليتش', mediaId: 269 },
  { id: 'death-note', labelAr: 'ديث نوت', mediaId: 1535 },
];

export type AnimeSeriesFilterId = AnimeSeriesFilter['id'];

interface AniListCharacterNode {
  id: number;
  name: {
    full: string;
    native?: string | null;
  };
  image: {
    large?: string | null;
  };
  favourites?: number | null;
  media?: {
    nodes?: Array<{
      title?: {
        english?: string | null;
        romaji?: string | null;
      };
    }>;
  };
}

const SERIES_CHARACTERS_QUERY = `
query ($mediaId: Int!, $page: Int, $perPage: Int) {
  Media(id: $mediaId, type: ANIME) {
    title { english romaji }
    characters(sort: FAVOURITES_DESC, page: $page, perPage: $perPage) {
      nodes {
        id
        name { full native }
        image { large }
        favourites
      }
    }
  }
}
`;

const ANIME_CHARACTERS_QUERY = `
query ($page: Int, $perPage: Int) {
  Page(page: $page, perPage: $perPage) {
    characters(sort: FAVOURITES_DESC) {
      id
      name { full native }
      image { large }
      favourites
      media(type: ANIME, sort: POPULARITY_DESC, perPage: 1) {
        nodes {
          title { english romaji }
        }
      }
    }
  }
}
`;

async function queryAniList<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  // Direct browser fetch to AniList GraphQL — no proxy, no custom User-Agent header
  const response = await fetch(ANILIST_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`AniList GraphQL HTTP ${response.status}`);
  }
  const json = (await response.json()) as { data?: T; errors?: Array<{ message: string }> };
  if (json.errors?.length) {
    throw new Error(json.errors[0].message);
  }
  if (!json.data) {
    throw new Error('AniList returned empty data');
  }
  return json.data;
}

function mapAniListCharactersToQuestions(params: {
  nodes: AniListCharacterNode[];
  count: number;
  slugPrefix: string;
  promptAr: string;
  seriesLabelAr?: string;
  fallbackSeriesTitle?: string;
}): Question[] {
  const { nodes, count, slugPrefix, promptAr, seriesLabelAr, fallbackSeriesTitle } = params;
  const allNames = nodes.map((n) => n.name.full);
  const chosen = shuffle(nodes).slice(0, Math.min(count, nodes.length));

  return chosen.map((char, idx) => {
    const difficulty = DIFFICULTIES_6[idx % DIFFICULTIES_6.length];
    const effect = NON_SILHOUETTE_EFFECTS[idx % NON_SILHOUETTE_EFFECTS.length];
    const choicesAr = pickFourChoices(char.name.full, allNames);
    const firstWord = char.name.full.split(' ')[0] ?? char.name.full;
    const animeTitle =
      char.media?.nodes?.[0]?.title?.english ||
      char.media?.nodes?.[0]?.title?.romaji ||
      fallbackSeriesTitle ||
      'أنمي شهير';

    const hint1 = seriesLabelAr
      ? `شخصية من أنمي «${seriesLabelAr}» (${animeTitle}) وتبدأ بحرف «${char.name.full.charAt(0)}».`
      : `تظهر هذه الشخصية في أنمي: ${animeTitle}.`;

    const hint2 = char.name.native
      ? `الاسم الياباني: ${char.name.native} — وعدد مقاطع الاسم ${char.name.full.split(' ').length}.`
      : `يبدأ اسم الشخصية بحرف «${char.name.full.charAt(0)}» ويتكون من ${char.name.full.split(' ').length} مقاطع.`;

    return {
      uid: nextLiveUid(),
      slug: `${slugPrefix}-${char.id}-${idx}`,
      difficulty,
      mode: 'visual',
      promptAr,
      answerAr: char.name.full,
      acceptedAnswers: Array.from(
        new Set([char.name.full, firstWord, char.name.native ?? ''].filter(Boolean)),
      ),
      choicesAr,
      media: {
        type: 'image',
        src: char.image.large!,
        altAr: `شخصية ${char.name.full}`,
        effect,
        isTransparent: false,
        focusPoint: { x: 50, y: 30 },
      },
      hintsAr: [hint1, hint2],
      source: 'AniList GraphQL API (s4.anilist.co)',
    };
  });
}

export async function fetchLiveAnimeSeriesVisualQuestions(
  seriesId: AnimeSeriesFilterId = 'all',
  count = 12,
): Promise<Question[]> {
  const filter = ANIME_SERIES_FILTERS.find((f) => f.id === seriesId) ?? ANIME_SERIES_FILTERS[0];

  if (filter.mediaId === null) {
    const page = Math.floor(Math.random() * 4) + 1;
    const data = await queryAniList<{
      Page?: { characters?: AniListCharacterNode[] };
    }>(ANIME_CHARACTERS_QUERY, { page, perPage: 30 });

    const nodes = (data.Page?.characters ?? []).filter(
      (c) => c.name?.full && c.image?.large && !c.image.large.includes('default.jpg'),
    );

    if (nodes.length < 4) {
      throw new Error('Insufficient anime characters returned from AniList');
    }

    return mapAniListCharactersToQuestions({
      nodes,
      count,
      slugPrefix: 'live-anime',
      promptAr: 'تعرّف على شخصية الأنمي الظاهرة في الصورة:',
    });
  }

  const page = Math.floor(Math.random() * 2) + 1;
  const data = await queryAniList<{
    Media?: {
      title?: { english?: string | null; romaji?: string | null };
      characters?: { nodes?: AniListCharacterNode[] };
    };
  }>(SERIES_CHARACTERS_QUERY, { mediaId: filter.mediaId, page, perPage: 30 });

  let nodes = (data.Media?.characters?.nodes ?? []).filter(
    (c) => c.name?.full && c.image?.large && !c.image.large.includes('default.jpg'),
  );

  // Fallback to page 1 for shorter series (e.g. Death Note) when random page 2 is sparse
  if (nodes.length < 4 && page > 1) {
    const page1 = await queryAniList<{
      Media?: {
        title?: { english?: string | null; romaji?: string | null };
        characters?: { nodes?: AniListCharacterNode[] };
      };
    }>(SERIES_CHARACTERS_QUERY, { mediaId: filter.mediaId, page: 1, perPage: 30 });

    nodes = (page1.Media?.characters?.nodes ?? []).filter(
      (c) => c.name?.full && c.image?.large && !c.image.large.includes('default.jpg'),
    );
  }

  if (nodes.length < 4) {
    throw new Error(`Insufficient characters returned from AniList for ${filter.id}`);
  }

  const fallbackSeriesTitle =
    data.Media?.title?.english || data.Media?.title?.romaji || filter.labelAr;

  return mapAniListCharactersToQuestions({
    nodes,
    count,
    slugPrefix: `live-${filter.id}`,
    promptAr: `من هي شخصية «${filter.labelAr}» الظاهرة في الصورة؟`,
    seriesLabelAr: filter.labelAr,
    fallbackSeriesTitle,
  });
}

export async function fetchLiveOnePieceVisualQuestions(count = 6): Promise<Question[]> {
  return fetchLiveAnimeSeriesVisualQuestions('one-piece', count);
}

export async function fetchLiveAnimeVisualQuestions(count = 6): Promise<Question[]> {
  return fetchLiveAnimeSeriesVisualQuestions('all', count);
}

// --- 2. FlagCDN + Bundled Countries Dataset (Unlimited Flags & Capitals) ---

export function generateLiveFlagQuestions(count = 6): Question[] {
  const chosen = shuffle(COUNTRIES_DATASET).slice(0, count);

  return chosen.map((country, idx) => {
    const difficulty = DIFFICULTIES_6[idx % DIFFICULTIES_6.length];
    const effect = NON_SILHOUETTE_EFFECTS[idx % NON_SILHOUETTE_EFFECTS.length];
    const sameContinent = COUNTRIES_DATASET.filter(
      (c) => c.continentAr === country.continentAr && c.cca2 !== country.cca2,
    ).map((c) => c.nameAr);
    const pool =
      sameContinent.length >= 3
        ? sameContinent
        : COUNTRIES_DATASET.map((c) => c.nameAr);

    return {
      uid: nextLiveUid(),
      slug: `live-flag-${country.cca2}-${idx}`,
      difficulty,
      mode: 'visual',
      promptAr: 'لأي دولة يعود هذا العَلَم؟',
      answerAr: country.nameAr,
      acceptedAnswers: [country.nameAr],
      choicesAr: pickFourChoices(country.nameAr, pool),
      media: {
        type: 'image',
        src: getFlagCdnUrl(country.cca2),
        altAr: `علم ${country.nameAr}`,
        effect,
        isTransparent: false,
        focusPoint: { x: 50, y: 50 },
      },
      hintsAr: [
        `تقع هذه الدولة في قارة ${country.continentAr}.`,
        `عاصمتها مدينة ${country.capitalAr}.`,
      ],
      source: 'FlagCDN / ISO 3166',
    };
  });
}

export function generateLiveCapitalQuestions(count = 6): Exclude<Question, { mode: 'charades' }>[] {
  const chosen = shuffle(COUNTRIES_DATASET).slice(0, count);
  const allCapitals = COUNTRIES_DATASET.map((c) => c.capitalAr);

  return chosen.map((country, idx) => {
    const difficulty = DIFFICULTIES_6[idx % DIFFICULTIES_6.length];
    return {
      uid: nextLiveUid(),
      slug: `live-capital-${country.cca2}-${idx}`,
      difficulty,
      mode: 'direct',
      promptAr: `ما هي عاصمة ${country.nameAr}؟`,
      answerAr: country.capitalAr,
      acceptedAnswers: [country.capitalAr],
      choicesAr: pickFourChoices(country.capitalAr, allCapitals),
      hintsAr: [
        `تقع في قارة ${country.continentAr}.`,
        `يبدأ اسم العاصمة بحرف «${country.capitalAr.charAt(0)}».`,
      ],
      source: 'ISO 3166 World Capitals',
    };
  });
}

// --- 3. PokéAPI Official Transparent Artwork (True Silhouette Rounds) ---

export interface PokemonEntry {
  id: number;
  nameAr: string;
  nameEn: string;
  typeAr: string;
  hintAr: string;
}

export const POKEMON_SILHOUETTE_ROSTER: readonly PokemonEntry[] = [
  { id: 25, nameAr: 'بيكاتشو', nameEn: 'Pikachu', typeAr: 'كهربائي', hintAr: 'ذيله على شكل صاعقة برق ورفيق آش الأشهر.' },
  { id: 6, nameAr: 'تشاريزارد', nameEn: 'Charizard', typeAr: 'ناري / طائر', hintAr: 'يشبه التنين وتشتعل النار دائماً في طرف ذيله.' },
  { id: 1, nameAr: 'بولباسور', nameEn: 'Bulbasaur', typeAr: 'عشبي / سام', hintAr: 'يحمل بصلة نباتية خضراء فوق ظهره.' },
  { id: 4, nameAr: 'تشارماندر', nameEn: 'Charmander', typeAr: 'ناري', hintAr: 'بوكيمون ناري صغير من ثلاثي البداية في كانتو بذيل مشتعل.' },
  { id: 7, nameAr: 'سكويرتل', nameEn: 'Squirtle', typeAr: 'مائي', hintAr: 'سلحفاة مائية صغيرة من ثلاثي البداية في كانتو.' },
  { id: 3, nameAr: 'فينوسور', nameEn: 'Venusaur', typeAr: 'عشبي / سام', hintAr: 'التطور الأخير لبولباسور بزهرة عملاقة على ظهره.' },
  { id: 9, nameAr: 'بلاستويز', nameEn: 'Blastoise', typeAr: 'مائي', hintAr: 'سلحفاة ضخمة تحمل مدفعَي ماء فوق صدفتها.' },
  { id: 26, nameAr: 'رايتشو', nameEn: 'Raichu', typeAr: 'كهربائي', hintAr: 'تطور بيكاتشو الكهربائي بذيل طويل ينتهي بصاعقة.' },
  { id: 150, nameAr: 'ميوتو', nameEn: 'Mewtwo', typeAr: 'نفسي', hintAr: 'بوكيمون أسطوري من الجيل الأول ذو قدرات ذهنية خارقة.' },
  { id: 151, nameAr: 'ميو', nameEn: 'Mew', typeAr: 'نفسي', hintAr: 'بوكيمون خرافي وردي صغير يطير بذيل طويل ورشيق.' },
  { id: 133, nameAr: 'إيفي', nameEn: 'Eevee', typeAr: 'عادي', hintAr: 'يمتلك أكبر عدد من التطورات المتنوعة في عالم البوكيمون.' },
  { id: 143, nameAr: 'سنورلاكس', nameEn: 'Snorlax', typeAr: 'عادي', hintAr: 'ضخم جداً ويشتهر بالنوم العميق وسدّ الطرقات.' },
  { id: 94, nameAr: 'غينغار', nameEn: 'Gengar', typeAr: 'شبح / سام', hintAr: 'بوكيمون شبح أرجواني بابتسامة عريضة شهيرة.' },
  { id: 39, nameAr: 'جيغليباف', nameEn: 'Jigglypuff', typeAr: 'عادي / جنّي', hintAr: 'بوكيمون وردي مستدير يشتهر بتنويم من حوله.' },
  { id: 52, nameAr: 'مياوث', nameEn: 'Meowth', typeAr: 'عادي', hintAr: 'قط متكلم ينتمي إلى عصابة الرداء الأبيض (تيم روكيت).' },
  { id: 54, nameAr: 'سايداك', nameEn: 'Psyduck', typeAr: 'مائي', hintAr: 'بطة صفراء تمسك رأسها دائماً بسبب الصداع.' },
  { id: 130, nameAr: 'غيارادوس', nameEn: 'Gyarados', typeAr: 'مائي / طائر', hintAr: 'تطور ماغيكارب العملاق الشبيه بتنين البحر.' },
  { id: 149, nameAr: 'دراغونايت', nameEn: 'Dragonite', typeAr: 'تنين / طائر', hintAr: 'تنين برتقالي لطيف الشكل وسريع الطيران من الجيل الأول.' },
  { id: 131, nameAr: 'لابراس', nameEn: 'Lapras', typeAr: 'مائي / جليدي', hintAr: 'بوكيمون بحري لطيف ينقل المسافرين فوق ظهره.' },
  { id: 65, nameAr: 'ألاكازام', nameEn: 'Alakazam', typeAr: 'نفسي', hintAr: 'يمسك ملعقتين بيديه ويتمتع بذكاء خارق.' },
  { id: 59, nameAr: 'أركاناين', nameEn: 'Arcanine', typeAr: 'ناري', hintAr: 'بوكيمون ناري مهيب يشبه النمر السريع.' },
  { id: 68, nameAr: 'ماتشامب', nameEn: 'Machamp', typeAr: 'قتالي', hintAr: 'بوكيمون قتالي قوي يتميز بأربع أذرع عضلية.' },
  { id: 123, nameAr: 'سايذر', nameEn: 'Scyther', typeAr: 'حشري / طائر', hintAr: 'يمتلك نصلين حادين بدلاً من اليدين ويشبه فرس النبي.' },
  { id: 197, nameAr: 'أمبريون', nameEn: 'Umbreon', typeAr: 'ظلامي', hintAr: 'تطور إيفي الليلي ذو الحلقات الصفراء المضيئة.' },
  { id: 249, nameAr: 'لوغيا', nameEn: 'Lugia', typeAr: 'نفسي / طائر', hintAr: 'بوكيمون أسطوري يلقّب بحارس البحار في الجيل الثاني.' },
  { id: 282, nameAr: 'غارديفوار', nameEn: 'Gardevoir', typeAr: 'نفسي / جنّي', hintAr: 'بوكيمون رشيق من الجيل الثالث يحمي مدربه بكل قوته.' },
  { id: 384, nameAr: 'رايكوازا', nameEn: 'Rayquaza', typeAr: 'تنين / طائر', hintAr: 'تنين سماوي أخضر أسطوري يعيش في طبقة الأوزون.' },
  { id: 448, nameAr: 'لوكاريو', nameEn: 'Lucario', typeAr: 'قتالي / فولاذي', hintAr: 'يتقن استشعار الهالة (Aura) من الجيل الرابع.' },
  { id: 658, nameAr: 'غرينينجا', nameEn: 'Greninja', typeAr: 'مائي / ظلامي', hintAr: 'ضفدع نينجا سريع للغاية من الجيل السادس.' },
];

export function getPokemonArtworkUrl(id: number): string {
  return `${POKEAPI_ARTWORK_BASE}/${id}.png`;
}

export function generateLivePokemonSilhouetteQuestions(count = 6): Question[] {
  const chosen = shuffle(POKEMON_SILHOUETTE_ROSTER).slice(0, Math.min(count, POKEMON_SILHOUETTE_ROSTER.length));
  const allNames = POKEMON_SILHOUETTE_ROSTER.map((p) => p.nameAr);

  return chosen.map((poke, idx) => {
    const difficulty = DIFFICULTIES_6[idx % DIFFICULTIES_6.length];
    return {
      uid: nextLiveUid(),
      slug: `live-pokemon-${poke.id}-${idx}`,
      difficulty,
      mode: 'visual',
      promptAr: 'من هو هذا البوكيمون من خلال ظله؟',
      answerAr: poke.nameAr,
      acceptedAnswers: [poke.nameAr, poke.nameEn],
      choicesAr: pickFourChoices(poke.nameAr, allNames),
      media: {
        type: 'image',
        src: getPokemonArtworkUrl(poke.id),
        altAr: `بوكيمون ${poke.nameAr} (${poke.nameEn})`,
        effect: 'silhouette',
        isTransparent: true,
      },
      hintsAr: [`نوعه: ${poke.typeAr}.`, poke.hintAr],
      source: 'PokéAPI Official Artwork',
    };
  });
}
