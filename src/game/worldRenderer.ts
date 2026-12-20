import { WORLD_H, WORLD_W } from './levels';
import { Block, Bouncer, LevelTheme, StaticHazard, SushiKind } from './types';
import meadowBgUrl from '../assets/images/bg_meadow_day_1797685148252.jpg';
import sunsetBgUrl from '../assets/images/bg_sunset_temple_1797685149000.jpg';
import nightBgUrl from '../assets/images/bg_lantern_night_1797685149600.jpg';
import titleKeyartUrl from '../assets/images/title_garden_keyart_1797685146524.jpg';

export const THEME_BACKDROPS: Record<LevelTheme, string> = {
  meadow: meadowBgUrl,
  sunset: sunsetBgUrl,
  night: nightBgUrl,
};

export const TITLE_KEYART_URL = titleKeyartUrl;

const INK = '#2D1E18';

// Preload backdrop images safely
const imageCache: Partial<Record<string, HTMLImageElement>> = {};

export function getBackdropImage(url: string): HTMLImageElement | null {
  if (typeof window === 'undefined') return null;
  const cached = imageCache[url];
  if (cached) {
    return cached.complete && cached.naturalWidth > 0 ? cached : null;
  }
  const img = new Image();
  img.src = url;
  imageCache[url] = img;
  return null;
}

export function preloadAllBackdrops(): void {
  Object.values(THEME_BACKDROPS).forEach((url) => getBackdropImage(url));
  getBackdropImage(TITLE_KEYART_URL);
}

export interface AmbientMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  phase: number;
}

export function createAmbientMotes(count = 22): AmbientMote[] {
  return Array.from({ length: count }, (_, i) => ({
    x: ((i * 197) % WORLD_W),
    y: ((i * 131) % WORLD_H),
    vx: -12 - (i % 5) * 6,
    vy: 14 + (i % 4) * 7,
    size: 4 + (i % 4) * 1.8,
    phase: i * 0.9,
  }));
}

