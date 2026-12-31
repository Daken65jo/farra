import { describe, expect, it } from 'vitest';
import {
  MAX_CANVAS_DIMENSION_PX,
  clampCanvasDimensions,
  getVisualStageIndex,
  resolveVisualEffect,
} from '../utils/visualEffects';

describe('Visual Trivia Engine Helpers', () => {
  it('enforces Silhouette ONLY when isTransparent === true and falls back to Blur otherwise', () => {
    expect(resolveVisualEffect({ effect: 'silhouette', isTransparent: true })).toBe('silhouette');
    expect(resolveVisualEffect({ effect: 'silhouette', isTransparent: false })).toBe('blur');
    expect(resolveVisualEffect({ effect: 'blur', isTransparent: false })).toBe('blur');
    expect(resolveVisualEffect({ effect: 'zoom', isTransparent: false })).toBe('zoom');
    expect(resolveVisualEffect({ effect: 'pixelate', isTransparent: false })).toBe('pixelate');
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
});
