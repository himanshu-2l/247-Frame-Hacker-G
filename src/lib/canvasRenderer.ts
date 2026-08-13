import QRCode from 'qrcode';
import type { CardFormat, ImageAdjustments, SmartCropRect, ThemeConfig, UserData } from '../types';

interface RenderProps {
  canvas: HTMLCanvasElement;
  imageElement: HTMLImageElement | null;
  cropRect: SmartCropRect;
  adjustments: ImageAdjustments;
  theme: ThemeConfig;
  format: CardFormat;
  userData: UserData;
}

// Image cache for theme background illustrations
const themeImageCache = new Map<string, HTMLImageElement>();

function loadThemeImage(src: string): Promise<HTMLImageElement | null> {
  if (themeImageCache.has(src)) {
    return Promise.resolve(themeImageCache.get(src)!);
  }

  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      themeImageCache.set(src, img);
      resolve(img);
    };
    img.onerror = () => {
      resolve(null);
    };
    img.src = src;
  });
}

// ── Helpers ─────────────────────────────────────────────────────────────────

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCroppedImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  slotX: number, slotY: number, slotW: number, slotH: number,
  crop: SmartCropRect, adj: ImageAdjustments
) {
  const iw = img.naturalWidth || img.width;
  const ih = img.naturalHeight || img.height;
  const base = Math.max(slotW / iw, slotH / ih);
  const scale = base * (adj.zoom || 1);
  const dw = iw * scale;
  const dh = ih * scale;
  const dx = slotX + slotW / 2 - crop.x * dw + (adj.offsetX || 0);
  const dy = slotY + slotH / 2 - crop.y * dh + (adj.offsetY || 0);
  ctx.drawImage(img, dx, dy, dw, dh);
}

function drawPalm(ctx: CanvasRenderingContext2D, x: number, y: number, scale: number, color: string) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  ctx.fillStyle = color;

  // Trunk
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.bezierCurveTo(10, 80, 5, 40, 12, 0);
  ctx.bezierCurveTo(18, 40, 15, 80, 8, 120);
  ctx.fill();

  // Fronds
  const fronds = [
    [-50, -55, -80, -25], [-30, -75, -55, -55], [-5, -85, -20, -65],
    [30, -75, 55, -50], [55, -55, 80, -20]
  ];
  fronds.forEach(([cx, cy, ex, ey]) => {
    ctx.beginPath();
    ctx.moveTo(10, 5);
    ctx.quadraticCurveTo(10 + cx, cy, 10 + ex, ey);
    ctx.quadraticCurveTo(10 + cx * 0.7, cy + 8, 12, 8);
    ctx.fill();
  });
  ctx.restore();
}

function drawDottedCircle(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number, r: number, color: string, dashLen = 12, gapLen = 8
) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.setLineDash([dashLen, gapLen]);
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

function drawWaves(ctx: CanvasRenderingContext2D, w: number, yBase: number, color: string) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, yBase);
  for (let x = 0; x <= w; x += 15) {
    ctx.lineTo(x, yBase + Math.sin(x * 0.025) * 18);
  }
  ctx.lineTo(w, yBase + 100);
  ctx.lineTo(0, yBase + 100);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// ── Main Renderer ────────────────────────────────────────────────────────────

