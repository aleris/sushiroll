import React, { useEffect, useRef } from 'react';
import { drawRollingAnimal } from '../game/animalRenderer';
import { CustomizationConfig } from '../game/types';

interface AnimalPreviewCanvasProps {
  config: CustomizationConfig;
  size?: number;
  animateRoll?: boolean;
  className?: string;
}

export const AnimalPreviewCanvas: React.FC<AnimalPreviewCanvasProps> = ({
  config,
  size = 180,
  animateRoll = true,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const configRef = useRef(config);

  useEffect(() => {
    configRef.current = config;
  }, [config]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const t = (now - start) / 1000;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, size, size);

      const cx = size / 2;
      const cy = size * 0.57;
      const r = size * 0.255;

      // Gentle playful hop & playful tilt
      const hopPhase = animateRoll ? Math.abs(Math.sin(t * 2.4)) : 0;
      const hopY = -hopPhase * size * 0.08;
      const angle = animateRoll ? Math.sin(t * 1.9) * 0.26 : 0;
      const scaleY = 1 + (hopPhase > 0.15 ? 0.05 : -0.04);
      const scaleX = 2 - scaleY;

      // Ground soft shadow
      ctx.fillStyle = 'rgba(45, 30, 24, 0.14)';
      ctx.beginPath();
      ctx.ellipse(
        cx,
        cy + r + size * 0.04,
        r * (1 - hopPhase * 0.2),
        size * 0.036,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();

      drawRollingAnimal(ctx, {
        x: cx,
        y: cy + hopY,
        radius: r,
        angle,
        facing: 1,
        scaleX,
        scaleY,
        vx: animateRoll ? 90 : 0,
        vy: 0,
        time: t,
        config: configRef.current,
      });

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [size, animateRoll]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className={className}
    />
  );
};
