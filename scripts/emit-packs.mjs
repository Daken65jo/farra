import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const packsOutDir = path.join(rootDir, 'public', 'data', 'packs');
const manifestOutPath = path.join(rootDir, 'public', 'data', 'manifest.json');

const GROUPS = [
  { id: 'islamic', titleAr: 'إسلاميات وتراث', icon: 'BookOpen' },
  { id: 'jordan', titleAr: 'الأردن', icon: 'Landmark' },
  { id: 'geography', titleAr: 'دول وخرائط وتاريخ', icon: 'Globe' },
  { id: 'anime', titleAr: 'أنمي وكرتون', icon: 'Tv' },
  { id: 'gaming', titleAr: 'ألعاب فيديو', icon: 'Gamepad2' },
  { id: 'sports', titleAr: 'كرة قدم ورياضة', icon: 'Trophy' },
  { id: 'science', titleAr: 'علوم وتقنية وسيارات', icon: 'Cpu' },
  { id: 'general', titleAr: 'معلومات عامة وجلسات عائلية', icon: 'Users' },
  { id: 'letters', titleAr: 'حروف', icon: 'Languages' },
  { id: 'charades', titleAr: 'ولا كلمة', icon: 'Drama' },
];

async function main() {
  const [
    g12,
    g34,
    g56,
    bAnime1,
    bAnime2,
    bGaming,
    bLetters,
    bCharadesExtra,
    cExp1,
    cExp2,
    cExp3,
    cExp4,
    eCovers,
    eClips,
    eSpacetoonAudio,
    fJordan,
    fFlagsAnime,
    fGaming,
  ] = await Promise.all([
    import('./data/group1-2.mjs'),
    import('./data/group3-4.mjs'),
    import('./data/group5-6.mjs'),
    import('./data/batch-b-anime-1.mjs'),
    import('./data/batch-b-anime-2.mjs'),
    import('./data/batch-b-gaming.mjs'),
    import('./data/batch-b-letters.mjs'),
    import('./data/batch-b-charades-extra.mjs'),
    import('./data/batch-c-exp-1.mjs'),
    import('./data/batch-c-exp-2.mjs'),
    import('./data/batch-c-exp-3.mjs'),
    import('./data/batch-c-exp-4.mjs'),
    import('./data/batch-e-game-covers.mjs'),
    import('./data/batch-e-game-clips.mjs'),
    import('./data/batch-e-spacetoon-audio.mjs'),
    import('./data/batch-f-jordan.mjs'),
    import('./data/batch-f-flags-anime.mjs'),
    import('./data/batch-f-gaming.mjs'),
  ]);

  const original28 = [...g12.packs, ...g34.packs, ...g56.packs];
  const batchB24 = [
    ...bAnime1.packs,
    ...bAnime2.packs,
    ...bGaming.packs,
    ...bLetters.packs,
    ...bCharadesExtra.packs,
  ];
  const expansionMap = {
    ...cExp1.expansions,
    ...cExp2.expansions,
    ...cExp3.expansions,
    ...cExp4.expansions,
  };

  // Strict UID preservation so saved player Bitset history NEVER shifts:
  // - Pass 1: Original 28 packs' first 15 questions keep exact UIDs 1..420
  // - Pass 2: Batch B's 24 packs' 30 questions keep exact UIDs 421..1140
  // - Pass 3: Batch C's 420 expansion questions receive UIDs 1141..1560 and append to original 28 packs
  // - Pass 4 (Batch E):
  //     * Pack 53 (game-covers, 30 questions) -> UIDs 1561..1590
  //     * Pack 54 (game-clips, 30 questions) -> UIDs 1591..1620
  //     * spacetoon-classics +15 spoken-dialogue audio questions -> UIDs 1621..1635
  let nextUid = 1;

  const builtOriginal28 = original28.map((rawPack) => ({
    category: rawPack.category,
    questions: rawPack.questions.map((q) => ({ uid: nextUid++, ...q })),
  }));

  const builtBatchB24 = batchB24.map((rawPack) => ({
    category: rawPack.category,
    questions: rawPack.questions.map((q) => ({ uid: nextUid++, ...q })),
  }));

  for (const pack of builtOriginal28) {
    const extra = expansionMap[pack.category.id];
    if (!Array.isArray(extra) || extra.length !== 15) {
      throw new Error(
        `Missing or invalid Batch C 15-question expansion for original pack "${pack.category.id}" (got ${extra?.length ?? 0})`,
      );
    }
    const extraWithUids = extra.map((q) => ({ uid: nextUid++, ...q }));
    pack.questions.push(...extraWithUids);
  }

  const builtBatchE2 = [eCovers.gameCoversPack, eClips.gameClipsPack].map((rawPack) => ({
    category: rawPack.category,
    questions: rawPack.questions.map((q) => ({ uid: nextUid++, ...q })),
  }));

  const spacetoonPack = builtOriginal28.find((p) => p.category.id === 'spacetoon-classics');
  if (!spacetoonPack) {
    throw new Error('Could not find spacetoon-classics pack for Batch E audio expansion');
  }
  if (
    !Array.isArray(eSpacetoonAudio.spacetoonAudioExpansion) ||
    eSpacetoonAudio.spacetoonAudioExpansion.length !== 15
  ) {
    throw new Error('Batch E spacetoonAudioExpansion must contain exactly 15 questions');
  }
  spacetoonPack.questions.push(
    ...eSpacetoonAudio.spacetoonAudioExpansion.map((q) => ({ uid: nextUid++, ...q })),
  );

  // - Pass 5 (Batch F): 7 brand-new 30-question packs -> UIDs 1636..1845
  const builtBatchF7 = [...fJordan.packs, ...fFlagsAnime.packs, ...fGaming.packs].map(
    (rawPack) => ({
      category: rawPack.category,
      questions: rawPack.questions.map((q) => ({ uid: nextUid++, ...q })),
    }),
  );

  const allPacks = [...builtOriginal28, ...builtBatchB24, ...builtBatchE2, ...builtBatchF7];
  fs.mkdirSync(packsOutDir, { recursive: true });

  const manifestCategories = [];

  for (const pack of allPacks) {
    const packJson = {
      schemaVersion: 1,
      category: pack.category,
      questions: pack.questions,
    };

    const fileName = `${pack.category.id}.json`;
    const filePath = path.join(packsOutDir, fileName);
    fs.writeFileSync(filePath, `${JSON.stringify(packJson, null, 2)}\n`, 'utf8');

    const counts = { '200': 0, '400': 0, '600': 0 };
    for (const q of pack.questions) {
      counts[String(q.difficulty)] += 1;
    }

    manifestCategories.push({
      ...pack.category,
      packPath: `./data/packs/${fileName}`,
      questionCount: pack.questions.length,
      difficultyCounts: counts,
    });
  }

  const manifest = {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    groups: GROUPS,
    categories: manifestCategories,
  };

  fs.writeFileSync(manifestOutPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  console.log(
    `Emitted ${manifestCategories.length} packs and ${nextUid - 1} total questions to public/data/.`,
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
