import { useEffect, useMemo, useRef, useState } from 'react';
import type { QuestionMedia } from '../schema/pack';
import {
  BLUR_COMPENSATING_SCALES,
  BLUR_LEVELS_PX,
  PIXELATION_GRID_SIZES,
  ZOOM_SCALES,
  clampCanvasDimensions,
  getVisualStageIndex,
  loadDecodedImage,
  resolveVisualEffect,
} from '../utils/visualEffects';

export interface VisualTriviaStageProps {
  media: QuestionMedia;
  hintsRevealed: number; // 0 | 1 | 2
  isRevealed: boolean;
  onLoadingChange?: (loading: boolean) => void;
  onLoadErrorChange?: (failed: boolean) => void;
}

export const EFFECT_LABELS_AR: Record<string, string> = {
  blur: 'تغبيش',
  zoom: 'تكبير',
  pixelate: 'بيكسلة',
  silhouette: 'ظل أسود',
  none: 'غلاف كامل',
};

export function VisualTriviaStage({
  media,
  hintsRevealed,
  isRevealed,
  onLoadingChange,
  onLoadErrorChange,
}: VisualTriviaStageProps) {
  const effectiveEffect = useMemo(() => resolveVisualEffect(media), [media]);
  const stageIndex = getVisualStageIndex(hintsRevealed, isRevealed);

  const [loadedImage, setLoadedImage] = useState<HTMLImageElement | null>(null);
  const [resolvedSrc, setResolvedSrc] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [loadFailed, setLoadFailed] = useState<boolean>(false);
  const [retryCount, setRetryCount] = useState<number>(0);

  const displayCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const onLoadingChangeRef = useRef(onLoadingChange);
  onLoadingChangeRef.current = onLoadingChange;
  const onLoadErrorChangeRef = useRef(onLoadErrorChange);
  onLoadErrorChangeRef.current = onLoadErrorChange;

  // Load image with crossOrigin='anonymous' BEFORE src, referrerPolicy='no-referrer', and await img.decode()
  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setLoadFailed(false);
    setLoadedImage(null);
    onLoadingChangeRef.current?.(true);
    onLoadErrorChangeRef.current?.(false);

    loadDecodedImage(media.src, media.fallbackSrc)
      .then((img) => {
        if (cancelled) return;
        setLoadedImage(img);
        setResolvedSrc(img.src);
        setLoading(false);
        onLoadingChangeRef.current?.(false);
        onLoadErrorChangeRef.current?.(false);
      })
      .catch(() => {
        if (cancelled) return;
        setLoadFailed(true);
        setLoading(false);
        // Never keep timer paused indefinitely on broken media
        onLoadingChangeRef.current?.(false);
        onLoadErrorChangeRef.current?.(true);
      });

    return () => {
      cancelled = true;
    };
  }, [media.src, media.fallbackSrc, retryCount]);

  // Progressive Pixelation via Offscreen Canvas (10x10 -> 20x20 -> 40x40) with display canvas strictly <= 1000x1000
  useEffect(() => {
    if (effectiveEffect !== 'pixelate' || !loadedImage) return;
    const displayCanvas = displayCanvasRef.current;
    if (!displayCanvas) return;

    const { width, height } = clampCanvasDimensions(
      loadedImage.naturalWidth,
      loadedImage.naturalHeight,
    );

    displayCanvas.width = width;
    displayCanvas.height = height;

    const displayCtx = displayCanvas.getContext('2d');
    if (!displayCtx) return;

    displayCtx.clearRect(0, 0, width, height);

    const gridSize = PIXELATION_GRID_SIZES[stageIndex];
    if (gridSize === 0) {
      // Full crisp reveal
      displayCtx.imageSmoothingEnabled = true;
      displayCtx.drawImage(loadedImage, 0, 0, width, height);
      return;
    }

    // Preserve aspect ratio within gridSize x gridSize offscreen canvas (10x10 -> 20x20 -> 40x40)
    const offWidth =
      width >= height ? gridSize : Math.max(1, Math.round((gridSize * width) / height));
    const offHeight =
      height >= width ? gridSize : Math.max(1, Math.round((gridSize * height) / width));

    const offscreen = document.createElement('canvas');
    offscreen.width = offWidth;
    offscreen.height = offHeight;

    const offCtx = offscreen.getContext('2d');
    if (!offCtx) return;
    offCtx.imageSmoothingEnabled = true;
    offCtx.drawImage(loadedImage, 0, 0, offWidth, offHeight);

    displayCtx.imageSmoothingEnabled = false;
    displayCtx.drawImage(offscreen, 0, 0, offWidth, offHeight, 0, 0, width, height);
  }, [effectiveEffect, loadedImage, stageIndex]);

  const imgStyle = useMemo<React.CSSProperties>(() => {
    if (effectiveEffect === 'blur') {
      const blurPx = BLUR_LEVELS_PX[stageIndex];
      const scale = BLUR_COMPENSATING_SCALES[stageIndex];
      return {
        filter: blurPx > 0 ? `blur(${blurPx}px)` : 'none',
        transform: `scale(${scale})`,
        transition: 'transform 320ms ease',
      };
    }

    if (effectiveEffect === 'zoom') {
      const scale = ZOOM_SCALES[stageIndex];
      const fx = media.focusPoint?.x ?? 50;
      const fy = media.focusPoint?.y ?? 50;
      return {
        transformOrigin: `${fx}% ${fy}%`,
        transform: `scale(${scale})`,
        transition: 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1)',
      };
    }

    if (effectiveEffect === 'silhouette') {
      // Only reaches here when media.isTransparent === true (enforced by resolveVisualEffect)
      return {
        filter: isRevealed ? 'none' : 'brightness(0)',
      };
    }

    return {};
  }, [effectiveEffect, stageIndex, media.focusPoint, isRevealed]);

  const alt = isRevealed ? media.altAr : 'صورة التحدي البصري';
  return (
    <figure className="visual" data-transparent={media.isTransparent} data-effect={effectiveEffect}>
      <figcaption data-hidden={!isRevealed}>
        {isRevealed ? 'الصورة الكاملة' : EFFECT_LABELS_AR[effectiveEffect]}
      </figcaption>
      {loading && <p role="status">جارٍ تحميل الصورة…</p>}
      {loadFailed && (
        <div className="stack items-center p-4" role="alert">
          <p>تعذّر تحميل الصورة. تحقق من الاتصال ثم أعد المحاولة.</p>
          <button
            type="button"
            className="btn"
            onClick={() => setRetryCount((n) => n + 1)}
          >
            إعادة المحاولة
          </button>
        </div>
      )}
      {loadedImage &&
        (effectiveEffect === 'pixelate' ? (
          <canvas className="enter" key={stageIndex} ref={displayCanvasRef} aria-label={alt} />
        ) : (
          <img
            className="enter"
            key={isRevealed ? 'clear' : 'hidden'}
            crossOrigin="anonymous"
            referrerPolicy="no-referrer"
            src={resolvedSrc}
            alt={alt}
            draggable={false}
            style={imgStyle}
          />
        ))}
    </figure>
  );
}
