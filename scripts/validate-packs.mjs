import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CategoryPackSchema, ManifestSchema } from '../src/schema/pack.ts';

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

const FORBIDDEN_MUSIC_REGEX =
  /(أغنية|أغاني|موسيقى|مطرب|مطربة|ألحان|ملحن|ألبوم غنائي|(?<!\p{L})مغني(?!\p{L})|(?<!\p{L})مغنية(?!\p{L}))/u;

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
    charades: 0,
  };

  for (const entry of manifest.categories) {
    if (seenCategoryIds.has(entry.id)) {
      errors.push(`Duplicate category id in manifest: ${entry.id}`);
    }
    seenCategoryIds.add(entry.id);

    const artFile = path.join(publicDir, 'assets', 'categories', `${entry.id}.webp`);
    if (!fs.existsSync(artFile) || fs.statSync(artFile).size === 0) {
      errors.push(`Missing or empty category artwork at public/assets/categories/${entry.id}.webp`);
    }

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

    const group = manifest.groups.find((g) => g.id === entry.groupId);
    if (
      entry.groupId !== pack.category.groupId ||
      group?.titleAr !== entry.groupTitleAr ||
      group.titleAr !== pack.category.groupTitleAr
    ) {
      errors.push('Inconsistent group metadata in ' + entry.id);
    }
    if (pack.questions.length < 30) {
      errors.push(`Expected at least 30 questions in ${entry.id}, got ${pack.questions.length}`);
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

      if (entry.groupId === 'letters' && !q.letter) {
        errors.push(`${entry.id}/${q.slug}: letters group question missing required 'letter' field`);
      }

      if (entry.groupId === 'charades' && q.mode !== 'charades') {
        errors.push(`${entry.id}/${q.slug}: charades group question must have mode === 'charades'`);
      }

      if (q.mode !== 'charades') {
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
      }

      // Family-safe zero music guard
      const textToScan = `${q.promptAr} ${q.answerAr} ${q.hintsAr.join(' ')}`;
      const extra = q.mode === 'charades' ? [q.hint, q.categoryLabel] : [];
      const dialogueText = q.audioDialogue
        ? [q.audioDialogue.script, q.audioDialogue.speakerHint ?? '']
        : [];
      if (
        FORBIDDEN_MUSIC_REGEX.test(
          [textToScan, ...extra, ...dialogueText, ...q.choicesAr].join(' '),
        )
      ) {
        errors.push(`${entry.id}/${q.slug}: flagged forbidden music/song term`);
      }

      if (q.videoClip) {
        if (!/^[a-zA-Z0-9_-]{11}$/.test(q.videoClip.youtubeId)) {
          errors.push(`${entry.id}/${q.slug}: invalid videoClip.youtubeId`);
        }
        if (q.videoClip.endSeconds <= q.videoClip.startSeconds) {
          errors.push(`${entry.id}/${q.slug}: videoClip endSeconds must be > startSeconds`);
        }
      }

      if (q.audioDialogue) {
        if (!q.audioDialogue.script || q.audioDialogue.script.trim().length < 4) {
          errors.push(`${entry.id}/${q.slug}: audioDialogue.script is too short`);
        }
        if (q.audioDialogue.audioUrl) {
          validateMediaSrc(
            q.audioDialogue.audioUrl,
            `${entry.id}/${q.slug} audioDialogue.audioUrl`,
            errors,
          );
        }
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
        if (q.media.src.includes('s4.anilist.co') && (q.media.effect === 'silhouette' || q.media.isTransparent)) {
          errors.push(
            `${entry.id}/${q.slug}: AniList portrait must use isTransparent: false and non-silhouette effect`,
          );
        }
      }
    }

    if (
      diffCounts[200] < 10 ||
      diffCounts[200] !== diffCounts[400] ||
      diffCounts[400] !== diffCounts[600]
    ) {
      errors.push(
        `${entry.id}: expected equal difficulty tiers >= 10 each (got 200=${diffCounts[200]}, 400=${diffCounts[400]}, 600=${diffCounts[600]})`,
      );
    }

    for (const tier of [200, 400, 600]) {
      if (diffCounts[tier] !== entry.difficultyCounts[tier])
        errors.push('Incorrect difficulty count in ' + entry.id);
    }
    if (pack.questions.length !== entry.questionCount) {
      errors.push(
        `${entry.id}: manifest questionCount (${entry.questionCount}) != actual (${pack.questions.length})`,
      );
    }
  }

  if (manifest.groups.length !== 10 || manifest.categories.length !== 61 || totalQuestions !== 1845) {
    errors.push(
      `Expected 61 packs / 10 groups / 1,845 total questions, got ${manifest.categories.length} packs / ${manifest.groups.length} groups / ${totalQuestions} questions`,
    );
  }

  const categoryMapPath = path.join(publicDir, 'assets', 'categories', 'category-map.json');
  if (fs.existsSync(categoryMapPath)) {
    errors.push('Temporary public/assets/categories/category-map.json must be removed before ship');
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
