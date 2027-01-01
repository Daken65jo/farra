import type { MatchStatsReport, TeamColorId } from '../engine';

export const RESULT_CARD_WIDTH = 1080;
export const RESULT_CARD_HEIGHT = 1350;

const TEAM_HEX: Record<TeamColorId, string> = {
  blue: '#5099FF',
  amber: '#FFBC3F',
  emerald: '#24D8A2',
  rose: '#FF7186',
};

interface CardPalette {
  bgTop: string;
  bgBottom: string;
  halo: string;
  panel: string;
  deep: string;
  border: string;
  fg: string;
  muted: string;
  gold: string;
  mint: string;
}

const NIGHT_PALETTE: CardPalette = {
  bgTop: '#0F1A32',
  bgBottom: '#0B1120',
  halo: 'rgba(255, 209, 106, 0.16)',
  panel: '#18243D',
  deep: '#111B30',
  border: '#324260',
  fg: '#F8FAFC',
  muted: '#B8C7DE',
  gold: '#FFD16A',
  mint: '#6EE7BE',
};

const DAY_PALETTE: CardPalette = {
  bgTop: '#FFFFFF',
  bgBottom: '#EDF3FC',
  halo: 'rgba(245, 158, 11, 0.12)',
  panel: '#FFFFFF',
  deep: '#F1F5FB',
  border: '#C6D2E3',
  fg: '#111D32',
  muted: '#425573',
  gold: '#B45309',
  mint: '#047857',
};

function drawRoundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function truncateText(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  let cut = text;
  while (cut.length > 3 && ctx.measureText(cut + '…').width > maxWidth) {
    cut = cut.slice(0, -1);
  }
  return cut + '…';
}

function drawEmblem(ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, palette: CardPalette) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  drawRoundRect(ctx, -radius, -radius, radius * 2, radius * 2, 12);
  ctx.fillStyle = palette.gold;
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.fillStyle = '#0B1120';
  ctx.font = '800 30px "Cairo Variable", "Cairo", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ف', cx, cy + 2);
  ctx.restore();
}

/**
 * Renders a crisp 1080x1350 (4:5) Arabic RTL post-match result card directly on HTML5 Canvas
 * with zero external image or backend dependencies.
 */
