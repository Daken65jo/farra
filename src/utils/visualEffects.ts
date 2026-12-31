import type { Question, QuestionMedia, VisualEffect } from '../schema/pack';
import { resolvePublicAssetUrl } from './assets';

export const BLUR_LEVELS_PX = [20, 10, 4, 0] as const;
export const BLUR_COMPENSATING_SCALES = [1.14, 1.08, 1.04, 1.0] as const;
export const ZOOM_SCALES = [4.2, 2.3, 1.45, 1.0] as const;
export const PIXELATION_GRID_SIZES = [10, 20, 40, 0] as const; // 0 = full clarity
export const MAX_CANVAS_DIMENSION_PX = 1000; // Strict <= 1000x1000 cap (iOS Safari 16.77 MP limit)

/**
 * Resolves the effective visual trivia filter.
 * CRITICAL RULE: Silhouette (`filter: brightness(0)`) is ONLY allowed when `media.isTransparent === true`.
 * If `isTransparent !== true`, it MUST automatically fall back to `'blur'` so it never renders a solid black box.
 */
export function resolveVisualEffect(media: Pick<QuestionMedia, 'effect' | 'isTransparent'>): VisualEffect {
  if (media.effect === 'silhouette' && media.isTransparent !== true) {
    return 'blur';
  }
  return media.effect;
}

/**
 * Maps (hintsRevealed: 0 | 1 | 2, isRevealed: boolean) to stage index 0..3.
 * 0 -> 0 hints (100% points)
 * 1 -> 1 hint (67% points)
 * 2 -> 2 hints (33% points)
 * 3 -> answer revealed (clear image)
 */
export function getVisualStageIndex(hintsRevealed: number, isRevealed: boolean): 0 | 1 | 2 | 3 {
  if (isRevealed) return 3;
  if (hintsRevealed <= 0) return 0;
  if (hintsRevealed === 1) return 1;
  return 2;
}

export function clampCanvasDimensions(
  naturalWidth: number,
  naturalHeight: number,
  maxDim = MAX_CANVAS_DIMENSION_PX,
): { width: number; height: number } {
  const w = Math.max(1, Math.round(naturalWidth || 640));
  const h = Math.max(1, Math.round(naturalHeight || 480));
  if (w <= maxDim && h <= maxDim) {
    return { width: w, height: h };
  }
  const ratio = Math.min(maxDim / w, maxDim / h);
  return {
    width: Math.max(1, Math.round(w * ratio)),
    height: Math.max(1, Math.round(h * ratio)),
  };
}

/**
 * Loads an image with `crossOrigin = 'anonymous'` ALWAYS set BEFORE `src`,
 * `referrerPolicy = 'no-referrer'`, and awaits `img.decode()` before resolving.
 */
export async function loadDecodedImage(
  src: string,
  fallbackSrc?: string,
): Promise<HTMLImageElement> {
  const tryLoad = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.referrerPolicy = 'no-referrer';

      img.onload = () => {
        if (typeof img.decode === 'function') {
          img
            .decode()
            .then(() => resolve(img))
            .catch(() => resolve(img));
        } else {
          resolve(img);
        }
      };

      img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
      img.src = resolvePublicAssetUrl(url);
    });

  try {
    return await tryLoad(src);
  } catch (err) {
    if (fallbackSrc && fallbackSrc !== src) {
      return await tryLoad(fallbackSrc);
    }
    throw err;
  }
}

/**
 * Prefetches images for the 6 selected match categories at match start.
 * Always configures `crossOrigin = 'anonymous'` BEFORE `src` and `referrerPolicy = 'no-referrer'`.
 */
export function prefetchCategoryMedia(questions: readonly Question[]): void {
  if (typeof Image === 'undefined') return;

  const seen = new Set<string>();
  for (const q of questions) {
    if (!q.media?.src) continue;
    const resolved = resolvePublicAssetUrl(q.media.src);
    if (seen.has(resolved)) continue;
    seen.add(resolved);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.referrerPolicy = 'no-referrer';
    img.decoding = 'async';
    img.src = resolved;
  }
}
