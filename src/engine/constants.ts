import type { Difficulty } from '../schema/pack';
import type { GameConfig, PowerUpDefinition, PowerUpId, TeamColorId } from './types';

export interface TeamColorTheme {
  id: TeamColorId;
  nameAr: string;
  hex: string;
  badgeClass: string;
  borderClass: string;
  bgSoftClass: string;
  textClass: string;
}

export const TEAM_COLORS: Record<TeamColorId, TeamColorTheme> = {
  blue: {
    id: 'blue',
    nameAr: 'الأزرق الملكي',
    hex: '#3B82F6',
    badgeClass: 'bg-blue-500 text-white',
    borderClass: 'border-blue-400/70',
    bgSoftClass: 'bg-blue-500/15',
    textClass: 'text-blue-300',
  },
  amber: {
    id: 'amber',
    nameAr: 'الذهبي الكهرماني',
    hex: '#F59E0B',
    badgeClass: 'bg-amber-500 text-slate-950',
    borderClass: 'border-amber-400/70',
    bgSoftClass: 'bg-amber-500/15',
    textClass: 'text-amber-300',
  },
  emerald: {
    id: 'emerald',
    nameAr: 'الأخضر الزمردي',
    hex: '#10B981',
    badgeClass: 'bg-emerald-500 text-slate-950',
    borderClass: 'border-emerald-400/70',
    bgSoftClass: 'bg-emerald-500/15',
    textClass: 'text-emerald-300',
  },
  rose: {
    id: 'rose',
    nameAr: 'المرجاني الوردي',
    hex: '#F43F5E',
    badgeClass: 'bg-rose-500 text-white',
    borderClass: 'border-rose-400/70',
    bgSoftClass: 'bg-rose-500/15',
    textClass: 'text-rose-300',
  },
};

export const TEAM_COLOR_ORDER: readonly TeamColorId[] = ['blue', 'amber', 'emerald', 'rose'];

export const POWER_UP_LIST: readonly PowerUpDefinition[] = [
  {
    id: 'double_points',
    nameAr: 'دبل النقاط (×2)',
    shortDescAr: 'يضاعف نقاط السؤال عند الإجابة الصحيحة (قبل كشف السؤال فقط).',
    timing: 'pre_reveal',
    requiresTarget: false,
    activeTeamOnly: true,
  },
  {
    id: 'the_pit',
    nameAr: 'الحفرة',
    shortDescAr:
      'يخصم من نقاط فريق منافس عند إجابتك الصحيحة، لكنك تخسر 25% مخاطرة إن أخطأت (قبل كشف السؤال فقط).',
    timing: 'pre_reveal',
    requiresTarget: true,
    activeTeamOnly: true,
  },
  {
    id: 'two_shots',
    nameAr: 'جاوب جوابين',
    shortDescAr: 'يمنح الفريق النشط محاولتين للإجابة على نفس السؤال (بعد كشف السؤال).',
    timing: 'post_reveal',
    requiresTarget: false,
    activeTeamOnly: true,
  },
  {
    id: 'phone_friend',
    nameAr: 'اتصال بصديق',
    shortDescAr: 'يوقف المؤقت الرئيسي مؤقتاً ويشغّل مؤقتاً جانبياً لمدة 60 ثانية.',
    timing: 'post_reveal',
    requiresTarget: false,
    activeTeamOnly: true,
  },
  {
    id: 'the_trap',
    nameAr: 'الفخ',
    shortDescAr: 'يمرّر السؤال الصعب إلى فريق منافس تختاره ليجيب عنه بدلاً منك.',
    timing: 'post_reveal',
    requiresTarget: true,
    activeTeamOnly: true,
  },
  {
    id: 'bench',
    nameAr: 'استريح',
    shortDescAr: 'يُجلس أقوى لاعب في الفريق المنافس خارج اللعب لسؤال واحد.',
    timing: 'post_reveal',
    requiresTarget: true,
    activeTeamOnly: true,
  },
  {
    id: 'hint_or_time',
    nameAr: 'تلميح مجاني / تمديد الوقت',
    shortDescAr: 'اكشف تلميحاً دون خصم نقاط أو أضف 30 ثانية للمؤقت.',
    timing: 'post_reveal',
    requiresTarget: false,
    activeTeamOnly: true,
  },
];

export const POWER_UPS_BY_ID: Record<PowerUpId, PowerUpDefinition> = Object.fromEntries(
  POWER_UP_LIST.map((p) => [p.id, p]),
) as Record<PowerUpId, PowerUpDefinition>;

export const DEFAULT_TEAM_POWER_UPS: [PowerUpId, PowerUpId, PowerUpId] = [
  'double_points',
  'the_pit',
  'hint_or_time',
];

export const DEFAULT_GAME_CONFIG: GameConfig = {
  timerPreset: 60,
  stealTimerSec: 10,
  pitMode: 'balanced',
  hatTrickBonus: true,
  hiddenTreasure: true,
  familyMode: false,
};

export const HINT_POINT_MULTIPLIERS: readonly [number, number, number] = [1, 0.67, 0.33];
export const OPTIONAL_CHOICES_MULTIPLIER = 0.5;
export const HAT_TRICK_STREAK = 3;
export const HAT_TRICK_BONUS_POINTS = 100;
export const PHONE_FRIEND_SECONDS = 60;
export const DEFAULT_EXTRA_TIME_SECONDS = 15;
export const POWER_UP_EXTRA_TIME_SECONDS = 30;

export const GRADED_TIMER_SECONDS: Record<Difficulty, number> = {
  200: 45,
  400: 60,
  600: 90,
};

export const requiredCategoryCount = (teamCount: number) => teamCount * 3;

export const BASE_BOARD_TOTAL_POINTS = 14400; // 6 categories * (2*200 + 2*400 + 2*600)
