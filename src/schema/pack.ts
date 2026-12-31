import { z } from 'zod';

export const DifficultySchema = z.union([z.literal(200), z.literal(400), z.literal(600)]);
export type Difficulty = z.infer<typeof DifficultySchema>;

export const QuestionModeSchema = z.enum([
  'direct',
  'multiple_choice',
  'visual',
  'hint_ladder',
  'closest_wins',
  'charades',
]);
export type QuestionMode = z.infer<typeof QuestionModeSchema>;

export const VisualEffectSchema = z.enum(['blur', 'zoom', 'pixelate', 'silhouette', 'none']);
export type VisualEffect = z.infer<typeof VisualEffectSchema>;

export const VideoClipSchema = z
  .object({
    youtubeId: z
      .string()
      .regex(/^[a-zA-Z0-9_-]{11}$/, 'YouTube ID must be an 11-character video identifier'),
    startSeconds: z.number().int().min(0),
    endSeconds: z.number().int().positive(),
  })
  .refine((clip) => clip.endSeconds > clip.startSeconds, {
    message: 'videoClip.endSeconds must be greater than startSeconds',
    path: ['endSeconds'],
  });
export type VideoClip = z.infer<typeof VideoClipSchema>;

export const AudioDialogueSchema = z.object({
  script: z.string().trim().min(4),
  audioUrl: z.string().min(1).optional(),
  speakerHint: z.string().trim().min(1).optional(),
});
export type AudioDialogue = z.infer<typeof AudioDialogueSchema>;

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

const StandardQuestion = z.object({
  uid: z.number().int().positive(),
  slug: z
    .string()
    .min(2)
    .regex(/^[a-z0-9-]+$/, 'Slug must be lowercase alphanumeric with hyphens'),
  difficulty: DifficultySchema,
  mode: QuestionModeSchema.exclude(['charades']),
  letter: z
    .string()
    .trim()
    .regex(/^[ء-غف-يٱ]$/u)
    .optional(),
  promptAr: z.string().min(3),
  answerAr: z.string().min(1),
  acceptedAnswers: z.array(z.string().min(1)).min(1),
  choicesAr: z.tuple([z.string().min(1), z.string().min(1), z.string().min(1), z.string().min(1)]),
  numericAnswer: z.number().finite().optional(),
  numericUnitAr: z.string().min(1).optional(),
  media: QuestionMediaSchema.optional(),
  videoClip: VideoClipSchema.optional(),
  audioDialogue: AudioDialogueSchema.optional(),
  hintsAr: z.tuple([z.string().min(1), z.string().min(1)]),
  source: z.string().min(2),
});

const CharadesQuestion = StandardQuestion.extend({
  mode: z.literal('charades'),
  answerAr: z.string().trim().min(1).max(100),
  hint: z.string().trim().min(1).max(180).optional(),
  categoryLabel: z.string().trim().min(1).max(100).optional(),
  promptAr: z.string().default('ولا كلمة'),
  source: z.string().default('فرّة'),
  choicesAr: z.array(z.string()).default([]),
  acceptedAnswers: z.array(z.string()).default([]),
  hintsAr: z.array(z.string().max(180)).default([]),
  media: z.never().optional(),
  videoClip: z.never().optional(),
  audioDialogue: z.never().optional(),
});

export const QuestionSchema = z
  .discriminatedUnion('mode', [StandardQuestion, CharadesQuestion])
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
  'jordan',
  'geography',
  'anime',
  'gaming',
  'sports',
  'science',
  'general',
  'letters',
  'charades',
]);
export type CategoryGroupId = z.infer<typeof CategoryGroupIdSchema>;

export const LiveSourceSchema = z.enum(['anilist_anime', 'anilist_onepiece', 'flagcdn', 'pokeapi']);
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
  groups: z
    .array(ManifestGroupSchema)
    .length(CategoryGroupIdSchema.options.length)
    .refine((groups) => new Set(groups.map((g) => g.id)).size === groups.length),
  categories: z.array(ManifestCategoryEntrySchema).min(28),
});
export type PackManifest = z.infer<typeof ManifestSchema>;
