/**
 * Generates a high-resolution, offline-ready Islamic Share Card (PNG) on an HTML5 Canvas
 * and invokes Web Share API (with file attachment) or downloads the image directly.
 */

function wrapText(ctx, text, maxWidth) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let currentLine = '';

  for (const word of words) {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxWidth && currentLine) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

export async function createShareCardBlob({
  badge = 'NoorDaily Reminder',
  title = '',
  arabicText = '',
  bodyText = '',
  reference = ''
}) {
  const width = 1080;
  const height = 1200;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Background Emerald Gradient
  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#022C22');
  grad.addColorStop(0.5, '#064E3B');
  grad.addColorStop(1, '#0F766E');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Subtle Radial Glow
  const glow = ctx.createRadialGradient(width / 2, 260, 40, width / 2, 260, 520);
  glow.addColorStop(0, 'rgba(212, 175, 55, 0.14)');
  glow.addColorStop(1, 'rgba(212, 175, 55, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Outer & Inner Gold Frames
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.65)';
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, width - 80, height - 80);

  ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 58, width - 116, height - 116);

  // Top Badge Pill
  ctx.fillStyle = 'rgba(212, 175, 55, 0.18)';
  const pillW = 380;
  const pillH = 48;
  const pillX = (width - pillW) / 2;
  const pillY = 95;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 24);
  ctx.fill();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#FCD34D';
  ctx.font = 'bold 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(badge.toUpperCase(), width / 2, pillY + pillH / 2);

  let y = 195;

  // Optional Title
  if (title) {
    ctx.fillStyle = '#A7F3D0';
    ctx.font = 'bold 28px "Plus Jakarta Sans", system-ui, sans-serif';
    const titleLines = wrapText(ctx, title, width - 180).slice(0, 2);
    for (const line of titleLines) {
      ctx.fillText(line, width / 2, y);
      y += 38;
    }
    y += 18;
  }

  // Arabic Text
  if (arabicText) {
    ctx.save();
    ctx.direction = 'rtl';
    ctx.fillStyle = '#FFFFFF';
    const arFontSize = arabicText.length > 260 ? 34 : arabicText.length > 140 ? 40 : 48;
    ctx.font = `bold ${arFontSize}px "Amiri", "Noto Sans Arabic", serif`;
    const arLines = wrapText(ctx, arabicText, width - 180).slice(0, 7);
    for (const line of arLines) {
      ctx.fillText(line, width / 2, y);
      y += arFontSize * 1.48;
    }
    ctx.restore();
    y += 28;
  }

  // Divider Ornament
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(width / 2 - 120, y);
  ctx.lineTo(width / 2 + 120, y);
  ctx.stroke();
  y += 42;

  // Body / Translation Text
  if (bodyText) {
    ctx.fillStyle = '#ECFDF5';
    const bodySize = bodyText.length > 280 ? 26 : 30;
    ctx.font = `500 ${bodySize}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const bodyLines = wrapText(ctx, `"${bodyText}"`, width - 180).slice(0, 7);
    for (const line of bodyLines) {
      ctx.fillText(line, width / 2, y);
      y += bodySize * 1.42;
    }
  }

  // Reference Footer
  if (reference) {
    ctx.fillStyle = '#FCD34D';
    ctx.font = 'bold 24px "Plus Jakarta Sans", system-ui, sans-serif';
    const refLines = wrapText(ctx, `— ${reference}`, width - 180).slice(0, 2);
    let refY = height - 185;
    for (const line of refLines) {
      ctx.fillText(line, width / 2, refY);
      refY += 34;
    }
  }

  // Branding Footer
  ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
  ctx.font = 'bold 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('NoorDaily • Your Islamic Daily Companion', width / 2, height - 92);

  return new Promise((resolve) => {
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function shareOrDownloadCard(cardOptions, fileName = 'noordaily-card.png') {
  const blob = await createShareCardBlob(cardOptions);
  if (!blob) return 'error';

  const file = new File([blob], fileName, { type: 'image/png' });
  const textFallback = [cardOptions.arabicText, cardOptions.bodyText, cardOptions.reference]
    .filter(Boolean)
    .join('\n\n');

  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        title: cardOptions.title || 'NoorDaily Reminder',
        text: textFallback,
        files: [file]
      });
      return 'shared';
    } catch (err) {
      if (err.name === 'AbortError') return 'cancelled';
    }
  }

  // Desktop / fallback: download PNG directly
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  return 'downloaded';
}