export function renderResultCardCanvas(
  report: MatchStatsReport,
  theme: 'night' | 'day' = 'night',
): HTMLCanvasElement {
  const canvas = document.createElement('canvas');
  canvas.width = RESULT_CARD_WIDTH;
  canvas.height = RESULT_CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return canvas;

  const p = theme === 'day' ? DAY_PALETTE : NIGHT_PALETTE;
  const W = RESULT_CARD_WIDTH;
  const H = RESULT_CARD_HEIGHT;
  const PAD = 64;

  // Enable RTL text layout where supported
  if ('direction' in ctx) {
    (ctx as CanvasRenderingContext2D & { direction: CanvasDirection }).direction = 'rtl';
  }

  // 1. Background gradient + subtle studio glow
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, p.bgTop);
  bg.addColorStop(1, p.bgBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W / 2, 180, 40, W / 2, 180, 560);
  glow.addColorStop(0, p.halo);
  glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 620);

  // Subtle decorative outer frame
  drawRoundRect(ctx, 28, 28, W - 56, H - 56, 36);
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // 2. Top Brand Header
  drawEmblem(ctx, W - PAD - 32, 96, 26, p);

  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = p.fg;
  ctx.font = '800 44px "Cairo Variable", "Cairo", sans-serif';
  ctx.fillText('فرّة', W - PAD - 82, 86);

  ctx.fillStyle = p.muted;
  ctx.font = '500 22px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText('نتيجة الجولة الرسمية', W - PAD - 82, 122);

  // Question count pill on left
  const summaryPill = `${report.totalQuestionsResolved} سؤال · ${report.totalSteals} سرقة`;
  ctx.font = '700 22px "IBM Plex Sans Arabic", sans-serif';
  const pillW = Math.min(340, ctx.measureText(summaryPill).width + 44);
  drawRoundRect(ctx, PAD, 74, pillW, 48, 24);
  ctx.fillStyle = p.panel;
  ctx.fill();
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = p.gold;
  ctx.textAlign = 'center';
  ctx.fillText(summaryPill, PAD + pillW / 2, 99);

  // 3. Champion Headline Banner
  const champY = 172;
  drawRoundRect(ctx, PAD, champY, W - PAD * 2, 146, 28);
  ctx.fillStyle = p.panel;
  ctx.fill();
  const champAccent = report.core.champion ? TEAM_HEX[report.core.champion.teamColor] : p.gold;
  ctx.strokeStyle = champAccent;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = p.gold;
  ctx.font = '700 24px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText(
    report.core.isTie ? 'تعادل في الصدارة' : 'الفريق البطل',
    W / 2,
    champY + 42,
  );

  const champTitle = report.core.champion
    ? `مبروك لفريق «${report.core.champion.teamName}»!`
    : 'انتهت الجولة بالتعادل!';
  ctx.fillStyle = p.fg;
  ctx.font = '800 46px "Cairo Variable", "Cairo", sans-serif';
  ctx.fillText(truncateText(ctx, champTitle, W - PAD * 2 - 48), W / 2, champY + 98);

  // 4. Team Podium Cards (2 to 4 teams)
  const podiumY = 344;
  const podiumH = 222;
  const ranked = report.core.teams;
  const gap = 20;
  const cardW = (W - PAD * 2 - gap * (ranked.length - 1)) / ranked.length;

  ranked.forEach((team, idx) => {
    // RTL ordering: rank 1 on the right
    const x = W - PAD - cardW - idx * (cardW + gap);
    const rank = ranked.findIndex((other) => other.score === team.score) + 1;
    const accent = TEAM_HEX[team.teamColor];

    drawRoundRect(ctx, x, podiumY, cardW, podiumH, 24);
    ctx.fillStyle = rank === 1 ? p.panel : p.deep;
    ctx.fill();
    ctx.strokeStyle = rank === 1 ? accent : p.border;
    ctx.lineWidth = rank === 1 ? 3 : 1.5;
    ctx.stroke();

    // Top accent bar
    drawRoundRect(ctx, x + 22, podiumY + 14, cardW - 44, 6, 3);
    ctx.fillStyle = accent;
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = rank === 1 ? p.gold : p.muted;
    ctx.font = '800 24px "Cairo Variable", "Cairo", sans-serif';
    ctx.fillText(rank === 1 ? '★ #1' : `#${rank}`, x + cardW / 2, podiumY + 48);

    ctx.fillStyle = p.fg;
    ctx.font = '800 30px "Cairo Variable", "Cairo", sans-serif';
    ctx.fillText(truncateText(ctx, team.teamName, cardW - 28), x + cardW / 2, podiumY + 92);

    ctx.fillStyle = accent;
    ctx.font = '800 50px "Cairo Variable", "Cairo", sans-serif';
    ctx.fillText(String(team.score), x + cardW / 2, podiumY + 148);

    ctx.fillStyle = p.muted;
    ctx.font = '500 20px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(`${team.correctCount} صح · ${team.accuracyPct}%`, x + cardW / 2, podiumY + 192);
  });

  // 5. Core MVP Spotlight Section
  let cursorY = 594;
  ctx.textAlign = 'right';
  ctx.fillStyle = p.gold;
  ctx.font = '800 28px "Cairo Variable", "Cairo", sans-serif';
  ctx.fillText('نجم المباراة الأساسي', W - PAD, cursorY + 14);
  cursorY += 42;

  const coreBoxH = 170;
  drawRoundRect(ctx, PAD, cursorY, W - PAD * 2, coreBoxH, 24);
  ctx.fillStyle = p.panel;
  ctx.fill();
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  if (report.isHostPlayerMode && report.core.playerMvp) {
    const mvp = report.core.playerMvp;
    const fast = report.core.fastestBuzzer;
    const halfW = (W - PAD * 2) / 2;

    // Right half: Match MVP
    ctx.textAlign = 'right';
    ctx.fillStyle = p.mint;
    ctx.font = '700 22px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('نجم المباراة (Match MVP)', W - PAD - 28, cursorY + 42);

    ctx.fillStyle = p.fg;
    ctx.font = '800 36px "Cairo Variable", "Cairo", sans-serif';
    ctx.fillText(truncateText(ctx, mvp.playerName, halfW - 44), W - PAD - 28, cursorY + 90);

    ctx.fillStyle = p.muted;
    ctx.font = '500 22px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText(
      `فريق ${mvp.teamName} · ${mvp.correctCount} إجابات · ${mvp.points} نقطة`,
      W - PAD - 28,
      cursorY + 134,
    );

    // Left half: Fastest Buzzer (or Top Team)
    if (fast) {
      ctx.beginPath();
      ctx.moveTo(W / 2, cursorY + 26);
      ctx.lineTo(W / 2, cursorY + coreBoxH - 26);
      ctx.strokeStyle = p.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = p.gold;
      ctx.font = '700 22px "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText('أسرع يد بالجرس', W / 2 - 28, cursorY + 42);

      ctx.fillStyle = p.fg;
      ctx.font = '800 34px "Cairo Variable", "Cairo", sans-serif';
      ctx.fillText(truncateText(ctx, fast.playerName, halfW - 44), W / 2 - 28, cursorY + 90);

      ctx.fillStyle = p.muted;
      ctx.font = '700 24px "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText(`${fast.formattedAr} · فريق ${fast.teamName}`, W / 2 - 28, cursorY + 134);
    }
  } else {
    const topCorrect = report.core.topCorrectTeam;
    const champStrongest = report.core.champion?.strongestCategory ?? ranked[0]?.strongestCategory;

    ctx.textAlign = 'right';
    ctx.fillStyle = p.mint;
    ctx.font = '700 22px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('الأكثر إجابات صحيحة', W - PAD - 28, cursorY + 44);

    ctx.fillStyle = p.fg;
    ctx.font = '800 34px "Cairo Variable", "Cairo", sans-serif';
    const topText = topCorrect
      ? `فريق ${topCorrect.teamName} — ${topCorrect.correctCount} إجابات (${topCorrect.accuracyPct}%)`
      : 'جولة سريعة بدون إجابات مسجلة';
    ctx.fillText(truncateText(ctx, topText, W - PAD * 2 - 56), W - PAD - 28, cursorY + 92);

    ctx.fillStyle = p.muted;
    ctx.font = '500 22px "IBM Plex Sans Arabic", sans-serif';
    const strongestLine = champStrongest
      ? `أقوى فئة: ${champStrongest.packTitle} (${champStrongest.points} نقطة)`
      : `أفضل سلسلة متتالية: ${report.longestStreak}`;
    ctx.fillText(truncateText(ctx, strongestLine, W - PAD * 2 - 56), W - PAD - 28, cursorY + 136);
  }

  // 6. Top 3 Dynamic Awards Section
  cursorY += coreBoxH + 38;
  ctx.textAlign = 'right';
  ctx.fillStyle = p.gold;
  ctx.font = '800 28px "Cairo Variable", "Cairo", sans-serif';
  ctx.fillText('ألقاب الجيم الديناميكية', W - PAD, cursorY + 14);
  cursorY += 42;

  const topAwards = report.dynamicAwards.slice(0, 3);
  if (topAwards.length === 0) {
    drawRoundRect(ctx, PAD, cursorY, W - PAD * 2, 110, 22);
    ctx.fillStyle = p.deep;
    ctx.fill();
    ctx.strokeStyle = p.border;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = p.muted;
    ctx.font = '500 24px "IBM Plex Sans Arabic", sans-serif';
    ctx.fillText('جولة سريعة — العبوا جولة كاملة لإشعال ألقاب فرّة!', W / 2, cursorY + 56);
  } else {
    const rowH = 112;
    const rowGap = 16;
    topAwards.forEach((award, i) => {
      const y = cursorY + i * (rowH + rowGap);
      const accent = award.teamColor ? TEAM_HEX[award.teamColor] : p.gold;

      drawRoundRect(ctx, PAD, y, W - PAD * 2, rowH, 22);
      ctx.fillStyle = p.panel;
      ctx.fill();
      ctx.strokeStyle = p.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Right-edge color bar
      drawRoundRect(ctx, W - PAD - 12, y + 16, 6, rowH - 32, 3);
      ctx.fillStyle = accent;
      ctx.fill();

      ctx.textAlign = 'right';
      ctx.fillStyle = p.gold;
      ctx.font = '800 26px "Cairo Variable", "Cairo", sans-serif';
      ctx.fillText(award.titleAr, W - PAD - 32, y + 38);

      ctx.fillStyle = p.muted;
      ctx.font = '500 21px "IBM Plex Sans Arabic", sans-serif';
      ctx.fillText(
        truncateText(ctx, award.detailAr, W - PAD * 2 - 280),
        W - PAD - 32,
        y + 78,
      );

      // Holder pill on left
      ctx.font = '800 24px "Cairo Variable", "Cairo", sans-serif';
      const holderLabel = truncateText(ctx, award.holderName, 220);
      const badgeW = Math.min(250, ctx.measureText(holderLabel).width + 36);
      drawRoundRect(ctx, PAD + 22, y + 30, badgeW, 52, 16);
      ctx.fillStyle = p.deep;
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = p.fg;
      ctx.fillText(holderLabel, PAD + 22 + badgeW / 2, y + 58);
    });
  }

  // 7. Footer
  ctx.beginPath();
  ctx.moveTo(PAD, H - 108);
  ctx.lineTo(W - PAD, H - 108);
  ctx.strokeStyle = p.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.textAlign = 'right';
  ctx.fillStyle = p.muted;
  ctx.font = '600 22px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText('لعبة المسابقات الجماعية العربية — فرّة', W - PAD, H - 68);

  ctx.textAlign = 'left';
  ctx.fillStyle = p.gold;
  ctx.font = '700 22px "IBM Plex Sans Arabic", sans-serif';
  ctx.fillText('daken65jo.github.io/farra', PAD, H - 68);

  return canvas;
}