export function drawBackdrop(
  ctx: CanvasRenderingContext2D,
  theme: LevelTheme,
  time: number,
  motes: AmbientMote[]
): void {
  const url = THEME_BACKDROPS[theme];
  const img = getBackdropImage(url);

  // Fallback gradient in case image is still loading
  const grad = ctx.createLinearGradient(0, 0, 0, WORLD_H);
  if (theme === 'meadow') {
    grad.addColorStop(0, '#CFEBF0');
    grad.addColorStop(0.55, '#F5F2DE');
    grad.addColorStop(1, '#CBD9B8');
  } else if (theme === 'sunset') {
    grad.addColorStop(0, '#F0A88A');
    grad.addColorStop(0.5, '#FCE0B8');
    grad.addColorStop(1, '#D3B89E');
  } else {
    grad.addColorStop(0, '#1B2542');
    grad.addColorStop(0.6, '#274059');
    grad.addColorStop(1, '#1B2D34');
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WORLD_W, WORLD_H);

  if (img) {
    ctx.save();
    if (theme === 'sunset') {
      // Crop the upper misty valley & distant torii gate cleanly so lower painted bridge never competes with platforms
      const srcH = Math.floor(img.naturalHeight * 0.68);
      ctx.drawImage(img, 0, 0, img.naturalWidth, srcH, 0, 0, WORLD_W, WORLD_H);
      // Soft golden atmospheric haze for crisp foreground legibility
      ctx.fillStyle = 'rgba(255, 240, 220, 0.18)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    } else if (theme === 'meadow') {
      ctx.drawImage(img, 0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = 'rgba(250, 248, 238, 0.14)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    } else {
      ctx.drawImage(img, 0, 0, WORLD_W, WORLD_H);
      ctx.fillStyle = 'rgba(18, 26, 44, 0.16)';
      ctx.fillRect(0, 0, WORLD_W, WORLD_H);
    }
    ctx.restore();
  }

  // Drifting sakura petals (day/sunset) or gentle glowing fireflies (night)
  ctx.save();
  for (const m of motes) {
    const px = ((m.x + m.vx * time) % WORLD_W + WORLD_W) % WORLD_W;
    const py =
      theme === 'night'
        ? ((m.y + Math.sin(time * 0.9 + m.phase) * 28) % WORLD_H + WORLD_H) % WORLD_H
        : ((m.y + m.vy * time) % WORLD_H + WORLD_H) % WORLD_H;

    if (theme === 'night') {
      const pulse = 0.45 + 0.55 * Math.sin(time * 2.6 + m.phase);
      const r = m.size * 1.1;
      const g = ctx.createRadialGradient(px, py, 0, px, py, r * 2.4);
      g.addColorStop(0, `rgba(255, 238, 150, ${0.85 * pulse})`);
      g.addColorStop(1, 'rgba(255, 220, 120, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(px, py, r * 2.4, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.save();
      ctx.translate(px + Math.sin(time * 1.5 + m.phase) * 18, py);
      ctx.rotate(time * 1.2 + m.phase);
      ctx.fillStyle = theme === 'meadow' ? 'rgba(255, 198, 212, 0.82)' : 'rgba(255, 214, 186, 0.78)';
      ctx.beginPath();
      ctx.ellipse(0, 0, m.size, m.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();
}

export function drawBlock(ctx: CanvasRenderingContext2D, b: Block, theme: LevelTheme): void {
  const { x, y, w, h, kind } = b;
  ctx.save();

  // Subtle drop shadow underneath floating blocks
  if (y + h < WORLD_H - 4) {
    ctx.fillStyle = theme === 'night' ? 'rgba(7, 11, 20, 0.4)' : 'rgba(45, 30, 24, 0.18)';
    ctx.beginPath();
    ctx.roundRect(x + 4, y + 7, w, h, 10);
    ctx.fill();
  }

  const radius = y + h >= WORLD_H ? 6 : 10;

  if (kind === 'earth') {
    // Rich warm soil body
    const soilGrad = ctx.createLinearGradient(x, y, x, y + h);
    if (theme === 'night') {
      soilGrad.addColorStop(0, '#6B4935');
      soilGrad.addColorStop(1, '#4A3122');
    } else {
      soilGrad.addColorStop(0, '#9E6843');
      soilGrad.addColorStop(1, '#784A2D');
    }

    ctx.fillStyle = soilGrad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();

    // Subtle organic pebbles inside earth block
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.clip();

    ctx.fillStyle = theme === 'night' ? 'rgba(35, 22, 14, 0.35)' : 'rgba(78, 46, 25, 0.25)';
    const cols = Math.max(1, Math.floor(w / 52));
    const rows = Math.max(1, Math.floor(h / 40));
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const seed = (x * 7 + y * 13 + r * 31 + c * 17) % 100;
        const px = x + 18 + c * 52 + (seed % 18) - 9;
        const py = y + 24 + r * 38 + ((seed * 3) % 12) - 6;
        const pw = 8 + (seed % 7);
        const ph = 5 + (seed % 4);
        ctx.beginPath();
        ctx.ellipse(px, py, pw, ph, (seed % 5) * 0.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Lush mossy grass cap on top of earth block
    const grassH = Math.min(18, h * 0.42);
    const grassColor = theme === 'night' ? '#4C8558' : theme === 'sunset' ? '#79A652' : '#6DB056';
    const grassLight = theme === 'night' ? '#6AA874' : theme === 'sunset' ? '#9CC468' : '#94CF73';

    ctx.fillStyle = grassColor;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + grassH);
    // Scalloped hanging moss lobes
    const scallopCount = Math.max(3, Math.round(w / 28));
    const step = w / scallopCount;
    for (let i = scallopCount; i >= 1; i--) {
      const sx = x + i * step;
      const mx = sx - step * 0.5;
      const dip = grassH + ((i * 7 + x) % 3 === 0 ? 7 : 4);
      ctx.quadraticCurveTo(mx, y + dip, sx - step, y + grassH - 1);
    }
    ctx.closePath();
    ctx.fill();

    // Sunlit top grass edge highlight
    ctx.fillStyle = grassLight;
    ctx.fillRect(x, y, w, 5);

    // Tiny storybook wildflowers on wider earth tops
    if (w >= 110) {
      for (let fx = x + 28; fx < x + w - 24; fx += 78) {
        const fType = Math.abs(Math.floor(fx + y)) % 3;
        ctx.fillStyle = fType === 0 ? '#FFF7DE' : fType === 1 ? '#FFB6C9' : '#FFE078';
        ctx.beginPath();
        ctx.arc(fx, y + 6, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    // Crisp espresso ink border
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.stroke();
  } else {
    // Chiseled temple stone block
    const stoneGrad = ctx.createLinearGradient(x, y, x, y + h);
    if (theme === 'night') {
      stoneGrad.addColorStop(0, '#6B7888');
      stoneGrad.addColorStop(1, '#4A5564');
    } else if (theme === 'sunset') {
      stoneGrad.addColorStop(0, '#9B928E');
      stoneGrad.addColorStop(1, '#756C6A');
    } else {
      stoneGrad.addColorStop(0, '#98A1A8');
      stoneGrad.addColorStop(1, '#737C84');
    }

    ctx.fillStyle = stoneGrad;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.clip();

    // Top stone bevel highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.fillRect(x, y, w, 5);

    // Bottom stone shadow bevel
    ctx.fillStyle = 'rgba(20, 24, 30, 0.24)';
    ctx.fillRect(x, y + h - 5, w, 5);

    // Carved stone brick joints
    ctx.strokeStyle = 'rgba(35, 32, 34, 0.28)';
    ctx.lineWidth = 1.6;
    const brickH = 34;
    for (let row = 1; row * brickH < h; row++) {
      const ry = y + row * brickH;
      ctx.beginPath();
      ctx.moveTo(x, ry);
      ctx.lineTo(x + w, ry);
      ctx.stroke();
    }
    const brickW = 54;
    for (let row = 0; row * brickH < h; row++) {
      const ry = y + row * brickH;
      const offset = (row % 2) * 26;
      for (let bx = x + offset + brickW; bx < x + w - 8; bx += brickW) {
        ctx.beginPath();
        ctx.moveTo(bx, ry);
        ctx.lineTo(bx, Math.min(y + h, ry + brickH));
        ctx.stroke();
      }
    }

    // Occasional gentle moss tufts along stone top
    if (w >= 90) {
      ctx.fillStyle = theme === 'night' ? '#4F885F' : '#73B162';
      for (let mx = x + 22; mx < x + w - 26; mx += 92) {
        ctx.beginPath();
        ctx.ellipse(mx, y + 3, 14, 5, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();

    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, radius);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawMovingPlatform(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  trackOriginX: number,
  trackOriginY: number,
  axis: 'x' | 'y',
  range: number
): void {
  ctx.save();

  // Subtle guide track line so players clearly read movement path
  ctx.strokeStyle = 'rgba(255, 248, 232, 0.45)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 7]);
  ctx.beginPath();
  if (axis === 'x') {
    ctx.moveTo(trackOriginX - range, trackOriginY + h / 2);
    ctx.lineTo(trackOriginX + range, trackOriginY + h / 2);
  } else {
    ctx.moveTo(trackOriginX, trackOriginY - range + h / 2);
    ctx.lineTo(trackOriginX, trackOriginY + range + h / 2);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // End track wooden pegs
  ctx.fillStyle = '#5E3D28';
  if (axis === 'x') {
    ctx.beginPath();
    ctx.arc(trackOriginX - range, trackOriginY + h / 2, 4, 0, Math.PI * 2);
    ctx.arc(trackOriginX + range, trackOriginY + h / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.arc(trackOriginX, trackOriginY - range + h / 2, 4, 0, Math.PI * 2);
    ctx.arc(trackOriginX, trackOriginY + range + h / 2, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Lacquered warm bamboo/cedar bridge deck
  const px = x - w / 2;
  const py = y;
  ctx.fillStyle = 'rgba(30, 18, 12, 0.24)';
  ctx.beginPath();
  ctx.roundRect(px + 3, py + 6, w, h, 8);
  ctx.fill();

  const woodGrad = ctx.createLinearGradient(px, py, px, py + h);
  woodGrad.addColorStop(0, '#D88D48');
  woodGrad.addColorStop(1, '#A45A28');
  ctx.fillStyle = woodGrad;
  ctx.beginPath();
  ctx.roundRect(px, py, w, h, 8);
  ctx.fill();

  // Plank notches & brass rivets
  ctx.strokeStyle = '#6D3816';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(px + w * 0.33, py + 2);
  ctx.lineTo(px + w * 0.33, py + h - 2);
  ctx.moveTo(px + w * 0.67, py + 2);
  ctx.lineTo(px + w * 0.67, py + h - 2);
  ctx.stroke();

  ctx.fillStyle = '#F5CF6B';
  ctx.beginPath();
  ctx.arc(px + 12, py + h / 2, 3, 0, Math.PI * 2);
  ctx.arc(px + w - 12, py + h / 2, 3, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(px, py, w, h, 8);
  ctx.stroke();

  ctx.restore();
}

export function drawBouncer(
  ctx: CanvasRenderingContext2D,
  b: Bouncer,
  squishAmount: number
): void {
  ctx.save();
  const cx = b.x + b.w / 2;
  const bottomY = b.y + b.h;
  const sx = 1 + squishAmount * 0.24;
  const sy = 1 - squishAmount * 0.32;

  ctx.translate(cx, bottomY);
  ctx.scale(sx, sy);

  // Cute wooden tray base
  ctx.fillStyle = '#8B5633';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(-b.w / 2 - 2, -7, b.w + 4, 8, 4);
  ctx.fill();
  ctx.stroke();

  // Squishy pink Sakura Mochi cushion
  const mochiGrad = ctx.createLinearGradient(0, -b.h - 4, 0, -5);
  mochiGrad.addColorStop(0, '#FFD4E2');
  mochiGrad.addColorStop(0.55, '#F593B0');
  mochiGrad.addColorStop(1, '#DF6F91');

  ctx.fillStyle = mochiGrad;
  ctx.beginPath();
  ctx.moveTo(-b.w / 2 + 2, -6);
  ctx.bezierCurveTo(-b.w / 2 - 4, -b.h - 5, b.w / 2 + 4, -b.h - 5, b.w / 2 - 2, -6);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Soft glossy highlight + tiny upward chevron hint
  ctx.fillStyle = 'rgba(255, 255, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(-b.w * 0.16, -b.h * 0.72, b.w * 0.18, 3.5, -0.15, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#FFF7FA';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, -11);
  ctx.lineTo(0, -17);
  ctx.lineTo(7, -11);
  ctx.stroke();

  ctx.restore();
}

export function drawHazard(
  ctx: CanvasRenderingContext2D,
  h: StaticHazard,
  time: number
): void {
  ctx.save();
  if (h.kind === 'spikes') {
    const spikeW = 16;
    const count = Math.max(2, Math.floor(h.w / spikeW));
    const actualW = h.w / count;

    // Dark bamboo mounting bar
    ctx.fillStyle = '#4B3224';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(h.x, h.y + h.h - 7, h.w, 7, 3);
    ctx.fill();
    ctx.stroke();

    // Sharp crimson-tipped bamboo thorns
    for (let i = 0; i < count; i++) {
      const sx = h.x + i * actualW;
      const tipX = sx + actualW / 2;
      const tipY = h.y;
      const baseY = h.y + h.h - 6;

      ctx.beginPath();
      ctx.moveTo(sx + 1, baseY);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(sx + actualW - 1, baseY);
      ctx.closePath();

      const grad = ctx.createLinearGradient(tipX, tipY, tipX, baseY);
      grad.addColorStop(0, '#E84848');
      grad.addColorStop(0.55, '#F27D52');
      grad.addColorStop(1, '#D8B37C');
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.stroke();
    }
  } else if (h.kind === 'wasabi') {
    // Tuck slightly behind bordering earth/stone banks so the lake sits seamlessly in the basin
    const leftX = h.x - 3;
    const rightX = h.x + h.w + 3;
    const drawW = rightX - leftX;
    const steps = Math.max(6, Math.round(drawW / 16));

    // Bubbling spicy green wasabi basin
    const grad = ctx.createLinearGradient(leftX, h.y, leftX, h.y + h.h);
    grad.addColorStop(0, '#9BE048');
    grad.addColorStop(0.45, '#68B432');
    grad.addColorStop(1, '#417B20');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(leftX, h.y + h.h);
    for (let i = 0; i <= steps; i++) {
      const wx = leftX + (i / steps) * drawW;
      const wy = h.y + 4 + Math.sin(time * 4.5 + wx * 0.08) * 3.5;
      ctx.lineTo(wx, wy);
    }
    ctx.lineTo(rightX, h.y + h.h);
    ctx.closePath();
    ctx.fill();

    // Bright surface rim across the full width
    ctx.strokeStyle = '#D5F78E';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let i = 0; i <= steps; i++) {
      const wx = leftX + (i / steps) * drawW;
      const wy = h.y + 4 + Math.sin(time * 4.5 + wx * 0.08) * 3.5;
      if (i === 0) ctx.moveTo(wx, wy);
      else ctx.lineTo(wx, wy);
    }
    ctx.stroke();

    // Animated rising bubbles
    const bCount = Math.max(3, Math.floor(h.w / 65));
    for (let i = 0; i < bCount; i++) {
      const cycle = (time * 0.7 + i * 0.37) % 1;
      const bx = h.x + 24 + ((i * 73) % Math.max(20, h.w - 48));
      const by = h.y + 18 - cycle * 16;
      const br = 3 + Math.sin(cycle * Math.PI) * 4.5;
      ctx.fillStyle = `rgba(222, 255, 162, ${1 - cycle * 0.85})`;
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

export function drawPatrolBarrel(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  angle: number
): void {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);

  // Outer warning studs
  ctx.fillStyle = '#E04848';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(radius - 3, -5);
    ctx.lineTo(radius + 6, 0);
    ctx.lineTo(radius - 3, 5);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Dark lacquered wooden barrel wheel
  const grad = ctx.createRadialGradient(-4, -4, 3, 0, 0, radius);
  grad.addColorStop(0, '#9E5A38');
  grad.addColorStop(1, '#5D2F1D');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner bamboo ring & mischievous painted swirl
  ctx.strokeStyle = '#F2C166';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, radius * 0.56, 0, Math.PI * 2);
  ctx.stroke();

  // Spokes
  for (let i = 0; i < 4; i++) {
    const a = (i * Math.PI) / 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(a) * radius * 0.56, Math.sin(a) * radius * 0.56);
    ctx.stroke();
  }

  ctx.restore();
}

export function drawSushi(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  kind: SushiKind,
  time: number,
  index: number
): void {
  const bob = Math.sin(time * 3.8 + index * 1.1) * 5;
  const tilt = Math.sin(time * 2.5 + index * 0.7) * 0.08;
  const sy = y + bob;

  ctx.save();
  ctx.translate(x, sy);

  // Soft warm glowing aura behind sushi so it pops effortlessly
  const glowR = kind === 'dragon' ? 30 : 25;
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, glowR);
  glow.addColorStop(0, kind === 'dragon' ? 'rgba(255, 224, 110, 0.75)' : 'rgba(255, 246, 210, 0.65)');
  glow.addColorStop(1, 'rgba(255, 232, 160, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(0, 0, glowR, 0, Math.PI * 2);
  ctx.fill();

  ctx.rotate(tilt);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.lineJoin = 'round';

  if (kind === 'nigiri') {
    // Fluffy white rice pillow
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-14, -2, 28, 13, 6);
    ctx.fill();
    ctx.stroke();

    // Rich salmon fillet draped over top
    ctx.fillStyle = '#FF784E';
    ctx.beginPath();
    ctx.moveTo(-17, 1);
    ctx.quadraticCurveTo(-16, -12, 0, -12);
    ctx.quadraticCurveTo(16, -12, 17, 1);
    ctx.quadraticCurveTo(0, 4, -17, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Salmon marbling stripes
    ctx.strokeStyle = '#FFD4BF';
    ctx.lineWidth = 1.8;
    [-8, -1, 6].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, -10);
      ctx.lineTo(sx + 4, 0);
      ctx.stroke();
    });
  } else if (kind === 'maki') {
    // Classic nori maki roll
    ctx.fillStyle = '#2A3330';
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.arc(0, 0, 10.2, 0, Math.PI * 2);
    ctx.fill();

    // Salmon & avocado core
    ctx.fillStyle = '#FF6F59';
    ctx.beginPath();
    ctx.arc(-2.5, -1, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#75C157';
    ctx.beginPath();
    ctx.arc(3.2, 2, 3.4, 0, Math.PI * 2);
    ctx.fill();
  } else if (kind === 'tamago') {
    // Sweet golden omelette nigiri + nori belt
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-13, -1, 26, 12, 5);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#FFD24C';
    ctx.beginPath();
    ctx.roundRect(-15, -11, 30, 12, 4);
    ctx.fill();
    ctx.stroke();

    // Nori belt
    ctx.fillStyle = '#2B3531';
    ctx.fillRect(-4, -11, 8, 22);
    ctx.strokeRect(-4, -11, 8, 22);
  } else if (kind === 'ebi') {
    // Pink cooked shrimp nigiri with cute tail fin
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-13, -1, 25, 12, 5);
    ctx.fill();
    ctx.stroke();

    // Shrimp tail
    ctx.fillStyle = '#F25A4B';
    ctx.beginPath();
    ctx.moveTo(11, -3);
    ctx.lineTo(20, -10);
    ctx.lineTo(18, 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Striped shrimp body
    ctx.fillStyle = '#FF9C84';
    ctx.beginPath();
    ctx.moveTo(-16, 1);
    ctx.quadraticCurveTo(-13, -12, 2, -11);
    ctx.quadraticCurveTo(14, -10, 14, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = '#E84D3D';
    ctx.lineWidth = 2;
    [-7, 0, 7].forEach((sx) => {
      ctx.beginPath();
      ctx.moveTo(sx, -10);
      ctx.lineTo(sx - 1, -1);
      ctx.stroke();
    });
  } else {
    // Golden Dragon Roll (special prized sushi)
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-15, -2, 30, 13, 6);
    ctx.fill();
    ctx.stroke();

    // Layered avocado + golden roe glaze
    ctx.fillStyle = '#75BE56';
    ctx.beginPath();
    ctx.moveTo(-17, 1);
    ctx.quadraticCurveTo(-15, -12, 0, -13);
    ctx.quadraticCurveTo(15, -12, 17, 1);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Golden caviar crown
    ctx.fillStyle = '#FFD447';
    [-6, 0, 6].forEach((ox) => {
      ctx.beginPath();
      ctx.arc(ox, -13, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  }

  // Tiny animated sparkle glint
  const glint = 0.5 + 0.5 * Math.sin(time * 5 + index * 2);
  if (glint > 0.65) {
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-9, -11, 2.2 * glint, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawBasketball(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  angle: number,
  scaleX = 1,
  scaleY = 1,
  glow = false
): void {
  ctx.save();
  ctx.translate(x, y);

  if (glow) {
    const aura = ctx.createRadialGradient(0, 0, radius * 0.4, 0, 0, radius * 2.1);
    aura.addColorStop(0, 'rgba(255, 200, 110, 0.55)');
    aura.addColorStop(1, 'rgba(255, 180, 90, 0)');
    ctx.fillStyle = aura;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 2.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.scale(scaleX, scaleY);
  ctx.rotate(angle);

  // Warm orange-leather gradient body
  const grad = ctx.createRadialGradient(-radius * 0.3, -radius * 0.35, radius * 0.15, 0, 0, radius);
  grad.addColorStop(0, '#FFA048');
  grad.addColorStop(0.55, '#EC6B23');
  grad.addColorStop(1, '#B84212');

  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();

  // Clip basketball seam ribs inside ball
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, radius - 0.5, 0, Math.PI * 2);
  ctx.clip();

  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.5, radius * 0.11);

  // Equator & vertical seam
  ctx.beginPath();
  ctx.moveTo(-radius, 0);
  ctx.lineTo(radius, 0);
  ctx.moveTo(0, -radius);
  ctx.lineTo(0, radius);
  ctx.stroke();

  // Left & right curved seams
  ctx.beginPath();
  ctx.arc(-radius * 0.92, 0, radius * 0.72, -Math.PI * 0.45, Math.PI * 0.45);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(radius * 0.92, 0, radius * 0.72, Math.PI * 0.55, Math.PI * 1.45);
  ctx.stroke();

  // Soft glossy specular dot
  ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
  ctx.beginPath();
  ctx.ellipse(-radius * 0.32, -radius * 0.38, radius * 0.28, radius * 0.15, -0.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Crisp outer ink outline
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();
}

export function drawBasketballHoop(
  ctx: CanvasRenderingContext2D,
  hoop: { x: number; y: number; side: 'left' | 'right' },
  time: number,
  netSwish: number,
  scored: boolean,
  carryingBall: boolean
): void {
  const { x, y, side } = hoop;
  const dir = side === 'right' ? 1 : -1; // Backboard is on dir side of rim
  const rimHalfW = 34;
  const boardX = x + dir * (rimHalfW + 8);
  const boardW = 14;
  const boardH = 74;
  const boardTop = y - 54;

  ctx.save();

  // Subtle warm glow & inviting bounce arrow above rim when player is carrying the basketball
  if (carryingBall && !scored) {
    const pulse = 0.65 + 0.35 * Math.sin(time * 5.5);
    const glow = ctx.createRadialGradient(x, y, 6, x, y, 58);
    glow.addColorStop(0, `rgba(255, 218, 102, ${0.42 * pulse})`);
    glow.addColorStop(1, 'rgba(255, 200, 90, 0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 58, 0, Math.PI * 2);
    ctx.fill();

    // Animated downward chevron guiding player to dunk into hoop
    const arrowY = y - 42 + Math.sin(time * 6) * 5;
    ctx.strokeStyle = '#FFE066';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 10, arrowY - 6);
    ctx.lineTo(x, arrowY + 5);
    ctx.lineTo(x + 10, arrowY - 6);
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.stroke();
  }

  // Wooden support bracket behind backboard
  ctx.fillStyle = '#7A4D30';
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.roundRect(boardX + (dir > 0 ? 4 : -18), y - 22, 14, 18, 3);
  ctx.fill();
  ctx.stroke();

  // Backboard (cream wood with red target stripe)
  const bx = dir > 0 ? boardX - 4 : boardX - boardW + 4;
  ctx.fillStyle = '#FFF9EE';
  ctx.beginPath();
  ctx.roundRect(bx, boardTop, boardW, boardH, 4);
  ctx.fill();
  ctx.stroke();

  // Red target stripe on inner face of backboard
  ctx.fillStyle = '#DF4435';
  ctx.fillRect(dir > 0 ? bx + 1 : bx + boardW - 5, y - 34, 4, 28);

  // Back rim half
  ctx.strokeStyle = '#B83322';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - rimHalfW, y);
  ctx.lineTo(x + rimHalfW, y);
  ctx.stroke();

  // Crisp net strands below rim with animated swish wave!
  const netH = 40;
  const swishFlare = Math.sin(netSwish * Math.PI * 3) * netSwish * 12;
  const bottomHalfW = 20 + Math.abs(swishFlare) * 0.55;
  const topLeft = x - rimHalfW + 4;
  const topRight = x + rimHalfW - 4;
  const botLeft = x - bottomHalfW + swishFlare;
  const botRight = x + bottomHalfW + swishFlare;
  const botY = y + netH - netSwish * 5;

  // Soft translucent net body
  ctx.fillStyle = 'rgba(255, 253, 248, 0.35)';
  ctx.beginPath();
  ctx.moveTo(topLeft, y + 2);
  ctx.lineTo(topRight, y + 2);
  ctx.lineTo(botRight, botY);
  ctx.lineTo(botLeft, botY);
  ctx.closePath();
  ctx.fill();

  // Crisscross white net cords
  ctx.strokeStyle = '#FFFDF7';
  ctx.lineWidth = 2.1;
  const cords = 5;
  for (let i = 0; i <= cords; i++) {
    const t = i / cords;
    const tx = topLeft + (topRight - topLeft) * t;
    const bx1 = botLeft + (botRight - botLeft) * Math.min(1, t + 0.22);
    const bx2 = botLeft + (botRight - botLeft) * Math.max(0, t - 0.22);
    ctx.beginPath();
    ctx.moveTo(tx, y + 2);
    ctx.lineTo(bx1, botY);
    ctx.moveTo(tx, y + 2);
    ctx.lineTo(bx2, botY);
    ctx.stroke();
  }
  // Net bottom rim cord
  ctx.beginPath();
  ctx.moveTo(botLeft, botY);
  ctx.lineTo(botRight, botY);
  ctx.stroke();

  // Front bright orange-red metal rim
  ctx.strokeStyle = INK;
  ctx.lineWidth = 8.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - rimHalfW, y);
  ctx.lineTo(x + rimHalfW, y);
  ctx.stroke();

  ctx.strokeStyle = scored ? '#67B856' : '#EF4E36';
  ctx.lineWidth = 4.6;
  ctx.beginPath();
  ctx.moveTo(x - rimHalfW, y);
  ctx.lineTo(x + rimHalfW, y);
  ctx.stroke();

  // Small "+5" sushi badge neatly mounted above the backboard before scoring
  if (!scored) {
    const badgeX = x;
    const badgeY = boardTop - 10;
    ctx.fillStyle = '#FFFBF2';
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(badgeX - 28, badgeY - 12, 56, 22, 8);
    ctx.fill();
    ctx.stroke();

    ctx.font = '800 12px Nunito, Plus Jakarta Sans, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#C64024';
    ctx.fillText('+5 sushi', badgeX, badgeY - 0.5);
  }

  ctx.restore();
}

