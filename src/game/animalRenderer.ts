import { FUR_PALETTES } from './shopData';
import { CustomizationConfig, FaceId, HatId, OutfitId, SpeciesId } from './types';

export interface AnimalDrawParams {
  x: number;
  y: number;
  radius: number;
  angle: number;
  facing: number; // 1 = right, -1 = left
  scaleX: number;
  scaleY: number;
  vx: number;
  vy: number;
  time: number;
  hurtFlash?: number;
  celebrating?: boolean;
  config: CustomizationConfig;
}

const INK = '#2D1E18';

function drawTail(
  ctx: CanvasRenderingContext2D,
  species: SpeciesId,
  r: number,
  pal: typeof FUR_PALETTES.cream,
  time: number
): void {
  const wag = Math.sin(time * 9) * 0.15;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2, r * 0.11);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (species === 'cat') {
    ctx.rotate(wag);
    ctx.beginPath();
    ctx.moveTo(-r * 0.85, r * 0.25);
    ctx.bezierCurveTo(-r * 1.48, r * 0.15, -r * 1.45, -r * 0.55, -r * 1.05, -r * 0.45);
    ctx.strokeStyle = INK;
    ctx.lineWidth = r * 0.34;
    ctx.stroke();
    ctx.strokeStyle = pal.base;
    ctx.lineWidth = r * 0.2;
    ctx.stroke();
  } else if (species === 'shiba') {
    ctx.rotate(wag);
    ctx.fillStyle = pal.base;
    ctx.beginPath();
    ctx.arc(-r * 0.96, -r * 0.08, r * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.arc(-r * 0.96, -r * 0.08, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'bunny') {
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.arc(-r * 0.96, r * 0.22, r * 0.28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'fox') {
    ctx.rotate(wag);
    ctx.beginPath();
    ctx.moveTo(-r * 0.8, r * 0.25);
    ctx.quadraticCurveTo(-r * 1.65, r * 0.2, -r * 1.42, -r * 0.42);
    ctx.quadraticCurveTo(-r * 1.02, -r * 0.32, -r * 0.85, r * 0.05);
    ctx.closePath();
    ctx.fillStyle = pal.base;
    ctx.fill();
    ctx.stroke();
    // White tail tip
    ctx.beginPath();
    ctx.arc(-r * 1.38, -r * 0.28, r * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = pal.belly;
    ctx.fill();
  } else if (species === 'panda') {
    ctx.fillStyle = '#2B292A';
    ctx.beginPath();
    ctx.arc(-r * 0.92, r * 0.24, r * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (species === 'hamster') {
    ctx.fillStyle = pal.light;
    ctx.beginPath();
    ctx.arc(-r * 0.94, r * 0.25, r * 0.18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawEars(
  ctx: CanvasRenderingContext2D,
  species: SpeciesId,
  r: number,
  pal: typeof FUR_PALETTES.cream,
  time: number
): void {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2, r * 0.11);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const drawPair = (fn: (side: number) => void) => {
    fn(-1);
    fn(1);
  };

  if (species === 'cat') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.22, -r * 0.86);
      ctx.lineTo(s * r * 0.72, -r * 1.32);
      ctx.lineTo(s * r * 0.82, -r * 0.52);
      ctx.closePath();
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(s * r * 0.34, -r * 0.82);
      ctx.lineTo(s * r * 0.65, -r * 1.12);
      ctx.lineTo(s * r * 0.72, -r * 0.62);
      ctx.closePath();
      ctx.fillStyle = pal.earInner;
      ctx.fill();
    });
  } else if (species === 'shiba') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.26, -r * 0.86);
      ctx.lineTo(s * r * 0.64, -r * 1.28);
      ctx.lineTo(s * r * 0.84, -r * 0.56);
      ctx.closePath();
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(s * r * 0.38, -r * 0.82);
      ctx.lineTo(s * r * 0.6, -r * 1.09);
      ctx.lineTo(s * r * 0.72, -r * 0.66);
      ctx.closePath();
      ctx.fillStyle = pal.belly;
      ctx.fill();
    });
  } else if (species === 'bunny') {
    const flop = Math.sin(time * 6) * 0.08;
    drawPair((s) => {
      ctx.save();
      ctx.translate(s * r * 0.42, -r * 0.86);
      ctx.rotate(s * (0.22 + flop));
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.46, r * 0.24, r * 0.56, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, -r * 0.44, r * 0.12, r * 0.38, 0, 0, Math.PI * 2);
      ctx.fillStyle = pal.earInner;
      ctx.fill();
      ctx.restore();
    });
  } else if (species === 'panda') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.arc(s * r * 0.66, -r * 0.82, r * 0.32, 0, Math.PI * 2);
      ctx.fillStyle = '#2B292A';
      ctx.fill();
      ctx.stroke();
    });
  } else if (species === 'fox') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.18, -r * 0.84);
      ctx.lineTo(s * r * 0.82, -r * 1.42);
      ctx.lineTo(s * r * 0.88, -r * 0.45);
      ctx.closePath();
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();

      // Dark tip
      ctx.beginPath();
      ctx.moveTo(s * r * 0.56, -r * 1.18);
      ctx.lineTo(s * r * 0.82, -r * 1.42);
      ctx.lineTo(s * r * 0.85, -r * 1.0);
      ctx.closePath();
      ctx.fillStyle = '#332622';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(s * r * 0.34, -r * 0.8);
      ctx.lineTo(s * r * 0.66, -r * 1.08);
      ctx.lineTo(s * r * 0.74, -r * 0.58);
      ctx.closePath();
      ctx.fillStyle = pal.belly;
      ctx.fill();
    });
  } else if (species === 'frog') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.arc(s * r * 0.5, -r * 0.82, r * 0.31, 0, Math.PI * 2);
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();
    });
  } else if (species === 'hamster') {
    drawPair((s) => {
      ctx.beginPath();
      ctx.arc(s * r * 0.68, -r * 0.78, r * 0.26, 0, Math.PI * 2);
      ctx.fillStyle = pal.base;
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(s * r * 0.68, -r * 0.78, r * 0.13, 0, Math.PI * 2);
      ctx.fillStyle = pal.earInner;
      ctx.fill();
    });
  }

  ctx.restore();
}