export async function downloadResultCardPng(
  report: MatchStatsReport,
  theme?: 'night' | 'day',
): Promise<boolean> {
  if (typeof document === 'undefined') return false;
  try {
    if ('fonts' in document && document.fonts?.ready) {
      await document.fonts.ready;
    }
  } catch {
    // Proceed with fallback fonts
  }

  const activeTheme: 'night' | 'day' =
    theme ?? (document.documentElement.dataset.theme === 'day' ? 'day' : 'night');
  const canvas = renderResultCardCanvas(report, activeTheme);

  const triggerDownload = (href: string, revoke?: () => void) => {
    const link = document.createElement('a');
    link.href = href;
    link.download = 'farra-result.png';
    document.body.appendChild(link);
    link.click();
    link.remove();
    if (revoke) {
      window.setTimeout(revoke, 1500);
    }
  };

  if (typeof canvas.toBlob === 'function') {
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((b) => resolve(b), 'image/png'),
    );
    if (blob && typeof URL !== 'undefined' && typeof URL.createObjectURL === 'function') {
      const url = URL.createObjectURL(blob);
      triggerDownload(url, () => URL.revokeObjectURL(url));
      return true;
    }
  }

  const dataUrl = canvas.toDataURL('image/png');
  triggerDownload(dataUrl);
  return true;
}
