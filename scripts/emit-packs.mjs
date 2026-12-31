import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const packsOutDir = path.join(rootDir, 'public', 'data', 'packs');
const manifestOutPath = path.join(rootDir, 'public', 'data', 'manifest.json');

const GROUPS = [
  { id: 'islamic', titleAr: 'إسلاميات وتراث', icon: 'BookOpen' },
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
  // Keep original 28 packs first so existing UIDs 1..420 remain 100% stable
  const [g12, g34, g56, bAnime1, bAnime2, bGaming, bLetters, bCharadesExtra] = await Promise.all([
    import('./data/group1-2.mjs'),
    import('./data/group3-4.mjs'),
    import('./data/group5-6.mjs'),
    import('./data/batch-b-anime-1.mjs'),
    import('./data/batch-b-anime-2.mjs'),
    import('./data/batch-b-gaming.mjs'),
    import('./data/batch-b-letters.mjs'),
    import('./data/batch-b-charades-extra.mjs'),
  ]);

  const allPacks = [
    ...g12.packs,
    ...g34.packs,
    ...g56.packs,
    ...bAnime1.packs,
    ...bAnime2.packs,
    ...bGaming.packs,
    ...bLetters.packs,
    ...bCharadesExtra.packs,
  ];
  fs.mkdirSync(packsOutDir, { recursive: true });

  let nextUid = 1;
  const manifestCategories = [];

  for (const rawPack of allPacks) {
    const questionsWithUids = rawPack.questions.map((q) => ({
      uid: nextUid++,
      ...q,
    }));

    const packJson = {
      schemaVersion: 1,
      category: rawPack.category,
      questions: questionsWithUids,
    };

    const fileName = `${rawPack.category.id}.json`;
    const filePath = path.join(packsOutDir, fileName);
    fs.writeFileSync(filePath, `${JSON.stringify(packJson, null, 2)}\n`, 'utf8');

    const counts = { '200': 0, '400': 0, '600': 0 };
    for (const q of questionsWithUids) {
      counts[String(q.difficulty)] += 1;
    }

    manifestCategories.push({
      ...rawPack.category,
      packPath: `./data/packs/${fileName}`,
      questionCount: questionsWithUids.length,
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
