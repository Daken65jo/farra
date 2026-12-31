import { useMemo } from 'react';
import QRCode from 'qrcode';
import type { CharadesQuestion } from '../engine';
import { revealUrl } from '../utils/charades';

export function CharadesCode({
  question,
  category,
}: {
  question: CharadesQuestion;
  category: string;
}) {
  // Keep the encoded link out of the accessibility tree and text on the shared display.
  const code = useMemo(() => {
    try {
      const url = revealUrl({
        w: question.answerAr,
        c: question.categoryLabel ?? category,
        h: question.hint ?? question.hintsAr[0] ?? '',
      });
      const { modules } = QRCode.create(url, { errorCorrectionLevel: 'M' });
      const { size, data } = modules;
      let path = '';
      for (let i = 0; i < data.length; i++) {
        if (data[i]) path += 'M' + (i % size) + ' ' + Math.floor(i / size) + 'h1v1h-1z';
      }
      return { path, viewBox: '-4 -4 ' + (size + 8) + ' ' + (size + 8) };
    } catch {
      return null;
    }
  }, [question, category]);
  if (!code) return <p role="alert">تعذّر إنشاء الرمز. يمكنك تخطّي السؤال دون منح نقاط.</p>;
  return (
    <svg
      className="charades-code"
      role="img"
      aria-label="رمز الاستعراض السري للاعب"
      viewBox={code.viewBox}
      shapeRendering="crispEdges"
    >
      <rect x="-4" y="-4" width="100%" height="100%" fill="#fff" />
      <path d={code.path} fill="#000" />
    </svg>
  );
}
