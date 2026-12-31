import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const packsOutDir = path.join(rootDir, 'public', 'data', 'packs');
const manifestOutPath = path.join(rootDir, 'public', 'data', 'manifest.json');

const GROUPS = [
  { id: 'islamic', titleAr: 'إسلاميات وتراث', icon: 'BookOpen' },
  { id: 'history-geo', titleAr: 'تاريخ وجغرافيا وعالم', icon: 'Globe' },
  { id: 'sports', titleAr: 'كرة القدم والرياضة', icon: 'Trophy' },
  { id: 'anime-gaming', titleAr: 'الأنمي وألعاب الفيديو', icon: 'Gamepad2' },
  { id: 'science-tech-cars', titleAr: 'علوم وتقنية وسيارات', icon: 'Cpu' },
  { id: 'family-challenges', titleAr: 'جلسات عائلية وتحديات', icon: 'Users' },
];

async function main() {
  const [g12, g34, g56] = await Promise.all([
    import('./data/group1-2.mjs'),
    import('./data/group3-4.mjs'),
    import('./data/group5-6.mjs'),
  ]);

  const allPacks = [...g12.packs, ...g34.packs, ...g56.packs];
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
