import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { z } from 'zod';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const manifestPath = path.join(publicDir, 'data', 'manifest.json');

const AR_DIACRITICS = /[\u064B-\u065F\u0670\u0640]/g;
function normalizeArabic(input) {
  return String(input || '')
    .replace(/[\u0660-\u0669]/g, (ch) => String(ch.charCodeAt(0) - 0x0660))
    .replace(/[\u06F0-\u06F9]/g, (ch) => String(ch.charCodeAt(0) - 0x06f0))
    .replace(AR_DIACRITICS, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/[.,،؛؟?!:;'"`~()[\]{}<>«»\-_—–/\\|+*=^%$#@!]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

const DifficultySchema = z.union([z.literal(200), z.literal(400), z.literal(600)]);
const QuestionModeSchema = z.enum([
  'direct',
  'multiple_choice',
  'visual',
  'hint_ladder',
  'closest_wins',
]);
const VisualEffectSchema = z.enum(['blur', 'zoom', 'pixelate', 'silhouette']);

const QuestionMediaSchema = z.object({
  type: z.literal('image'),
  src: z.string().min(1),
  fallbackSrc: z.string().min(1).optional(),
  altAr: z.string().min(1),
  effect: VisualEffectSchema,
  isTransparent: z.boolean().default(false),
  focusPoint: z
    .object({
      x: z.number().min(0).max(100),
      y: z.number().min(0).max(100),
    })
    .optional(),
});

const QuestionSchema = z
  .object({
    uid: z.number().int().positive(),
    slug: z
      .string()
      .min(2)
      .regex(/^[a-z0-9-]+$/),
    difficulty: DifficultySchema,
    mode: QuestionModeSchema,
    promptAr: z.string().min(3),
    answerAr: z.string().min(1),
    acceptedAnswers: z.array(z.string().min(1)).min(1),
    choicesAr: z.tuple([
      z.string().min(1),
      z.string().min(1),
      z.string().min(1),
      z.string().min(1),
    ]),
    numericAnswer: z.number().finite().optional(),
    numericUnitAr: z.string().min(1).optional(),
    media: QuestionMediaSchema.optional(),
    hintsAr: z.tuple([z.string().min(1), z.string().min(1)]),
    source: z.string().min(2),
  })
  .superRefine((q, ctx) => {
    if (q.mode === 'visual' && !q.media) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Visual question missing media object',
        path: ['media'],
      });
    }
    if (q.mode === 'closest_wins' && typeof q.numericAnswer !== 'number') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'closest_wins question missing numericAnswer',
        path: ['numericAnswer'],
      });
    }
  });

const CategoryGroupIdSchema = z.enum([
  'islamic',
  'history-geo',
  'sports',
  'anime-gaming',
  'science-tech-cars',
  'family-challenges',
]);

const CategoryMetaSchema = z.object({
  id: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/),
  groupId: CategoryGroupIdSchema,
  groupTitleAr: z.string().min(2),
  titleAr: z.string().min(2),
  descriptionAr: z.string().min(2),
  icon: z.string().min(1),
  accentColor: z.string().min(4),
  isVisual: z.boolean().optional(),
  liveSource: z.enum(['anilist_anime', 'anilist_onepiece', 'flagcdn', 'pokeapi']).optional(),
});

const CategoryPackSchema = z.object({
  schemaVersion: z.literal(1),
  category: CategoryMetaSchema,
  questions: z.array(QuestionSchema).min(12),
});

const ManifestSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string().min(1),
  groups: z
    .array(
      z.object({
        id: CategoryGroupIdSchema,
        titleAr: z.string().min(2),
        icon: z.string().min(1),
      }),
    )
    .length(6),
  categories: z
    .array(
      CategoryMetaSchema.extend({
        packPath: z.string().min(1),
        questionCount: z.number().int().min(12),
        difficultyCounts: z.object({
          '200': z.number().int().min(4),
          '400': z.number().int().min(4),
          '600': z.number().int().min(4),
        }),
      }),
    )
    .length(28),
});

const FORBIDDEN_MUSIC_REGEX = /(أغنية|أغاني|موسيقى|مطرب|مطربة|مغني|مغنية|ألحان|ملحن|ألبوم غنائي)/;

function validateMediaSrc(src, label, errors) {
  if (/^https:\/\//i.test(src)) {
    try {
      new URL(src);
    } catch {
      errors.push(`${label}: invalid HTTPS URL "${src}"`);
    }
    return;
  }

  const relative = src.replace(/^(\.\/|\/)+/, '');
  const resolved = path.join(publicDir, relative);
  if (!fs.existsSync(resolved)) {
    errors.push(`${label}: local asset missing at public/${relative}`);
  }
}