function drawSpeciesMarkings(
  ctx: CanvasRenderingContext2D,
  species: SpeciesId,
  r: number,
  pal: typeof FUR_PALETTES.cream
): void {
  ctx.save();
  // Clip to body circle
  ctx.beginPath();
  ctx.arc(0, 0, r - 1, 0, Math.PI * 2);
  ctx.clip();

  // Soft bottom shadow crescent
  ctx.fillStyle = pal.shade;
  ctx.globalAlpha = 0.36;
  ctx.beginPath();
  ctx.arc(0, r * 0.25, r * 1.05, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Soft top highlight
  ctx.fillStyle = pal.light;
  ctx.globalAlpha = 0.55;
  ctx.beginPath();
  ctx.ellipse(-r * 0.22, -r * 0.55, r * 0.44, r * 0.22, -0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  if (species === 'cat') {
    // Tabby forehead stripes
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = r * 0.12;
    ctx.lineCap = 'round';
    [-0.22, 0, 0.22].forEach((offset, idx) => {
      ctx.beginPath();
      ctx.moveTo(offset * r, -r * 0.98);
      ctx.lineTo(offset * r * 0.8, -r * (idx === 1 ? 0.64 : 0.74));
      ctx.stroke();
    });
    // Belly patch
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.58, r * 0.52, r * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'shiba' || species === 'fox') {
    // Cream lower cheeks & muzzle mask
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.42, r * 0.86, r * 0.56, 0, 0, Math.PI * 2);
    ctx.fill();
    // Tiny cream eyebrows for Shiba
    if (species === 'shiba') {
      ctx.beginPath();
      ctx.ellipse(-r * 0.3, -r * 0.36, r * 0.12, r * 0.08, -0.2, 0, Math.PI * 2);
      ctx.ellipse(r * 0.3, -r * 0.36, r * 0.12, r * 0.08, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (species === 'panda') {
    // Classic panda shoulder band & eye patches
    ctx.fillStyle = '#2B292A';
    ctx.beginPath();
    ctx.ellipse(-r * 0.34, -r * 0.04, r * 0.25, r * 0.2, -0.3, 0, Math.PI * 2);
    ctx.ellipse(r * 0.34, -r * 0.04, r * 0.25, r * 0.2, 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.62, r * 0.55, r * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'frog') {
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.48, r * 0.66, r * 0.48, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (species === 'hamster') {
    // Chubby lighter cheek puffs + stripe
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.35, r * 0.78, r * 0.58, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = pal.accent;
    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.78, r * 0.18, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  } else if (species === 'bunny') {
    ctx.fillStyle = pal.belly;
    ctx.beginPath();
    ctx.ellipse(0, r * 0.54, r * 0.54, r * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

function drawFace(
  ctx: CanvasRenderingContext2D,
  face: FaceId,
  species: SpeciesId,
  r: number,
  facing: number,
  celebrating?: boolean
): void {
  ctx.save();
  // Slight directional gaze offset
  ctx.translate(facing * r * 0.08, 0);

  const eyeY = species === 'frog' ? -r * 0.22 : -r * 0.06;
  const eyeX = r * 0.34;
  const isPanda = species === 'panda';
  const eyeColor = isPanda ? '#FFFDF9' : INK;
  const pupilColor = INK;

  // Rosy cheeks (always soft, extra bright for blush face)
  const blushAlpha = face === 'blush' ? 0.65 : 0.32;
  const blushR = face === 'blush' ? r * 0.22 : r * 0.16;
  ctx.fillStyle = `rgba(244, 114, 132, ${blushAlpha})`;
  ctx.beginPath();
  ctx.ellipse(-eyeX * 1.25, eyeY + r * 0.22, blushR, blushR * 0.68, 0, 0, Math.PI * 2);
  ctx.ellipse(eyeX * 1.25, eyeY + r * 0.22, blushR, blushR * 0.68, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.1);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  if (celebrating) {
    // Happy joyful ^ ^ eyes
    [-1, 1].forEach((s) => {
      ctx.strokeStyle = isPanda ? '#FFFDF9' : INK;
      ctx.beginPath();
      ctx.arc(s * eyeX, eyeY + r * 0.04, r * 0.13, Math.PI * 1.1, Math.PI * 1.9);
      ctx.stroke();
    });
  } else if (face === 'sleepy') {
    [-1, 1].forEach((s) => {
      ctx.strokeStyle = isPanda ? '#FFFDF9' : INK;
      ctx.beginPath();
      ctx.arc(s * eyeX, eyeY, r * 0.13, 0.15 * Math.PI, 0.85 * Math.PI);
      ctx.stroke();
    });
  } else if (face === 'starry') {
    [-1, 1].forEach((s) => {
      const cx = s * eyeX;
      ctx.fillStyle = isPanda ? '#FFE066' : '#2D1E18';
      ctx.beginPath();
      ctx.arc(cx, eyeY, r * 0.15, 0, Math.PI * 2);
      ctx.fill();
      // 4-point star sparkle inside eye
      ctx.fillStyle = '#FFE678';
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const rad = i % 2 === 0 ? r * 0.12 : r * 0.045;
        const a = (i * Math.PI) / 4;
        const px = cx + Math.cos(a) * rad;
        const py = eyeY + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
    });
  } else {
    // Standard shiny round eyes
    [-1, 1].forEach((s) => {
      const cx = s * eyeX;
      ctx.fillStyle = eyeColor;
      ctx.beginPath();
      ctx.arc(cx, eyeY, r * 0.14, 0, Math.PI * 2);
      ctx.fill();
      if (isPanda) {
        ctx.fillStyle = pupilColor;
        ctx.beginPath();
        ctx.arc(cx + facing * r * 0.02, eyeY, r * 0.08, 0, Math.PI * 2);
        ctx.fill();
      }
      // Eye shine dot
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(cx - r * 0.04, eyeY - r * 0.05, r * 0.05, 0, Math.PI * 2);
      ctx.fill();
      if (face === 'blush') {
        ctx.beginPath();
        ctx.arc(cx + r * 0.04, eyeY + r * 0.04, r * 0.03, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    if (face === 'determined') {
      ctx.strokeStyle = isPanda ? '#FFFDF9' : INK;
      ctx.lineWidth = Math.max(1.8, r * 0.095);
      ctx.beginPath();
      ctx.moveTo(-eyeX - r * 0.14, eyeY - r * 0.22);
      ctx.lineTo(-eyeX + r * 0.12, eyeY - r * 0.13);
      ctx.moveTo(eyeX + r * 0.14, eyeY - r * 0.22);
      ctx.lineTo(eyeX - r * 0.12, eyeY - r * 0.13);
      ctx.stroke();
    }

    if (face === 'glasses') {
      ctx.strokeStyle = '#3A281E';
      ctx.lineWidth = Math.max(1.6, r * 0.085);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.26)';
      [-1, 1].forEach((s) => {
        ctx.beginPath();
        ctx.arc(s * eyeX, eyeY, r * 0.22, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      });
      ctx.beginPath();
      ctx.moveTo(-eyeX + r * 0.22, eyeY);
      ctx.lineTo(eyeX - r * 0.22, eyeY);
      ctx.stroke();
    }
  }

  // Cute tiny nose (except frog)
  const mouthY = eyeY + r * 0.2;
  if (species !== 'frog') {
    ctx.fillStyle = species === 'bunny' ? '#F0889A' : INK;
    ctx.beginPath();
    ctx.ellipse(0, mouthY - r * 0.08, r * 0.075, r * 0.055, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Mouth expression
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.6, r * 0.085);
  if (celebrating) {
    ctx.fillStyle = '#E86A7D';
    ctx.beginPath();
    ctx.arc(0, mouthY, r * 0.16, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (face === 'hungry') {
    // Cheeky tongue sticking out
    ctx.beginPath();
    ctx.moveTo(-r * 0.16, mouthY);
    ctx.quadraticCurveTo(0, mouthY + r * 0.08, r * 0.16, mouthY);
    ctx.stroke();
    ctx.fillStyle = '#F26B83';
    ctx.beginPath();
    ctx.arc(r * 0.05, mouthY + r * 0.08, r * 0.11, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  } else if (face === 'sleepy') {
    ctx.beginPath();
    ctx.arc(0, mouthY + r * 0.05, r * 0.07, 0, Math.PI * 2);
    ctx.stroke();
  } else if (face === 'determined') {
    ctx.beginPath();
    ctx.moveTo(-r * 0.14, mouthY + r * 0.04);
    ctx.quadraticCurveTo(0, mouthY - r * 0.02, r * 0.14, mouthY + r * 0.04);
    ctx.stroke();
  } else {
    // Classic cute cat/animal "w" smile
    ctx.beginPath();
    ctx.arc(-r * 0.09, mouthY, r * 0.09, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.09, mouthY, r * 0.09, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.stroke();
  }

  ctx.restore();
}

function drawOutfitBack(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitId,
  r: number,
  vx: number,
  vy: number,
  facing: number,
  time: number
): void {
  if (outfit !== 'cape' && outfit !== 'scarf') return;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.09);
  ctx.lineJoin = 'round';

  // Trail direction opposite to velocity
  const speed = Math.hypot(vx, vy);
  const trailDir = speed > 25 ? Math.atan2(-vy, -vx) : facing > 0 ? Math.PI : 0;
  const flutter = Math.sin(time * 13) * 0.18;

  ctx.rotate(trailDir + flutter * 0.5);

  if (outfit === 'cape') {
    ctx.fillStyle = '#D93B3B';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.42);
    ctx.quadraticCurveTo(r * 0.95, -r * 0.55 + Math.sin(time * 12) * r * 0.12, r * 1.48, -r * 0.22);
    ctx.lineTo(r * 1.38, r * 0.32 + Math.cos(time * 11) * r * 0.12);
    ctx.quadraticCurveTo(r * 0.85, r * 0.48, 0, r * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (outfit === 'scarf') {
    ctx.fillStyle = '#E04848';
    ctx.beginPath();
    ctx.moveTo(r * 0.3, -r * 0.14);
    ctx.quadraticCurveTo(r * 0.95, -r * 0.28 + Math.sin(time * 14) * r * 0.1, r * 1.36, -r * 0.04);
    ctx.lineTo(r * 1.24, r * 0.24);
    ctx.quadraticCurveTo(r * 0.82, r * 0.12, r * 0.3, r * 0.16);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawOutfitFront(
  ctx: CanvasRenderingContext2D,
  outfit: OutfitId,
  r: number
): void {
  if (outfit === 'none') return;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.6, r * 0.085);
  ctx.lineJoin = 'round';

  if (outfit === 'scarf') {
    ctx.fillStyle = '#E04848';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.44, r * 0.84, r * 0.22, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Gold stripe
    ctx.strokeStyle = '#F7C95C';
    ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, r * 0.44);
    ctx.lineTo(r * 0.56, r * 0.44);
    ctx.stroke();
  } else if (outfit === 'bowtie') {
    const by = r * 0.46;
    ctx.fillStyle = '#D93B52';
    ctx.beginPath();
    ctx.moveTo(0, by);
    ctx.lineTo(-r * 0.36, by - r * 0.18);
    ctx.lineTo(-r * 0.36, by + r * 0.18);
    ctx.closePath();
    ctx.moveTo(0, by);
    ctx.lineTo(r * 0.36, by - r * 0.18);
    ctx.lineTo(r * 0.36, by + r * 0.18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#F4B942';
    ctx.beginPath();
    ctx.arc(0, by, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (outfit === 'flowers') {
    const flowerPositions = [-0.52, -0.26, 0, 0.26, 0.52];
    const colors = ['#FF9EB5', '#FFE17D', '#FFFFFF', '#FF9EB5', '#FFE17D'];
    flowerPositions.forEach((px, i) => {
      const fx = px * r;
      const fy = r * 0.46 + (1 - Math.abs(px)) * r * 0.08;
      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.arc(fx, fy, r * 0.055, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (outfit === 'apron') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r - 0.5, 0, Math.PI * 2);
    ctx.clip();
    ctx.fillStyle = '#FFFDF8';
    ctx.beginPath();
    ctx.roundRect(-r * 0.58, r * 0.32, r * 1.16, r * 0.72, r * 0.12);
    ctx.fill();
    ctx.stroke();
    // Little sushi emblem pocket
    ctx.fillStyle = '#EF6C4D';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.62, r * 0.22, r * 0.12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  } else if (outfit === 'kimono') {
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, r - 0.5, 0, Math.PI * 2);
    ctx.clip();
    // Crossed indigo kimono robe + warm gold obi sash
    ctx.fillStyle = '#2F6F7E';
    ctx.beginPath();
    ctx.moveTo(-r, r * 0.3);
    ctx.lineTo(r, r * 0.3);
    ctx.lineTo(r, r);
    ctx.lineTo(-r, r);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White collar V
    ctx.strokeStyle = '#FFF9F0';
    ctx.lineWidth = r * 0.14;
    ctx.beginPath();
    ctx.moveTo(-r * 0.38, r * 0.28);
    ctx.lineTo(0, r * 0.56);
    ctx.lineTo(r * 0.38, r * 0.28);
    ctx.stroke();
    // Gold obi belt
    ctx.fillStyle = '#E8A838';
    ctx.fillRect(-r, r * 0.54, r * 2, r * 0.22);
    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.5, r * 0.08);
    ctx.strokeRect(-r, r * 0.54, r * 2, r * 0.22);
    ctx.restore();
  } else if (outfit === 'cape') {
    // Little gold cape clasp at collar
    ctx.fillStyle = '#F7C948';
    ctx.beginPath();
    ctx.arc(0, r * 0.44, r * 0.14, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawHat(ctx: CanvasRenderingContext2D, hat: HatId, r: number): void {
  if (hat === 'none') return;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, r * 0.095);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  if (hat === 'chef') {
    // Japanese sushi chef headband (hachimaki) with red circle crest & knot
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.roundRect(-r * 0.82, -r * 0.88, r * 1.64, r * 0.34, r * 0.14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#DF3B3B';
    ctx.beginPath();
    ctx.arc(0, -r * 0.71, r * 0.11, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'lotus') {
    // Cute green lily/lotus leaf perched on top
    ctx.fillStyle = '#5CA85B';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.96, r * 0.76, r * 0.24, -0.06, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.96);
    ctx.quadraticCurveTo(r * 0.08, -r * 1.24, r * 0.22, -r * 1.28);
    ctx.stroke();
  } else if (hat === 'straw') {
    // Straw sun hat with red ribbon
    ctx.fillStyle = '#EED07C';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.82, r * 1.05, r * 0.24, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -r * 0.84, r * 0.56, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Red ribbon
    ctx.fillStyle = '#D94343';
    ctx.fillRect(-r * 0.54, -r * 0.95, r * 1.08, r * 0.14);
    ctx.strokeRect(-r * 0.54, -r * 0.95, r * 1.08, r * 0.14);
  } else if (hat === 'beret') {
    ctx.fillStyle = '#D63D49';
    ctx.beginPath();
    ctx.ellipse(r * 0.08, -r * 0.94, r * 0.74, r * 0.34, 0.16, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(r * 0.1, -r * 1.24);
    ctx.lineTo(r * 0.18, -r * 1.42);
    ctx.stroke();
  } else if (hat === 'mushroom') {
    // Spotted red toadstool cap
    ctx.fillStyle = '#E14949';
    ctx.beginPath();
    ctx.arc(0, -r * 0.78, r * 0.88, Math.PI, 0);
    ctx.quadraticCurveTo(0, -r * 0.62, -r * 0.88, -r * 0.78);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // White polka dots
    ctx.fillStyle = '#FFF9F2';
    [
      [-0.42, -1.04, 0.16],
      [0.04, -1.24, 0.18],
      [0.46, -1.02, 0.15],
    ].forEach(([dx, dy, sr]) => {
      ctx.beginPath();
      ctx.arc(dx * r, dy * r, sr * r, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (hat === 'crown') {
    ctx.fillStyle = '#F7C948';
    ctx.beginPath();
    ctx.moveTo(-r * 0.54, -r * 0.84);
    ctx.lineTo(-r * 0.62, -r * 1.38);
    ctx.lineTo(-r * 0.24, -r * 1.12);
    ctx.lineTo(0, -r * 1.46);
    ctx.lineTo(r * 0.24, -r * 1.12);
    ctx.lineTo(r * 0.62, -r * 1.38);
    ctx.lineTo(r * 0.54, -r * 0.84);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Ruby jewel
    ctx.fillStyle = '#E04457';
    ctx.beginPath();
    ctx.arc(0, -r * 1.02, r * 0.1, 0, Math.PI * 2);
    ctx.fill();
  } else if (hat === 'wizard') {
    // Deep indigo starry wizard hat
    ctx.fillStyle = '#3B3F7A';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.84, r * 0.94, r * 0.22, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-r * 0.56, -r * 0.86);
    ctx.quadraticCurveTo(-r * 0.12, -r * 1.58, r * 0.34, -r * 1.82);
    ctx.quadraticCurveTo(r * 0.36, -r * 1.24, r * 0.56, -r * 0.86);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Gold band & tiny star
    ctx.fillStyle = '#F6C945';
    ctx.beginPath();
    ctx.arc(-r * 0.04, -r * 1.22, r * 0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();
}

export function drawRollingAnimal(ctx: CanvasRenderingContext2D, p: AnimalDrawParams): void {
  const { x, y, radius: r, angle, facing, scaleX, scaleY, vx, vy, time, hurtFlash, celebrating, config } = p;
  const pal = FUR_PALETTES[config.fur] ?? FUR_PALETTES.cream;

  ctx.save();
  ctx.translate(x, y);

  // Invulnerability blink after hurt
  if (hurtFlash && hurtFlash > 0 && Math.floor(hurtFlash * 16) % 2 === 0) {
    ctx.globalAlpha = 0.45;
  }

  // Flowing back outfit (cape / scarf ribbon) doesn't roll upside-down
  drawOutfitBack(ctx, config.outfit, r, vx, vy, facing, time);

  // Squash and stretch around the animal's center
  ctx.scale(scaleX, scaleY);

  // True physical rolling rotation!
  ctx.rotate(angle);

  // Tail behind body
  drawTail(ctx, config.species, r, pal, time);

  // Ears behind body
  drawEars(ctx, config.species, r, pal, time);

  // Main plump rolling circle body
  ctx.fillStyle = pal.base;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Species fur patterns & shading clipped inside body
  drawSpeciesMarkings(ctx, config.species, r, pal);

  // Crisp storybook ink border around body
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(2.2, r * 0.115);
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.stroke();

  // Front outfit layer (scarf collar, bowtie, apron, kimono, flowers)
  drawOutfitFront(ctx, config.outfit, r);

  // Cute face expression
  drawFace(ctx, config.face, config.species, r, facing, celebrating);

  // Adorable hat perched atop
  drawHat(ctx, config.hat, r);

  ctx.restore();
}

export function drawDribblingPaw(
  ctx: CanvasRenderingContext2D,
  animalX: number,
  animalY: number,
  animalRadius: number,
  facing: number,
  handGrow: number,
  ballX: number,
  ballY: number,
  ballRadius: number,
  config: CustomizationConfig
): void {
  if (handGrow <= 0.02) return;
  const pal = FUR_PALETTES[config.fur] ?? FUR_PALETTES.cream;

  // Shoulder anchored cleanly on the facing side of the animal's round body
  const shoulderX = animalX + facing * (animalRadius * 0.78);
  const shoulderY = animalY + animalRadius * 0.04;

  // Target paw position hovers right above the top of the basketball to pat/dribble it!
  const targetPawX = ballX - facing * 2;
  const targetPawY = Math.min(animalY + animalRadius * 0.55, ballY - ballRadius + 2);

  // Smooth spring interpolation as the little arm grows out from the body
  const t = Math.min(1, handGrow);
  const pawX = shoulderX + (targetPawX - shoulderX) * t;
  const pawY = shoulderY + (targetPawY - shoulderY) * t;

  // Soft curved elbow midpoint
  const ctrlX = (shoulderX + pawX) * 0.5 + facing * 6 * t;
  const ctrlY = Math.min(shoulderY, pawY) - 10 * t;

  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Chubby arm outline + fur fill
  ctx.beginPath();
  ctx.moveTo(shoulderX, shoulderY);
  ctx.quadraticCurveTo(ctrlX, ctrlY, pawX, pawY);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 11.5 * t;
  ctx.stroke();

  ctx.strokeStyle = pal.base;
  ctx.lineWidth = 6.5 * t;
  ctx.stroke();

  // Cute round paw / little hand at the end
  const pawR = 7.5 * t;
  ctx.translate(pawX, pawY);
  ctx.rotate(facing * 0.2);

  ctx.fillStyle = pal.base;
  ctx.strokeStyle = INK;
  ctx.lineWidth = Math.max(1.8, 2.2 * t);
  ctx.beginPath();
  ctx.ellipse(0, 0, pawR * 1.15, pawR * 0.85, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tiny cute toe beans / fingers on the dribbling hand
  ctx.fillStyle = pal.earInner;
  [-0.55, 0, 0.55].forEach((offset) => {
    ctx.beginPath();
    ctx.arc(offset * pawR, pawR * 0.22, pawR * 0.24, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore();
}

