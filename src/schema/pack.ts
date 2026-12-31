import { z } from 'zod';

export const DifficultySchema = z.union([
  z.literal(200),
  z.literal(400),
  z.literal(600),
]);
export type Difficulty = z.infer<typeof DifficultySchema>;

export const QuestionModeSchema = z.enum([
  'direct',
  'multiple_choice',
  'visual',
  'hint_ladder',
  'closest_wins',
]);
export type QuestionMode = z.infer<typeof QuestionModeSchema>;

export const VisualEffectSchema = z.enum([
  'blur',
  'zoom',
  'pixelate',
  'silhouette',
]);
export type VisualEffect = z.infer<typeof VisualEffectSchema>;

export const FocusPointSchema = z.object({
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
});
export type FocusPoint = z.infer<typeof FocusPointSchema>;

export const QuestionMediaSchema = z.object({
  type: z.literal('image'),
  src: z.string().min(1),
  fallbackSrc: z.string().min(1).optional(),
  altAr: z.string().min(1),
  effect: VisualEffectSchema,
  isTransparent: z.boolean().default(false),
  focusPoint: FocusPointSchema.optional(),
});
export type QuestionMedia = z.infer<typeof QuestionMediaSchema>;

export const QuestionSchema = z
  .object({
    uid: z.number().int().positive(),
    slug: z
      .string()
      .min(2)
      .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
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
        message: 'Visual mode question requires media configuration',
        path: ['media'],
      });
    }
    if (q.mode === 'closest_wins' && typeof q.numericAnswer !== 'number') {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'closest_wins mode requires numericAnswer',
        path: ['numericAnswer'],
      });
    }
  });

export type Question = z.infer<typeof QuestionSchema>;

export const CategoryGroupIdSchema = z.enum([
  'islamic',
  'history-geo',
  'sports',
  'anime-gaming',
  'science-tech-cars',
  'family-challenges',
]);
export type CategoryGroupId = z.infer<typeof CategoryGroupIdSchema>;

export const LiveSourceSchema = z.enum([
  'anilist_anime',
  'anilist_onepiece',
  'flagcdn',
  'pokeapi',
]);
export type LiveSource = z.infer<typeof LiveSourceSchema>;

export const CategoryMetaSchema = z.object({
  id: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Category id must be lowercase kebab-case'),
  groupId: CategoryGroupIdSchema,
  groupTitleAr: z.string().min(2),
  titleAr: z.string().min(2),
  descriptionAr: z.string().min(2),
  icon: z.string().min(1),
  accentColor: z.string().min(4),
  isVisual: z.boolean().optional(),
  liveSource: LiveSourceSchema.optional(),
});
export type CategoryMeta = z.infer<typeof CategoryMetaSchema>;

export const CategoryPackSchema = z.object({
  schemaVersion: z.literal(1),
  category: CategoryMetaSchema,
  questions: z.array(QuestionSchema).min(6),
});
export type CategoryPack = z.infer<typeof CategoryPackSchema>;

export const ManifestGroupSchema = z.object({
  id: CategoryGroupIdSchema,
  titleAr: z.string().min(2),
  icon: z.string().min(1),
});
export type ManifestGroup = z.infer<typeof ManifestGroupSchema>;

export const ManifestCategoryEntrySchema = CategoryMetaSchema.extend({
  packPath: z.string().min(1),
  questionCount: z.number().int().positive(),
  difficultyCounts: z.object({
    '200': z.number().int().min(2),
    '400': z.number().int().min(2),
    '600': z.number().int().min(2),
  }),
});
export type ManifestCategoryEntry = z.infer<typeof ManifestCategoryEntrySchema>;

export const ManifestSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.string().min(1),
  groups: z.array(ManifestGroupSchema).length(6),
  categories: z.array(ManifestCategoryEntrySchema).length(28),
});
export type PackManifest = z.infer<typeof ManifestSchema>;