function main() {
  const errors = [];

  if (!fs.existsSync(manifestPath)) {
    console.error(`Missing manifest at ${manifestPath}`);
    process.exit(1);
  }

  const rawManifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  const manifestRes = ManifestSchema.safeParse(rawManifest);
  if (!manifestRes.success) {
    console.error('Manifest Zod validation failed:', manifestRes.error.format());
    process.exit(1);
  }

  const manifest = manifestRes.data;
  const seenUids = new Set();
  const seenSlugs = new Set();
  const seenCategoryIds = new Set();
  let totalQuestions = 0;
  const modeCounts = {
    direct: 0,
    multiple_choice: 0,
    visual: 0,
    hint_ladder: 0,
    closest_wins: 0,
  };

  for (const entry of manifest.categories) {
    if (seenCategoryIds.has(entry.id)) {
      errors.push(`Duplicate category id in manifest: ${entry.id}`);
    }
    seenCategoryIds.add(entry.id);

    const packFile = path.join(publicDir, entry.packPath.replace(/^(\.\/|\/)+/, ''));
    if (!fs.existsSync(packFile)) {
      errors.push(`Missing pack file for ${entry.id}: ${packFile}`);
      continue;
    }

    const rawPack = JSON.parse(fs.readFileSync(packFile, 'utf8'));
    const packRes = CategoryPackSchema.safeParse(rawPack);
    if (!packRes.success) {
      errors.push(`Zod error in ${entry.id}: ${JSON.stringify(packRes.error.issues)}`);
      continue;
    }

    const pack = packRes.data;
    if (pack.category.id !== entry.id) {
      errors.push(`Category id mismatch in ${entry.id}: got ${pack.category.id}`);
    }

    const diffCounts = { 200: 0, 400: 0, 600: 0 };

    for (const q of pack.questions) {
      totalQuestions += 1;
      diffCounts[q.difficulty] += 1;
      modeCounts[q.mode] += 1;

      if (seenUids.has(q.uid)) {
        errors.push(`Duplicate uid ${q.uid} in ${entry.id} (${q.slug})`);
      }
      seenUids.add(q.uid);

      if (seenSlugs.has(q.slug)) {
        errors.push(`Duplicate slug "${q.slug}" in ${entry.id}`);
      }
      seenSlugs.add(q.slug);

      // Choices must be 4 distinct normalized entries and contain the answer
      const normChoices = q.choicesAr.map((c) => normalizeArabic(c));
      if (new Set(normChoices).size !== 4) {
        errors.push(`${entry.id}/${q.slug}: choicesAr does not have 4 distinct choices`);
      }

      const normAnswer = normalizeArabic(q.answerAr);
      if (!normChoices.includes(normAnswer)) {
        errors.push(
          `${entry.id}/${q.slug}: answerAr "${q.answerAr}" not found in choicesAr ${JSON.stringify(q.choicesAr)}`,
        );
      }

      // Family-safe zero music guard
      const textToScan = `${q.promptAr} ${q.answerAr} ${q.hintsAr.join(' ')}`;
      if (FORBIDDEN_MUSIC_REGEX.test(textToScan)) {
        errors.push(`${entry.id}/${q.slug}: flagged forbidden music/song term`);
      }

      // Validate media URLs / local files
      if (q.media) {
        validateMediaSrc(q.media.src, `${entry.id}/${q.slug} media.src`, errors);
        if (q.media.fallbackSrc) {
          validateMediaSrc(q.media.fallbackSrc, `${entry.id}/${q.slug} media.fallbackSrc`, errors);
        }
        if (q.media.effect === 'silhouette' && q.media.isTransparent !== true) {
          errors.push(
            `${entry.id}/${q.slug}: silhouette effect declared without isTransparent: true`,
          );
        }
      }
    }

    if (diffCounts[200] !== diffCounts[400] || diffCounts[400] !== diffCounts[600]) {
      errors.push(
        `${entry.id}: unbalanced difficulties (200=${diffCounts[200]}, 400=${diffCounts[400]}, 600=${diffCounts[600]})`,
      );
    }

    if (pack.questions.length !== entry.questionCount) {
      errors.push(
        `${entry.id}: manifest questionCount (${entry.questionCount}) != actual (${pack.questions.length})`,
      );
    }
  }

  if (errors.length > 0) {
    console.error(`Pack validation FAILED with ${errors.length} error(s):`);
    for (const err of errors.slice(0, 40)) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  console.log(
    `OK: Validated ${manifest.categories.length} packs across ${manifest.groups.length} groups — ${totalQuestions} verified questions (0 duplicate UIDs, balanced 200/400/600).`,
  );
  console.log('Question modes breakdown:', JSON.stringify(modeCounts));
}

main();
