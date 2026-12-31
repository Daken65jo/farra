import { describe, expect, it } from 'vitest';
import {
  MAX_CANVAS_DIMENSION_PX,
  clampCanvasDimensions,
  getVisualStageIndex,
  resolveVisualEffect,
} from '../utils/visualEffects';
import { buildYouTubeEmbedUrl } from '../components/MediaWidgets';
import { QuestionSchema } from '../schema/pack';

describe('Visual Trivia Engine Helpers', () => {
  it('enforces Silhouette ONLY when isTransparent === true and falls back to Blur otherwise', () => {
    expect(resolveVisualEffect({ effect: 'silhouette', isTransparent: true })).toBe('silhouette');
    expect(resolveVisualEffect({ effect: 'silhouette', isTransparent: false })).toBe('blur');
    expect(resolveVisualEffect({ effect: 'blur', isTransparent: false })).toBe('blur');
    expect(resolveVisualEffect({ effect: 'zoom', isTransparent: false })).toBe('zoom');
    expect(resolveVisualEffect({ effect: 'pixelate', isTransparent: false })).toBe('pixelate');
    expect(resolveVisualEffect({ effect: 'none', isTransparent: false })).toBe('none');
  });

  it('caps pixelation display canvas dimensions strictly to <= 1000x1000 px', () => {
    const landscape = clampCanvasDimensions(2400, 1200);
    expect(landscape.width).toBeLessThanOrEqual(MAX_CANVAS_DIMENSION_PX);
    expect(landscape.height).toBeLessThanOrEqual(MAX_CANVAS_DIMENSION_PX);
    expect(landscape).toEqual({ width: 1000, height: 500 });

    const portrait = clampCanvasDimensions(1200, 2400);
    expect(portrait).toEqual({ width: 500, height: 1000 });

    const small = clampCanvasDimensions(640, 480);
    expect(small).toEqual({ width: 640, height: 480 });
  });

  it('maps 0/1/2 hints and answer reveal to stages 0..3', () => {
    expect(getVisualStageIndex(0, false)).toBe(0);
    expect(getVisualStageIndex(1, false)).toBe(1);
    expect(getVisualStageIndex(2, false)).toBe(2);
    expect(getVisualStageIndex(0, true)).toBe(3);
  });

  it('builds spoiler-minimized youtube-nocookie embed URLs with exact start/end bounds', () => {
    const url = buildYouTubeEmbedUrl({
      youtubeId: 'MmB9b5njVbA',
      startSeconds: 16,
      endSeconds: 32,
    });
    expect(url).toBe(
      'https://www.youtube-nocookie.com/embed/MmB9b5njVbA?start=16&end=32&rel=0&modestbranding=1&iv_load_policy=3',
    );
  });

  it('validates videoClip, audioDialogue, and visual effect "none" schemas strictly', () => {
    const base = {
      uid: 9991,
      slug: 'schema-media-test',
      difficulty: 200 as const,
      mode: 'direct' as const,
      promptAr: 'ما اسم هذه اللعبة؟',
      answerAr: 'ماينكرافت',
      acceptedAnswers: ['ماينكرافت'],
      choicesAr: ['ماينكرافت', 'تيراريا', 'روكيت ليغ', 'بورتال 2'] as [
        string,
        string,
        string,
        string,
      ],
      hintsAr: ['تلميح أول', 'تلميح ثانٍ'] as [string, string],
      source: 'Test',
    };

    expect(
      QuestionSchema.safeParse({
        ...base,
        mode: 'visual',
        media: {
          type: 'image',
          src: 'https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/library_hero.jpg',
          altAr: 'غلاف اللعبة',
          effect: 'none',
          isTransparent: false,
        },
      }).success,
    ).toBe(true);

    expect(
      QuestionSchema.safeParse({
        ...base,
        videoClip: { youtubeId: 'MmB9b5njVbA', startSeconds: 10, endSeconds: 26 },
      }).success,
    ).toBe(true);

    expect(
      QuestionSchema.safeParse({
        ...base,
        videoClip: { youtubeId: 'MmB9b5njVbA', startSeconds: 30, endSeconds: 20 },
      }).success,
    ).toBe(false);

    expect(
      QuestionSchema.safeParse({
        ...base,
        audioDialogue: {
          script: 'الحقيقة دائماً واحدة مهما اختفت الآثار!',
          speakerHint: 'محقق صغير ذكي',
        },
      }).success,
    ).toBe(true);
  });
});
