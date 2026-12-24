import { ARTWORK_BY_SLOT, CARD_MESSAGE, type AnimeArtwork } from '../data/cardData';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Falha ao carregar imagem: ${src}`));
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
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

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
  focusX: number,
  focusY: number
) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = w / h;

  let sx = 0;
  let sy = 0;
  let sw = img.naturalWidth;
  let sh = img.naturalHeight;

  if (imgRatio > boxRatio) {
    sw = img.naturalHeight * boxRatio;
    sx = (img.naturalWidth - sw) * focusX;
  } else {
    sh = img.naturalWidth / boxRatio;
    sy = (img.naturalHeight - sh) * focusY;
  }

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, r);
  ctx.clip();
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
  ctx.restore();

  ctx.save();
  drawRoundedRect(ctx, x, y, w, h, r);
  ctx.strokeStyle = 'rgba(228, 182, 96, 0.65)';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();
}

function drawFourPointStar(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outerRadius: number,
  color: string
) {
  const innerRadius = outerRadius * 0.28;
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4 - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    const px = cx + Math.cos(angle) * r;
    const py = cy + Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawHolly(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);

  // Left leaf
  ctx.fillStyle = '#1f5b42';
  ctx.strokeStyle = '#0f3525';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-4, 4);
  ctx.quadraticCurveTo(-18, -14, -42, -2);
  ctx.quadraticCurveTo(-30, 8, -26, 16);
  ctx.quadraticCurveTo(-12, 14, -4, 4);
  ctx.fill();
  ctx.stroke();

  // Right leaf
  ctx.fillStyle = '#276c4f';
  ctx.beginPath();
  ctx.moveTo(4, 4);
  ctx.quadraticCurveTo(18, -14, 42, -2);
  ctx.quadraticCurveTo(30, 8, 26, 16);
  ctx.quadraticCurveTo(12, 14, 4, 4);
  ctx.fill();
  ctx.stroke();

  // Berries
  const berries = [
    { x: 0, y: -2, r: 7 },
    { x: -6, y: 7, r: 6.2 },
    { x: 6, y: 7, r: 6.2 },
  ];
  for (const b of berries) {
    ctx.fillStyle = '#c92436';
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#6e0f1c';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    ctx.fillStyle = '#ffd1d6';
    ctx.beginPath();
    ctx.arc(b.x - 2, b.y - 2, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export async function exportUnifiedCollagePng(): Promise<void> {
  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
  }

  const width = 1800;
  const height = 1980;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Não foi possível inicializar o canvas para exportar a imagem.');

  // Outer festive gradient frame
  const outerGrad = ctx.createLinearGradient(0, 0, width, height);
  outerGrad.addColorStop(0, '#6e1220');
  outerGrad.addColorStop(0.5, '#19372e');
  outerGrad.addColorStop(1, '#5a0f1a');
  ctx.fillStyle = outerGrad;
  ctx.fillRect(0, 0, width, height);

  // Inner midnight container
  const pad = 42;
  drawRoundedRect(ctx, pad, pad, width - pad * 2, height - pad * 2, 34);
  ctx.fillStyle = '#10181d';
  ctx.fill();
  ctx.strokeStyle = 'rgba(245, 216, 150, 0.55)';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Gentle decorative sparkles around frame
  const sparkles = [
    [96, 94, 16],
    [width - 96, 94, 14],
    [94, height - 92, 12],
    [width - 94, height - 92, 15],
  ];
  for (const [sx, sy, sr] of sparkles) {
    drawFourPointStar(ctx, sx, sy, sr, '#f5d896');
  }

  // Masthead inside poster
  ctx.fillStyle = '#f5d896';
  ctx.font = 'italic 600 34px "Playfair Display", Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('Edição Especial de Natal', 128, 96);

  ctx.fillStyle = 'rgba(251, 245, 234, 0.78)';
  ctx.font = '500 26px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(`${CARD_MESSAGE.dateLabel} · Com carinho, ${CARD_MESSAGE.sender}`, width - 128, 96);

  const innerX = 80;
  const innerW = width - innerX * 2; // 1640
  const gap = 24;

  // Load all 7 images in parallel
  const slotOrder: AnimeArtwork['slot'][] = [
    'top-left',
    'top-center',
    'top-right',
    'mid-left',
    'mid-right',
    'bottom-left',
    'bottom-right',
  ];
  const images = await Promise.all(slotOrder.map((slot) => loadImage(ARTWORK_BY_SLOT[slot].src)));
  const imgMap = Object.fromEntries(slotOrder.map((slot, i) => [slot, images[i]])) as Record<
    AnimeArtwork['slot'],
    HTMLImageElement
  >;

  // Row 1: 3 portraits/square
  const row1Y = 148;
  const row1H = 590;
  const col3W = (innerW - gap * 2) / 3;
  (['top-left', 'top-center', 'top-right'] as const).forEach((slot, idx) => {
    const art = ARTWORK_BY_SLOT[slot];
    drawCoverImage(
      ctx,
      imgMap[slot],
      innerX + idx * (col3W + gap),
      row1Y,
      col3W,
      row1H,
      20,
      art.canvasFocusX,
      art.canvasFocusY
    );
  });

  // Row 2: Square | CENTER MESSAGE | Square
  const row2Y = row1Y + row1H + gap;
  const row2H = 560;
  const sideW = 476;
  const centerW = innerW - sideW * 2 - gap * 2; // 640
  const centerX = innerX + sideW + gap;

  const midLeftArt = ARTWORK_BY_SLOT['mid-left'];
  drawCoverImage(
    ctx,
    imgMap['mid-left'],
    innerX,
    row2Y,
    sideW,
    row2H,
    20,
    midLeftArt.canvasFocusX,
    midLeftArt.canvasFocusY
  );

  // Center parchment message panel
  drawRoundedRect(ctx, centerX, row2Y, centerW, row2H, 22);
  ctx.fillStyle = '#fbf5ea';
  ctx.fill();
  ctx.strokeStyle = '#e4b660';
  ctx.lineWidth = 6;
  ctx.stroke();

  drawRoundedRect(ctx, centerX + 16, row2Y + 16, centerW - 32, row2H - 32, 14);
  ctx.strokeStyle = 'rgba(181, 31, 48, 0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();

  drawFourPointStar(ctx, centerX + 42, row2Y + 42, 11, 'rgba(181,31,48,0.72)');
  drawFourPointStar(ctx, centerX + centerW - 42, row2Y + 42, 11, 'rgba(181,31,48,0.72)');
  drawFourPointStar(ctx, centerX + 42, row2Y + row2H - 42, 11, 'rgba(156,114,40,0.72)');
  drawFourPointStar(ctx, centerX + centerW - 42, row2Y + row2H - 42, 11, 'rgba(156,114,40,0.72)');

  const msgCenterX = centerX + centerW / 2;
  drawHolly(ctx, msgCenterX, row2Y + 88, 1.18);

  // Title
  ctx.fillStyle = '#7f1220';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.font = '800 36px "Playfair Display", Georgia, serif';
  const titleLines = wrapTextLines(ctx, CARD_MESSAGE.title.toUpperCase(), centerW - 88);
  let cursorY = row2Y + 132;
  for (const line of titleLines) {
    ctx.fillText(line, msgCenterX, cursorY);
    cursorY += 46;
  }

  // Divider
  cursorY += 16;
  ctx.strokeStyle = 'rgba(181, 31, 48, 0.4)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(msgCenterX - 96, cursorY);
  ctx.lineTo(msgCenterX - 24, cursorY);
  ctx.moveTo(msgCenterX + 24, cursorY);
  ctx.lineTo(msgCenterX + 96, cursorY);
  ctx.stroke();
  drawFourPointStar(ctx, msgCenterX, cursorY, 9, '#c79333');

  // Body message
  cursorY += 34;
  ctx.fillStyle = '#3b2322';
  ctx.font = '500 28px "Plus Jakarta Sans", system-ui, sans-serif';
  const bodyLines = wrapTextLines(ctx, CARD_MESSAGE.body, centerW - 94);
  for (const line of bodyLines) {
    ctx.fillText(line, msgCenterX, cursorY);
    cursorY += 42;
  }

  // Signature
  cursorY += 22;
  ctx.fillStyle = '#b51f30';
  ctx.font = 'italic 600 34px "Playfair Display", Georgia, serif';
  ctx.fillText(CARD_MESSAGE.signature, msgCenterX, cursorY);

  const midRightArt = ARTWORK_BY_SLOT['mid-right'];
  drawCoverImage(
    ctx,
    imgMap['mid-right'],
    centerX + centerW + gap,
    row2Y,
    sideW,
    row2H,
    20,
    midRightArt.canvasFocusX,
    midRightArt.canvasFocusY
  );

  // Row 3: Two wide 16:9 images
  const row3Y = row2Y + row2H + gap;
  const row3H = 492;
  const col2W = (innerW - gap) / 2;
  (['bottom-left', 'bottom-right'] as const).forEach((slot, idx) => {
    const art = ARTWORK_BY_SLOT[slot];
    drawCoverImage(
      ctx,
      imgMap[slot],
      innerX + idx * (col2W + gap),
      row3Y,
      col2W,
      row3H,
      20,
      art.canvasFocusX,
      art.canvasFocusY
    );
  });

  // Subtle footer line inside poster
  ctx.fillStyle = 'rgba(251, 245, 234, 0.58)';
  ctx.font = '500 22px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `Trilha sonora: ${CARD_MESSAGE.songTitle} · ${CARD_MESSAGE.songArtist}`,
    width / 2,
    height - 92
  );

  // Download as real PNG
  await new Promise<void>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Não foi possível gerar o arquivo PNG.'));
          return;
        }
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'cartao-de-natal-liz.png';
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 1500);
        resolve();
      },
      'image/png',
      0.95
    );
  });
}
