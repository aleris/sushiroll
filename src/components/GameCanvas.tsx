import React, { useEffect, useRef } from 'react';
import { drawDribblingPaw, drawRollingAnimal } from '../game/animalRenderer';
import { soundEngine } from '../game/audio';
import { COINS_PER_SUSHI, MAX_JUMPS, PLAYER_RADIUS, WORLD_H, WORLD_W } from '../game/levels';
import {
  AmbientMote,
  createAmbientMotes,
  drawBackdrop,
  drawBasketball,
  drawBasketballHoop,
  drawBlock,
  drawBouncer,
  drawHazard,
  drawMovingPlatform,
  drawPatrolBarrel,
  drawSushi,
  preloadAllBackdrops,
} from '../game/worldRenderer';
import { CustomizationConfig, HudSnapshot, LevelDef, SushiKind } from '../game/types';

export interface VirtualControlState {
  left: boolean;
  right: boolean;
  jumpQueued: boolean;
}

interface GameCanvasProps {
  level: LevelDef;
  runKey: number;
  paused: boolean;
  customization: CustomizationConfig;
  virtualControlsRef: React.MutableRefObject<VirtualControlState>;
  onHudUpdate: (hud: HudSnapshot) => void;
  onSushiCollected: (coinsAwarded: number) => void;
  onLevelComplete: (elapsedTime: number, sushiCoins: number) => void;
  onGameOver: () => void;
  onPauseRequest: () => void;
  onQuickRestart: () => void;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  life: number;
  maxLife: number;
  kind: 'puff' | 'sparkle' | 'ring' | 'petal';
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

interface RuntimePatrol {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  radius: number;
  speed: number;
  dir: number;
  angle: number;
}

interface RuntimeMovingPlatform {
  originX: number;
  originY: number;
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  w: number;
  h: number;
  axis: 'x' | 'y';
  range: number;
  speed: number;
  phase: number;
}

interface RuntimeBasketball {
  state: 'waiting' | 'dribbling' | 'dunking' | 'scored';
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  scaleX: number;
  scaleY: number;
  handGrow: number;
  dribblePhase: number;
  prevBounceSin: number;
  netSwish: number;
  dunkTimer: number;
  bounceSoundCooldown: number;
}

interface DunkSushiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: SushiKind;
  life: number;
  maxLife: number;
}

const GRAVITY = 1320;
const MAX_FALL_SPEED = 760;
const MOVE_ACCEL_GROUND = 1850;
const MOVE_ACCEL_AIR = 1380;
const MAX_SPEED = 320;
const GROUND_FRICTION = 1520;
const AIR_DRAG = 240;
const JUMP_VELS = [-560, -530, -500, -475, -450];
const COYOTE_TIME = 0.11;
const JUMP_BUFFER_TIME = 0.1;
const MAX_HEARTS = 3;
const BALL_RADIUS = 14;
const DUNK_SUSHI_KINDS: SushiKind[] = ['nigiri', 'maki', 'tamago', 'ebi', 'dragon'];