export async function renderToCanvas(props: RenderProps): Promise<void> {
  const { canvas, imageElement, cropRect, adjustments, theme, format, userData } = props;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { colors } = theme;

  // Load generated theme background artwork
  const bgImg = await loadThemeImage(theme.bgImage);

  if (format === 'id-card') {
    // ────────────────────────────────────────────────────────────────────────
    // FORMAT B — Builder ID Card 1200 × 630
    // ────────────────────────────────────────────────────────────────────────
    canvas.width  = 1200;
    canvas.height = 630;

    // 1. Canvas Background: Render theme generated image artwork if loaded, else fallback gradient
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, 1200, 630);
      // Dark overlay blend to maintain text readability
      ctx.fillStyle = 'rgba(10, 20, 15, 0.4)';
      ctx.fillRect(0, 0, 1200, 630);
    } else {
      const bgGradient = ctx.createLinearGradient(0, 0, 1200, 630);
      bgGradient.addColorStop(0, colors.cardBgGradient[0]);
      bgGradient.addColorStop(1, colors.cardBgGradient[1]);
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, 1200, 630);
    }

    // Subtle grid overlay
    ctx.save();
    ctx.strokeStyle = `${colors.secondary}15`;
    ctx.lineWidth = 1;
    for (let x = 0; x < 1200; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 630); ctx.stroke(); }
    for (let y = 0; y < 630; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1200, y); ctx.stroke(); }
    ctx.restore();

    // Palm silhouettes in background corners
    drawPalm(ctx, 30, 510, 0.9, `${colors.primary}33`);
    drawPalm(ctx, 1170, 510, 0.9, `${colors.accent}33`);

    // Wave accent bands at bottom
    drawWaves(ctx, 1200, 578, `${colors.dark}CC`);
    drawWaves(ctx, 1200, 595, `${colors.accent}44`);

    // 2. Card Body
    const cardX = 56, cardY = 48, cardW = 1088, cardH = 534;
    roundedRect(ctx, cardX, cardY, cardW, cardH, 8);
    ctx.fillStyle = theme.id === 'sunset' ? '#F5F0E0' : colors.light;
    ctx.fill();
    ctx.strokeStyle = colors.dark;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // Top Header Strip on card
    ctx.fillStyle = colors.secondary;
    ctx.fillRect(cardX, cardY, cardW, 52);
    ctx.fillStyle = colors.dark;
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText('HACKER HOUSE GOA 2026  •  28–31 OCT  •  GOA, INDIA  •  BY 2:47 PM STUDIO', cardX + 20, cardY + 34);

    // BUILDER PASS badge top-right of card
    roundedRect(ctx, cardX + cardW - 180, cardY + 12, 165, 30, 16);
    ctx.fillStyle = colors.badgeBg;
    ctx.fill();
    ctx.fillStyle = colors.badgeText;
    ctx.font = 'bold 12px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ BUILDER PASS ✦', cardX + cardW - 97, cardY + 31);

    // 3. Photo slot (left)
    const photoX = cardX + 28;
    const photoY = cardY + 70;
    const photoW = 340;
    const photoH = 440;

    if (imageElement) {
      roundedRect(ctx, photoX, photoY, photoW, photoH, 6);
      ctx.fillStyle = colors.dark;
      ctx.fill();
      ctx.save();
      roundedRect(ctx, photoX, photoY, photoW, photoH, 6);
      ctx.clip();
      drawCroppedImage(ctx, imageElement, photoX, photoY, photoW, photoH, cropRect, adjustments);
      ctx.restore();
    } else {
      roundedRect(ctx, photoX, photoY, photoW, photoH, 6);
      ctx.fillStyle = colors.dark;
      ctx.fill();
      ctx.fillStyle = colors.secondary;
      ctx.font = 'bold 16px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('📸 UPLOAD PHOTO', photoX + photoW / 2, photoY + photoH / 2);
    }

    // Photo border
    roundedRect(ctx, photoX, photoY, photoW, photoH, 6);
    ctx.strokeStyle = colors.dark;
    ctx.lineWidth = 3;
    ctx.stroke();

    // AI face detected badge
    if (cropRect.faceDetected) {
      ctx.fillStyle = colors.dark;
      roundedRect(ctx, photoX + 8, photoY + 8, 155, 28, 6);
      ctx.fill();
      ctx.fillStyle = colors.secondary;
      ctx.font = 'bold 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'left';
      ctx.fillText('✦ AI FACE CENTERED', photoX + 16, photoY + 26);
    }

    // 4. Right-side text content
    const tx = cardX + 400;

    ctx.textAlign = 'left';
    ctx.font = 'bold 11px "JetBrains Mono", monospace';
    ctx.fillStyle = colors.primary;
    ctx.fillText('BUILDER NAME', tx, cardY + 94);

    ctx.fillStyle = colors.dark;
    const name = userData.name.trim() || 'GOA HACKER';
    ctx.font = `900 ${name.length > 14 ? 46 : 52}px Outfit, sans-serif`;
    ctx.fillText(name, tx, cardY + 154);

    // Builder title
    const title = userData.builderTitle || 'The Full-Stack Feni Master';
    ctx.fillStyle = colors.accent;
    ctx.font = 'italic 600 22px "Space Grotesk", sans-serif';
    ctx.fillText(`"${title}"`, tx, cardY + 194);

    // Stack / Role tags
    const stackTags = (userData.stack.trim() || 'Full-Stack Dev').split(/[,/]+/).map(s => s.trim()).slice(0, 3);
    let tagX = tx;
    const tagY = cardY + 234;

    stackTags.forEach((tag) => {
      ctx.font = '700 13px "JetBrains Mono", monospace';
      const pillW = ctx.measureText(tag).width + 24;

      roundedRect(ctx, tagX, tagY, pillW, 32, 16);
      ctx.fillStyle = colors.dark;
      ctx.fill();
      ctx.fillStyle = colors.secondary;
      ctx.fillText(tag, tagX + 12, tagY + 20);

      tagX += pillW + 10;
    });

    // Divider
    ctx.strokeStyle = colors.dark;
    ctx.lineWidth = 1.5;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(tx, cardY + 284);
    ctx.lineTo(cardX + cardW - 28, cardY + 284);
    ctx.stroke();
    ctx.setLineDash([]);

    // Event info row
    ctx.fillStyle = colors.dark;
    ctx.font = '600 14px Inter, sans-serif';
    ctx.fillText('📍 GOA, INDIA  ·  🗓️ 28–31 OCT 2026  ·  hhgoa.com', tx, cardY + 312);

    // Watermark
    ctx.fillStyle = `${colors.dark}15`;
    ctx.font = '900 80px Outfit, sans-serif';
    ctx.fillText('GOA', tx, cardY + 490);

    // QR code — bottom right
    try {
      const qrUrl = await QRCode.toDataURL('https://hhgoa.com/', {
        width: 110,
        margin: 1,
        color: { dark: colors.dark, light: colors.light },
      });
      const qrImg = new Image();
      qrImg.src = qrUrl;
      await new Promise((res) => (qrImg.onload = res));

      const qrX = cardX + cardW - 145;
      const qrY = cardY + 380;
      roundedRect(ctx, qrX - 8, qrY - 8, 125, 125, 6);
      ctx.fillStyle = colors.light;
      ctx.fill();
      ctx.strokeStyle = colors.dark;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.drawImage(qrImg, qrX, qrY, 110, 110);

      ctx.fillStyle = colors.dark;
      ctx.font = 'bold 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('SCAN → HHGOA.COM', qrX + 55, qrY + 120);
    } catch {}

    // Hashtag
    ctx.textAlign = 'left';
    ctx.fillStyle = colors.primary;
    ctx.font = 'bold 14px "JetBrains Mono", monospace';
    ctx.fillText('#FrameInGoa', cardX + 28, cardY + cardH - 16);

  } else {
    // ────────────────────────────────────────────────────────────────────────
    // FORMAT A — PFP Frame 1000 × 1000
    // ────────────────────────────────────────────────────────────────────────
    canvas.width  = 1000;
    canvas.height = 1000;

    // Background Image or Gradient
    if (bgImg) {
      ctx.drawImage(bgImg, 0, 0, 1000, 1000);
      ctx.fillStyle = 'rgba(10, 20, 15, 0.35)';
      ctx.fillRect(0, 0, 1000, 1000);
    } else {
      const bgGradient = ctx.createRadialGradient(500, 500, 100, 500, 500, 600);
      bgGradient.addColorStop(0, colors.cardBgGradient[1]);
      bgGradient.addColorStop(1, colors.cardBgGradient[0]);
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, 1000, 1000);
    }

    ctx.save();
    ctx.strokeStyle = `${colors.secondary}15`;
    ctx.lineWidth = 1;
    for (let x = 0; x < 1000; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 1000); ctx.stroke(); }
    for (let y = 0; y < 1000; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1000, y); ctx.stroke(); }
    ctx.restore();

    drawPalm(ctx, 60, 840, 1.6, `${colors.primary}33`);
    drawPalm(ctx, 960, 840, 1.6, `${colors.accent}33`);
    drawWaves(ctx, 1000, 910, `${colors.dark}DD`);
    drawWaves(ctx, 1000, 935, `${colors.secondary}33`);

    const cx = 500, cy = 460, radius = 340;

    // Outer ring
    ctx.save();
    ctx.strokeStyle = colors.secondary;
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Dotted ring
    drawDottedCircle(ctx, cx, cy, radius + 8, colors.primary, 16, 10);

    // Photo circle
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = colors.dark;
    ctx.fillRect(cx - radius, cy - radius, radius * 2, radius * 2);

    if (imageElement) {
      drawCroppedImage(ctx, imageElement, cx - radius, cy - radius, radius * 2, radius * 2, cropRect, adjustments);
    } else {
      ctx.fillStyle = colors.secondary;
      ctx.font = 'bold 24px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('📸 ADD PHOTO', cx, cy);
    }
    ctx.restore();

    // Photo circle border
    ctx.save();
    ctx.strokeStyle = colors.dark;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Accent dots
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
      const dotR = 10;
      const dotCx = cx + Math.cos(angle) * (radius + 38);
      const dotCy = cy + Math.sin(angle) * (radius + 38);
      ctx.fillStyle = i % 2 === 0 ? colors.secondary : colors.primary;
      ctx.beginPath();
      ctx.arc(dotCx, dotCy, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Bottom banner
    roundedRect(ctx, 180, 880, 640, 80, 8);
    ctx.fillStyle = colors.light;
    ctx.fill();
    ctx.strokeStyle = colors.dark;
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = colors.dark;
    ctx.font = '900 30px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('HH GOA 2026', cx, 927);

    ctx.fillStyle = colors.primary;
    ctx.font = 'bold 13px "JetBrains Mono", monospace';
    ctx.fillText('#FrameInGoa  ·  GOA, INDIA', cx, 949);

    // Top header badge
    roundedRect(ctx, 340, 38, 320, 44, 8);
    ctx.fillStyle = colors.secondary;
    ctx.fill();
    ctx.fillStyle = colors.dark;
    ctx.font = 'bold 13px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('✦ HACKER HOUSE GOA ✦', cx, 66);
  }
}
