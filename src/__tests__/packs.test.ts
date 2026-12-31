import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { CategoryPackSchema, ManifestSchema } from '../schema/pack';
import { normalizeArabicForMatch } from '../utils/arabic';

const publicDir = path.resolve(process.cwd(), 'public');
const manifestPath = path.join(publicDir, 'data', 'manifest.json');

describe('28-Category Content Packs & Zod Schema Validation', () => {
  it('validates manifest.json and all 28 category packs with 400+ unique verified questions', () => {
    expect(fs.existsSync(manifestPath)).toBe(true);
    const manifestRaw = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const manifest = ManifestSchema.parse(manifestRaw);

    expect(manifest.groups).toHaveLength(9);
    expect(manifest.categories.length).toBeGreaterThanOrEqual(28);

    const seenUids = new Set<number>();
    const seenSlugs = new Set<string>();
    let totalQuestions = 0;

    for (const entry of manifest.categories) {
      const packPath = path.join(publicDir, entry.packPath.replace(/^(\.\/|\/)+/, ''));
      expect(fs.existsSync(packPath), `Missing pack file ${packPath}`).toBe(true);

      const packRaw = JSON.parse(fs.readFileSync(packPath, 'utf8'));
      const pack = CategoryPackSchema.parse(packRaw);

      expect(pack.category.id).toBe(entry.id);
      expect(pack.questions.length).toBeGreaterThanOrEqual(15);

      const diffCounts = { 200: 0, 400: 0, 600: 0 };

      for (const q of pack.questions) {
        totalQuestions += 1;
        diffCounts[q.difficulty] += 1;

        expect(seenUids.has(q.uid), `Duplicate uid ${q.uid}`).toBe(false);
        seenUids.add(q.uid);

        expect(seenSlugs.has(q.slug), `Duplicate slug ${q.slug}`).toBe(false);
        seenSlugs.add(q.slug);

        if (entry.groupId === 'letters') {
          expect(q.letter, `Missing letter field in ${q.slug}`).toBeTruthy();
        }
        if (entry.groupId === 'charades') {
          expect(q.mode, `Charades group question must have mode charades: ${q.slug}`).toBe(
            'charades',
          );
        }

        if (q.mode === 'charades') continue;
        const normChoices = q.choicesAr.map((c) => normalizeArabicForMatch(c));
        expect(new Set(normChoices).size, `Choices not distinct in ${q.slug}`).toBe(4);
        expect(
          normChoices.includes(normalizeArabicForMatch(q.answerAr)),
          `Answer missing from choices in ${q.slug}`,
        ).toBe(true);

        if (q.media && !/^https:\/\//i.test(q.media.src)) {
          const localAsset = path.join(publicDir, q.media.src.replace(/^(\.\/|\/)+/, ''));
          expect(fs.existsSync(localAsset), `Missing local asset ${q.media.src}`).toBe(true);
        }
      }

      expect(diffCounts[200]).toBeGreaterThanOrEqual(5);
      expect(diffCounts[200]).toBe(diffCounts[400]);
      expect(diffCounts[400]).toBe(diffCounts[600]);
    }

    expect(totalQuestions).toBeGreaterThanOrEqual(400);
  });
});