export const GameCanvas: React.FC<GameCanvasProps> = ({
  level,
  runKey,
  paused,
  customization,
  virtualControlsRef,
  onHudUpdate,
  onSushiCollected,
  onLevelComplete,
  onGameOver,
  onPauseRequest,
  onQuickRestart,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  const customRef = useRef(customization);
  const callbacksRef = useRef({
    onHudUpdate,
    onSushiCollected,
    onLevelComplete,
    onGameOver,
    onPauseRequest,
    onQuickRestart,
  });

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    customRef.current = customization;
  }, [customization]);

  useEffect(() => {
    callbacksRef.current = {
      onHudUpdate,
      onSushiCollected,
      onLevelComplete,
      onGameOver,
      onPauseRequest,
      onQuickRestart,
    };
  }, [onHudUpdate, onSushiCollected, onLevelComplete, onGameOver, onPauseRequest, onQuickRestart]);

  useEffect(() => {
    preloadAllBackdrops();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Input state isolated from React
    const keys = { left: false, right: false };
    let jumpBuffer = 0;

    // Player runtime state
    const player = {
      x: level.spawn.x,
      y: level.spawn.y,
      vx: 0,
      vy: 0,
      angle: 0,
      facing: 1,
      scaleX: 1,
      scaleY: 1,
      onGround: false,
      coyoteTimer: 0,
      jumpsUsed: 0,
      invulnTimer: 0,
      hearts: MAX_HEARTS,
    };

    const collected = new Array<boolean>(level.sushi.length).fill(false);
    const totalSushi = level.sushi.length + (level.basketball ? level.basketball.rewardSushi : 0);
    let sushiCollectedCount = 0;
    let coinsEarnedThisRun = 0;
    let elapsedTime = 0;
    let simTime = 0;
    let hitstop = 0;
    let shake = 0;
    let levelCleared = false;
    let clearDelayTimer = 0;
    let gameOverTriggered = false;

    const basketball: RuntimeBasketball | null = level.basketball
      ? {
          state: 'waiting',
          x: level.basketball.ballStart.x,
          y: level.basketball.ballStart.y,
          vx: 0,
          vy: 0,
          angle: 0,
          scaleX: 1,
          scaleY: 1,
          handGrow: 0,
          dribblePhase: 0,
          prevBounceSin: 0,
          netSwish: 0,
          dunkTimer: 0,
          bounceSoundCooldown: 0,
        }
      : null;

    const bouncerSquish = new Array<number>(level.bouncers.length).fill(0);
    const patrols: RuntimePatrol[] = level.patrols.map((p) => ({
      ...p,
      dir: 1,
      angle: 0,
    }));
    const movingPlatforms: RuntimeMovingPlatform[] = level.movingPlatforms.map((mp) => ({
      originX: mp.x,
      originY: mp.y,
      x: mp.x,
      y: mp.y,
      prevX: mp.x,
      prevY: mp.y,
      w: mp.w,
      h: mp.h,
      axis: mp.axis,
      range: mp.range,
      speed: mp.speed,
      phase: mp.phase ?? 0,
    }));

    const particles: Particle[] = [];
    const floatingTexts: FloatingText[] = [];
    const dunkSushiBurst: DunkSushiParticle[] = [];
    const ambientMotes: AmbientMote[] = createAmbientMotes(22);

    const spawnPuffs = (x: number, y: number, count: number, color = '#FFF8EE') => {
      for (let i = 0; i < count; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 35 + Math.random() * 110;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 30,
          size: 4 + Math.random() * 5,
          color,
          life: 0.35 + Math.random() * 0.25,
          maxLife: 0.55,
          kind: 'puff',
        });
      }
    };

    const spawnJumpRing = (x: number, y: number) => {
      particles.push({
        x,
        y,
        vx: 0,
        vy: 15,
        size: 10,
        color: '#FFF9EC',
        life: 0.28,
        maxLife: 0.28,
        kind: 'ring',
      });
    };

    const spawnSparkles = (x: number, y: number, count: number, colors: string[]) => {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + Math.random() * 0.4;
        const sp = 70 + Math.random() * 165;
        particles.push({
          x,
          y,
          vx: Math.cos(a) * sp,
          vy: Math.sin(a) * sp - 55,
          size: 4 + Math.random() * 4.5,
          color: colors[i % colors.length],
          life: 0.45 + Math.random() * 0.35,
          maxLife: 0.8,
          kind: 'sparkle',
        });
      }
    };

    const pushHud = () => {
      callbacksRef.current.onHudUpdate({
        levelId: level.id,
        levelName: level.name,
        sushiCollected: sushiCollectedCount,
        sushiTotal: totalSushi,
        coinsEarnedThisRun,
        hearts: player.hearts,
        maxHearts: MAX_HEARTS,
        elapsedTime,
        jumpsRemaining: Math.max(0, MAX_JUMPS - player.jumpsUsed),
        maxJumps: MAX_JUMPS,
      });
    };

    pushHud();
    let hudSyncAccum = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Escape' || e.code === 'KeyP') {
        e.preventDefault();
        callbacksRef.current.onPauseRequest();
        return;
      }
      if (pausedRef.current) return;

      if (e.code === 'KeyR' && !e.repeat) {
        e.preventDefault();
        callbacksRef.current.onQuickRestart();
        return;
      }

      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        e.preventDefault();
        keys.left = true;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        e.preventDefault();
        keys.right = true;
      } else if (e.code === 'ArrowUp' || e.code === 'KeyW' || e.code === 'Space') {
        e.preventDefault();
        if (!e.repeat) {
          jumpBuffer = JUMP_BUFFER_TIME;
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
        keys.left = false;
      } else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
        keys.right = false;
      }
    };

    const clearInputs = () => {
      keys.left = false;
      keys.right = false;
      jumpBuffer = 0;
      virtualControlsRef.current.left = false;
      virtualControlsRef.current.right = false;
      virtualControlsRef.current.jumpQueued = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', clearInputs);

    const resolveCircleRect = (
      rx: number,
      ry: number,
      rw: number,
      rh: number
    ): { hit: boolean; nx: number; ny: number } => {
      const closestX = Math.max(rx, Math.min(player.x, rx + rw));
      const closestY = Math.max(ry, Math.min(player.y, ry + rh));
      const dx = player.x - closestX;
      const dy = player.y - closestY;
      const distSq = dx * dx + dy * dy;

      if (distSq >= PLAYER_RADIUS * PLAYER_RADIUS) {
        return { hit: false, nx: 0, ny: 0 };
      }

      let nx = 0;
      let ny = 0;
      let overlap = 0;

      if (distSq > 0.0001) {
        const dist = Math.sqrt(distSq);
        nx = dx / dist;
        ny = dy / dist;
        overlap = PLAYER_RADIUS - dist;
      } else {
        // Center is inside rect — push out along shallowest axis
        const penLeft = Math.abs(player.x - rx);
        const penRight = Math.abs(rx + rw - player.x);
        const penTop = Math.abs(player.y - ry);
        const penBottom = Math.abs(ry + rh - player.y);
        const minPen = Math.min(penLeft, penRight, penTop, penBottom);
        if (minPen === penTop) {
          ny = -1;
          overlap = penTop + PLAYER_RADIUS;
        } else if (minPen === penBottom) {
          ny = 1;
          overlap = penBottom + PLAYER_RADIUS;
        } else if (minPen === penLeft) {
          nx = -1;
          overlap = penLeft + PLAYER_RADIUS;
        } else {
          nx = 1;
          overlap = penRight + PLAYER_RADIUS;
        }
      }

      player.x += nx * overlap;
      player.y += ny * overlap;

      const vn = player.vx * nx + player.vy * ny;
      if (vn < 0) {
        // Landing feedback on vertical impact
        if (ny < -0.55 && -vn > 230) {
          const intensity = Math.min(1, (-vn - 200) / 500);
          player.scaleX = 1 + intensity * 0.28;
          player.scaleY = 1 - intensity * 0.26;
          spawnPuffs(player.x, player.y + PLAYER_RADIUS - 2, 5);
          soundEngine.playLand(intensity);
        }
        player.vx -= vn * nx;
        player.vy -= vn * ny;
      }

      return { hit: true, nx, ny };
    };

    const triggerHazardHit = () => {
      if (player.invulnTimer > 0 || levelCleared || gameOverTriggered) return;
      soundEngine.playHazard();
      hitstop = 0.055;
      shake = 9;
      spawnSparkles(player.x, player.y, 12, ['#FF6B6B', '#FFD166', '#FFF8E8']);

      player.hearts -= 1;
      pushHud();

      if (player.hearts <= 0) {
        gameOverTriggered = true;
        callbacksRef.current.onGameOver();
        return;
      }

      // Friendly respawn back at level start with brief invulnerability
      player.x = level.spawn.x;
      player.y = level.spawn.y;
      player.vx = 0;
      player.vy = -120;
      player.jumpsUsed = 0;
      player.invulnTimer = 1.35;
      player.scaleX = 0.82;
      player.scaleY = 1.22;
      if (basketball && level.basketball && basketball.state === 'dribbling') {
        basketball.state = 'waiting';
        basketball.x = level.basketball.ballStart.x;
        basketball.y = level.basketball.ballStart.y;
        basketball.vx = 0;
        basketball.vy = 0;
        basketball.handGrow = 0;
        basketball.scaleX = 1;
        basketball.scaleY = 1;
        basketball.dribblePhase = 0;
      }
      spawnPuffs(player.x, player.y, 8, '#FFE9C7');
    };

    const stepSimulation = (dt: number) => {
      simTime += dt;

      // Update particles & floating text even during clear celebration
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life -= dt;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === 'sparkle' || p.kind === 'petal') {
          p.vy += 260 * dt;
        } else if (p.kind === 'ring') {
          p.size += 115 * dt;
        }
      }

      for (let i = floatingTexts.length - 1; i >= 0; i--) {
        const ft = floatingTexts[i];
        ft.life -= dt;
        ft.y -= 48 * dt;
        if (ft.life <= 0) floatingTexts.splice(i, 1);
      }

      for (let i = dunkSushiBurst.length - 1; i >= 0; i--) {
        const ds = dunkSushiBurst[i];
        ds.life -= dt;
        if (ds.life <= 0) {
          dunkSushiBurst.splice(i, 1);
          continue;
        }
        ds.vy += 420 * dt;
        ds.x += ds.vx * dt;
        ds.y += ds.vy * dt;
      }

      if (basketball) {
        if (basketball.netSwish > 0) {
          basketball.netSwish = Math.max(0, basketball.netSwish - dt * 1.75);
        }
        basketball.scaleX += (1 - basketball.scaleX) * Math.min(1, dt * 14);
        basketball.scaleY += (1 - basketball.scaleY) * Math.min(1, dt * 14);

        if (basketball.state === 'dunking') {
          basketball.handGrow = Math.max(0, basketball.handGrow - dt * 5.2);
          basketball.vy += 860 * dt;
          basketball.y += basketball.vy * dt;
          basketball.angle += dt * 4.5;
          basketball.dunkTimer -= dt;
          if (basketball.dunkTimer <= 0) {
            basketball.state = 'scored';
            basketball.handGrow = 0;
            spawnPuffs(basketball.x, basketball.y, 6, '#FFF2D6');
          }
        }
      }

      // Decay camera shake
      if (shake > 0) shake = Math.max(0, shake - dt * 28);

      // Decay bouncer squish animations
      for (let i = 0; i < bouncerSquish.length; i++) {
        if (bouncerSquish[i] > 0) {
          bouncerSquish[i] = Math.max(0, bouncerSquish[i] - dt * 4.5);
        }
      }

      // Recover squash-and-stretch smoothly
      player.scaleX += (1 - player.scaleX) * Math.min(1, dt * 14);
      player.scaleY += (1 - player.scaleY) * Math.min(1, dt * 14);

      if (levelCleared) {
        clearDelayTimer -= dt;
        // Cute joyful celebration hops
        player.y += Math.sin(simTime * 14) * 0.4;
        if (clearDelayTimer <= 0 && !gameOverTriggered) {
          gameOverTriggered = true;
          callbacksRef.current.onLevelComplete(elapsedTime, coinsEarnedThisRun);
        }
        return;
      }

      if (gameOverTriggered) return;

      if (hitstop > 0) {
        hitstop -= dt;
        return;
      }

      elapsedTime += dt;
      if (player.invulnTimer > 0) player.invulnTimer = Math.max(0, player.invulnTimer - dt);

      // Consume virtual touch jump button edge
      if (virtualControlsRef.current.jumpQueued) {
        jumpBuffer = JUMP_BUFFER_TIME;
        virtualControlsRef.current.jumpQueued = false;
      }
      if (jumpBuffer > 0) jumpBuffer = Math.max(0, jumpBuffer - dt);

      // Update moving platforms
      for (const mp of movingPlatforms) {
        mp.prevX = mp.x;
        mp.prevY = mp.y;
        const offset = Math.sin(simTime * mp.speed + mp.phase) * mp.range;
        if (mp.axis === 'x') {
          mp.x = mp.originX + offset;
        } else {
          mp.y = mp.originY + offset;
        }
      }

      // Update patrolling bamboo barrels
      for (const pat of patrols) {
        const dx = pat.dir * pat.speed * dt;
        pat.x += dx;
        if (pat.x >= pat.maxX) {
          pat.x = pat.maxX;
          pat.dir = -1;
        } else if (pat.x <= pat.minX) {
          pat.x = pat.minX;
          pat.dir = 1;
        }
        pat.angle += dx / pat.radius;
      }

      // Horizontal rolling movement
      const moveLeft = keys.left || virtualControlsRef.current.left;
      const moveRight = keys.right || virtualControlsRef.current.right;
      const inputDir = (moveRight ? 1 : 0) - (moveLeft ? 1 : 0);

      if (inputDir !== 0) {
        player.facing = inputDir;
        const accel = player.onGround ? MOVE_ACCEL_GROUND : MOVE_ACCEL_AIR;
        player.vx += inputDir * accel * dt;
        if (Math.abs(player.vx) > MAX_SPEED) {
          player.vx = Math.sign(player.vx) * MAX_SPEED;
        }
      } else {
        const drag = player.onGround ? GROUND_FRICTION : AIR_DRAG;
        if (Math.abs(player.vx) <= drag * dt) {
          player.vx = 0;
        } else {
          player.vx -= Math.sign(player.vx) * drag * dt;
        }
      }

      // Coyote time management
      if (player.onGround) {
        player.coyoteTimer = COYOTE_TIME;
        player.jumpsUsed = 0;
      } else {
        player.coyoteTimer = Math.max(0, player.coyoteTimer - dt);
      }

      // Multi-tap jump execution (Up arrow repeated taps jump higher and higher!)
      if (jumpBuffer > 0) {
        const canGroundJump = player.coyoteTimer > 0 && player.jumpsUsed === 0;
        const canAirJump = player.jumpsUsed < MAX_JUMPS;

        if (canGroundJump || canAirJump) {
          const jumpIdx = canGroundJump ? 0 : Math.max(1, player.jumpsUsed);
          const baseVel = JUMP_VELS[Math.min(jumpIdx, JUMP_VELS.length - 1)];

          if (jumpIdx === 0) {
            player.vy = baseVel;
            player.jumpsUsed = 1;
            player.coyoteTimer = 0;
            player.onGround = false;
            spawnPuffs(player.x, player.y + PLAYER_RADIUS - 2, 6);
          } else {
            // Rapid taps stack upward boost nicely; rhythmic taps give clean crisp lift!
            player.vy = Math.max(-760, Math.min(baseVel, player.vy - 170));
            player.jumpsUsed = jumpIdx + 1;
            player.onGround = false;
            spawnJumpRing(player.x, player.y + PLAYER_RADIUS * 0.65);
            spawnPuffs(player.x, player.y + PLAYER_RADIUS * 0.5, 4, '#FFFDF7');
          }

          player.scaleX = 0.78;
          player.scaleY = 1.28;
          soundEngine.playJump(jumpIdx);
          jumpBuffer = 0;
          pushHud();
        }
      }

      // Gravity & integrate
      player.vy = Math.min(MAX_FALL_SPEED, player.vy + GRAVITY * dt);
      const prevX = player.x;
      player.x += player.vx * dt;
      player.y += player.vy * dt;

      // Keep strictly inside single static screen horizontal & ceiling bounds
      if (player.x < PLAYER_RADIUS) {
        player.x = PLAYER_RADIUS;
        if (player.vx < 0) player.vx = 0;
      } else if (player.x > WORLD_W - PLAYER_RADIUS) {
        player.x = WORLD_W - PLAYER_RADIUS;
        if (player.vx > 0) player.vx = 0;
      }
      if (player.y < PLAYER_RADIUS + 4) {
        player.y = PLAYER_RADIUS + 4;
        if (player.vy < 0) player.vy = 0;
      }

      // Resolve collisions with static earth/stone blocks & moving platforms
      player.onGround = false;
      let ridingPlatform: RuntimeMovingPlatform | null = null;

      for (let pass = 0; pass < 2; pass++) {
        for (const b of level.blocks) {
          const res = resolveCircleRect(b.x, b.y, b.w, b.h);
          if (res.hit && res.ny < -0.55) {
            player.onGround = true;
          }
        }
        for (const mp of movingPlatforms) {
          const res = resolveCircleRect(mp.x - mp.w / 2, mp.y, mp.w, mp.h);
          if (res.hit && res.ny < -0.55) {
            player.onGround = true;
            ridingPlatform = mp;
          }
        }
      }

      // Carry rolling animal smoothly along with moving platform
      if (ridingPlatform) {
        const pdx = ridingPlatform.x - ridingPlatform.prevX;
        const pdy = ridingPlatform.y - ridingPlatform.prevY;
        player.x = Math.max(PLAYER_RADIUS, Math.min(WORLD_W - PLAYER_RADIUS, player.x + pdx));
        player.y += pdy;
      }

      // True rolling rotation based on horizontal distance traveled
      const movedX = player.x - prevX;
      player.angle += movedX / PLAYER_RADIUS;

      // Gently settle cute-side-up when resting still on the ground
      if (player.onGround && Math.abs(player.vx) < 12 && inputDir === 0) {
        const target = Math.round(player.angle / (Math.PI * 2)) * (Math.PI * 2);
        player.angle += (target - player.angle) * Math.min(1, dt * 8);
      }

      // Check Mochi Bouncers
      for (let i = 0; i < level.bouncers.length; i++) {
        const b = level.bouncers[i];
        const cx = Math.max(b.x, Math.min(player.x, b.x + b.w));
        const cy = Math.max(b.y, Math.min(player.y, b.y + b.h));
        const d = Math.hypot(player.x - cx, player.y - cy);
        if (d < PLAYER_RADIUS + 2 && player.vy >= -40) {
          player.vy = b.power;
          player.onGround = false;
          player.jumpsUsed = 1; // Fresh 3 mid-air taps after mochi launch!
          player.scaleX = 0.72;
          player.scaleY = 1.36;
          bouncerSquish[i] = 1;
          soundEngine.playBounce();
          spawnSparkles(b.x + b.w / 2, b.y + 4, 8, ['#FFD4E2', '#FFF9F0', '#F593B0']);
          pushHud();
        }
      }

      // Check Sushi Collection
      for (let i = 0; i < level.sushi.length; i++) {
        if (collected[i]) continue;
        const s = level.sushi[i];
        const dist = Math.hypot(player.x - s.x, player.y - s.y);
        if (dist < PLAYER_RADIUS + 20) {
          collected[i] = true;
          sushiCollectedCount += 1;
          coinsEarnedThisRun += COINS_PER_SUSHI;
          soundEngine.playSushi(sushiCollectedCount);
          callbacksRef.current.onSushiCollected(COINS_PER_SUSHI);
          spawnSparkles(s.x, s.y, 14, ['#FFD447', '#FF8A5B', '#FFFDF5', '#9BE078']);
          floatingTexts.push({
            x: s.x,
            y: s.y - 16,
            text: `+${COINS_PER_SUSHI}`,
            color: '#FFE066',
            life: 0.75,
            maxLife: 0.75,
          });
          pushHud();

          if (sushiCollectedCount >= totalSushi) {
            levelCleared = true;
            clearDelayTimer = 0.65;
            soundEngine.playLevelComplete();
            spawnSparkles(player.x, player.y, 26, ['#FFD447', '#FF9EB5', '#FFFDF5', '#8BE08E']);
          }
        }
      }

      // Update Basketball Pickup, Dribbling Paw & Slam Dunk!
      if (basketball && level.basketball && !levelCleared) {
        const bDef = level.basketball;

        if (basketball.state === 'waiting') {
          basketball.x = bDef.ballStart.x;
          basketball.y = bDef.ballStart.y - Math.abs(Math.sin(simTime * 3.1)) * 4;

          if (Math.hypot(player.x - basketball.x, player.y - basketball.y) < PLAYER_RADIUS + BALL_RADIUS + 20) {
            basketball.state = 'dribbling';
            basketball.dribblePhase = Math.PI * 0.5;
            basketball.prevBounceSin = 1;
            basketball.scaleX = 1.18;
            basketball.scaleY = 0.84;
            soundEngine.playBallBounce();
            spawnPuffs(basketball.x, basketball.y + BALL_RADIUS, 6, '#FFD6A5');
          }
        } else if (basketball.state === 'dribbling') {
          basketball.handGrow = Math.min(1, basketball.handGrow + dt * 5.4);
          basketball.bounceSoundCooldown = Math.max(0, basketball.bounceSoundCooldown - dt);

          const speedRatio = Math.min(1, Math.abs(player.vx) / MAX_SPEED);
          const dribbleFreq = player.onGround ? 6.2 + speedRatio * 5.2 : 7.5;
          basketball.dribblePhase += dt * dribbleFreq;

          const desiredX = Math.max(
            BALL_RADIUS + 4,
            Math.min(WORLD_W - BALL_RADIUS - 4, player.x + player.facing * (PLAYER_RADIUS + 18))
          );
          basketball.x += (desiredX - basketball.x) * Math.min(1, dt * 16);

          const sinVal = Math.sin(basketball.dribblePhase);
          const bounceHeight = Math.abs(sinVal);

          if (basketball.prevBounceSin * sinVal <= 0) {
            basketball.scaleX = 1.22;
            basketball.scaleY = 0.78;
            if (player.onGround && basketball.bounceSoundCooldown <= 0) {
              basketball.bounceSoundCooldown = 0.22;
              if (Math.abs(player.vx) > 25) {
                soundEngine.playBallBounce();
                spawnPuffs(basketball.x, player.y + PLAYER_RADIUS, 2, '#FFF2DF');
              }
            }
          }
          basketball.prevBounceSin = sinVal;

          if (player.onGround) {
            const groundBallY = player.y + PLAYER_RADIUS - BALL_RADIUS;
            basketball.y = groundBallY - bounceHeight * 24;
          } else {
            basketball.y = player.y + 4 - bounceHeight * 12;
          }

          basketball.angle += (player.vx * dt) / BALL_RADIUS + dt * 2.8 * player.facing;

          // Slam dunk when animal and ball leap into the hoop!
          const hoop = bDef.hoop;
          const playerNearHoop = Math.hypot(player.x - hoop.x, player.y - hoop.y) < 46;
          const ballNearHoop = Math.hypot(basketball.x - hoop.x, basketball.y - hoop.y) < 38;

          if (playerNearHoop || ballNearHoop) {
            basketball.state = 'dunking';
            basketball.x = hoop.x;
            basketball.y = hoop.y - 2;
            basketball.vx = 0;
            basketball.vy = 210;
            basketball.dunkTimer = 0.48;
            basketball.netSwish = 1;
            basketball.scaleX = 0.85;
            basketball.scaleY = 1.22;

            player.vy = Math.min(player.vy, -240);
            player.scaleX = 1.22;
            player.scaleY = 0.82;

            hitstop = 0.045;
            shake = 7.5;
            soundEngine.playDunk();

            const reward = bDef.rewardSushi;
            const coinsAwarded = reward * COINS_PER_SUSHI;
            sushiCollectedCount += reward;
            coinsEarnedThisRun += coinsAwarded;
            callbacksRef.current.onSushiCollected(coinsAwarded);
            pushHud();

            spawnSparkles(hoop.x, hoop.y + 10, 26, ['#FFD447', '#FF8A5B', '#FFFDF5', '#9BE078']);
            floatingTexts.push({
              x: hoop.x,
              y: hoop.y - 28,
              text: `+${reward} SUSHI!`,
              color: '#FFE066',
              life: 1.15,
              maxLife: 1.15,
            });

            // 5 celebratory sushi pieces popping joyfully out of the basket!
            for (let i = 0; i < reward; i++) {
              const spread = (i - (reward - 1) / 2) * 58;
              dunkSushiBurst.push({
                x: hoop.x,
                y: hoop.y - 4,
                vx: spread + (Math.random() - 0.5) * 26,
                vy: -240 - Math.random() * 95,
                kind: DUNK_SUSHI_KINDS[i % DUNK_SUSHI_KINDS.length],
                life: 0.95 + i * 0.06,
                maxLife: 1.05,
              });
            }

            if (sushiCollectedCount >= totalSushi) {
              levelCleared = true;
              clearDelayTimer = 0.85;
              soundEngine.playLevelComplete();
              spawnSparkles(player.x, player.y, 26, ['#FFD447', '#FF9EB5', '#FFFDF5', '#8BE08E']);
            }
          }
        }
      }

      // Check Static Hazards (forgiving inner bounds)
      for (const h of level.hazards) {
        const padX = h.kind === 'spikes' ? 5 : 4;
        const padTop = h.kind === 'spikes' ? 5 : 8;
        const hx = h.x + padX;
        const hy = h.y + padTop;
        const hw = Math.max(4, h.w - padX * 2);
        const hh = Math.max(4, h.h - padTop);

        const cx = Math.max(hx, Math.min(player.x, hx + hw));
        const cy = Math.max(hy, Math.min(player.y, hy + hh));
        if (Math.hypot(player.x - cx, player.y - cy) < PLAYER_RADIUS - 2) {
          triggerHazardHit();
          break;
        }
      }

      // Check Patrol Barrels
      for (const pat of patrols) {
        const dist = Math.hypot(player.x - pat.x, player.y - pat.y);
        if (dist < PLAYER_RADIUS + pat.radius - 4) {
          triggerHazardHit();
          break;
        }
      }

      // Safety pit fall check
      if (player.y > WORLD_H + PLAYER_RADIUS + 20) {
        triggerHazardHit();
      }

      // Periodic HUD timer update (every 0.15s)
      hudSyncAccum += dt;
      if (hudSyncAccum >= 0.15) {
        hudSyncAccum = 0;
        pushHud();
      }
    };

    const render = () => {
      ctx.save();
      if (shake > 0.2) {
        const sx = (Math.random() - 0.5) * shake * 1.4;
        const sy = (Math.random() - 0.5) * shake * 1.4;
        ctx.translate(sx, sy);
      }

      // 1. Hand-painted storybook backdrop & drifting petals/fireflies
      drawBackdrop(ctx, level.theme, simTime, ambientMotes);

      // 1b. Bubbling wasabi basins tucked behind earth/stone bank borders
      for (const h of level.hazards) {
        if (h.kind === 'wasabi') {
          drawHazard(ctx, h, simTime);
        }
      }

      // 2. Earth & Stone terrain blocks
      for (const b of level.blocks) {
        drawBlock(ctx, b, level.theme);
      }

      // 3. Moving wooden platforms & guide tracks
      for (const mp of movingPlatforms) {
        drawMovingPlatform(ctx, mp.x, mp.y, mp.w, mp.h, mp.originX, mp.originY, mp.axis, mp.range);
      }

      // 4. Bouncy Sakura Mochi cushions
      for (let i = 0; i < level.bouncers.length; i++) {
        drawBouncer(ctx, level.bouncers[i], bouncerSquish[i]);
      }

      // 5. Surface hazards (bamboo thorns)
      for (const h of level.hazards) {
        if (h.kind !== 'wasabi') {
          drawHazard(ctx, h, simTime);
        }
      }

      // 6. Patrolling rolling barrels
      for (const pat of patrols) {
        drawPatrolBarrel(ctx, pat.x, pat.y, pat.radius, pat.angle);
      }

      // 7. Uncollected glistening Sushi
      for (let i = 0; i < level.sushi.length; i++) {
        if (!collected[i]) {
          drawSushi(ctx, level.sushi[i].x, level.sushi[i].y, level.sushi[i].kind, simTime, i);
        }
      }

      // 7b. Basketball Hoop & waiting/dunking ball (every 5th level)
      if (level.basketball && basketball) {
        if (basketball.state === 'dunking') {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, basketball.dunkTimer / 0.22));
          drawBasketball(
            ctx,
            basketball.x,
            basketball.y,
            BALL_RADIUS,
            basketball.angle,
            basketball.scaleX,
            basketball.scaleY,
            false
          );
          ctx.restore();
        }

        drawBasketballHoop(
          ctx,
          level.basketball.hoop,
          simTime,
          basketball.netSwish,
          basketball.state === 'dunking' || basketball.state === 'scored',
          basketball.state === 'dribbling'
        );

        if (basketball.state === 'waiting') {
          ctx.save();
          ctx.fillStyle = level.theme === 'night' ? 'rgba(8, 12, 20, 0.35)' : 'rgba(45, 30, 24, 0.2)';
          ctx.beginPath();
          ctx.ellipse(
            level.basketball.ballStart.x,
            level.basketball.ballStart.y + BALL_RADIUS + 2,
            BALL_RADIUS * 0.85,
            3.8,
            0,
            0,
            Math.PI * 2
          );
          ctx.fill();
          ctx.restore();

          drawBasketball(
            ctx,
            basketball.x,
            basketball.y,
            BALL_RADIUS,
            basketball.angle,
            basketball.scaleX,
            basketball.scaleY,
            true
          );
        }
      }

      // 8. Soft ground shadow directly under player when close to terrain
      ctx.save();
      ctx.fillStyle = level.theme === 'night' ? 'rgba(8, 12, 20, 0.35)' : 'rgba(45, 30, 24, 0.2)';
      ctx.beginPath();
      ctx.ellipse(player.x, player.y + PLAYER_RADIUS + 2, PLAYER_RADIUS * 0.78, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 9. Subtle air-jump pips directly beneath animal while airborne
      if (!player.onGround && !levelCleared) {
        const remaining = Math.max(0, MAX_JUMPS - player.jumpsUsed);
        const totalAirPips = MAX_JUMPS - 1;
        for (let i = 0; i < totalAirPips; i++) {
          const px = player.x + (i - (totalAirPips - 1) / 2) * 11;
          const py = player.y + PLAYER_RADIUS + 13;
          ctx.beginPath();
          ctx.arc(px, py, i < remaining ? 3.6 : 2.3, 0, Math.PI * 2);
          ctx.fillStyle = i < remaining ? '#FFF9E8' : 'rgba(255, 249, 232, 0.28)';
          ctx.fill();
          if (i < remaining) {
            ctx.strokeStyle = '#2D1E18';
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }

      // 10. Cute customized rolling animal!
      drawRollingAnimal(ctx, {
        x: player.x,
        y: player.y,
        radius: PLAYER_RADIUS,
        angle: player.angle,
        facing: player.facing,
        scaleX: player.scaleX,
        scaleY: player.scaleY,
        vx: player.vx,
        vy: player.vy,
        time: simTime,
        hurtFlash: player.invulnTimer,
        celebrating: levelCleared,
        config: customRef.current,
      });

      // 10b. Actively dribbled basketball + cute little growing paw!
      if (basketball && (basketball.state === 'dribbling' || (basketball.state === 'dunking' && basketball.handGrow > 0.02))) {
        if (basketball.state === 'dribbling') {
          if (player.onGround) {
            ctx.save();
            ctx.fillStyle = level.theme === 'night' ? 'rgba(8, 12, 20, 0.32)' : 'rgba(45, 30, 24, 0.18)';
            ctx.beginPath();
            ctx.ellipse(basketball.x, player.y + PLAYER_RADIUS + 1, BALL_RADIUS * 0.72, 3.4, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          drawBasketball(
            ctx,
            basketball.x,
            basketball.y,
            BALL_RADIUS,
            basketball.angle,
            basketball.scaleX,
            basketball.scaleY,
            false
          );
        }
        drawDribblingPaw(
          ctx,
          player.x,
          player.y,
          PLAYER_RADIUS,
          player.facing,
          basketball.handGrow,
          basketball.x,
          basketball.y,
          BALL_RADIUS,
          customRef.current
        );
      }

      // 11. Particles
      for (const p of particles) {
        const alpha = Math.max(0, p.life / p.maxLife);
        ctx.save();
        ctx.globalAlpha = alpha;
        if (p.kind === 'ring') {
          ctx.strokeStyle = p.color;
          ctx.lineWidth = 3 * alpha;
          ctx.beginPath();
          ctx.ellipse(p.x, p.y, p.size, p.size * 0.42, 0, 0, Math.PI * 2);
          ctx.stroke();
        } else if (p.kind === 'sparkle') {
          ctx.fillStyle = p.color;
          ctx.translate(p.x, p.y);
          ctx.rotate(simTime * 6);
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.35, -p.size * 0.35);
          ctx.lineTo(p.size, 0);
          ctx.lineTo(p.size * 0.35, p.size * 0.35);
          ctx.lineTo(0, p.size);
          ctx.lineTo(-p.size * 0.35, p.size * 0.35);
          ctx.lineTo(-p.size, 0);
          ctx.lineTo(-p.size * 0.35, -p.size * 0.35);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (0.4 + alpha * 0.6), 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 11b. Celebratory +5 sushi burst popping out of the basketball hoop!
      for (let i = 0; i < dunkSushiBurst.length; i++) {
        const ds = dunkSushiBurst[i];
        const alpha = Math.max(0, Math.min(1, (ds.life / ds.maxLife) * 2.2));
        ctx.save();
        ctx.globalAlpha = alpha;
        drawSushi(ctx, ds.x, ds.y, ds.kind, simTime, i + 10);
        ctx.restore();
      }

      // 12. Floating coin popups
      for (const ft of floatingTexts) {
        const alpha = Math.max(0, Math.min(1, (ft.life / ft.maxLife) * 1.4));
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.font = '800 18px Nunito, Plus Jakarta Sans, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#2D1E18';
        ctx.strokeText(ft.text, ft.x, ft.y);
        ctx.fillStyle = ft.color;
        ctx.fillText(ft.text, ft.x, ft.y);
        ctx.restore();
      }

      ctx.restore();
    };

    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      if (!pausedRef.current) {
        stepSimulation(dt);
      }
      render();
      rafId = window.requestAnimationFrame(frame);
    };

    rafId = window.requestAnimationFrame(frame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', clearInputs);
    };
  }, [level, runKey, virtualControlsRef]);

  return (
    <canvas
      ref={canvasRef}
      width={WORLD_W}
      height={WORLD_H}
      className="block w-full h-full object-contain"
    />
  );
};
