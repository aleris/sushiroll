export type GameScreen =
  | 'TITLE'
  | 'LEVEL_SELECT'
  | 'PLAYING'
  | 'PAUSED'
  | 'LEVEL_COMPLETE'
  | 'GAME_OVER'
  | 'SHOP';

export type SpeciesId = 'cat' | 'shiba' | 'bunny' | 'panda' | 'fox' | 'frog' | 'hamster';
export type FurId =
  | 'cream'
  | 'ginger'
  | 'sakura'
  | 'matcha'
  | 'sky'
  | 'lavender'
  | 'cocoa'
  | 'honey'
  | 'nori';
export type FaceId = 'happy' | 'sleepy' | 'hungry' | 'starry' | 'determined' | 'blush' | 'glasses';
export type HatId = 'none' | 'chef' | 'lotus' | 'straw' | 'beret' | 'mushroom' | 'crown' | 'wizard';
export type OutfitId = 'none' | 'scarf' | 'bowtie' | 'flowers' | 'apron' | 'kimono' | 'cape';

export type ShopCategory = 'species' | 'fur' | 'face' | 'hat' | 'outfit';

export interface CustomizationConfig {
  species: SpeciesId;
  fur: FurId;
  face: FaceId;
  hat: HatId;
  outfit: OutfitId;
}

export interface FurPalette {
  base: string;
  light: string;
  shade: string;
  belly: string;
  earInner: string;
  accent: string;
}

export interface ShopItem {
  id: string;
  category: ShopCategory;
  name: string;
  price: number;
  swatch?: string;
}

export type LevelTheme = 'meadow' | 'sunset' | 'night';

export type BlockKind = 'earth' | 'stone';

export interface Block {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: BlockKind;
}

export type HazardKind = 'spikes' | 'wasabi';

export interface StaticHazard {
  x: number;
  y: number;
  w: number;
  h: number;
  kind: HazardKind;
  orientation?: 'up' | 'down' | 'left' | 'right';
}

export interface PatrolHazard {
  x: number;
  y: number;
  minX: number;
  maxX: number;
  radius: number;
  speed: number;
}

export interface MovingPlatform {
  x: number;
  y: number;
  w: number;
  h: number;
  axis: 'x' | 'y';
  range: number;
  speed: number;
  phase?: number;
}

export interface Bouncer {
  x: number;
  y: number;
  w: number;
  h: number;
  power: number;
}

export type SushiKind = 'nigiri' | 'maki' | 'tamago' | 'ebi' | 'dragon';

export interface SushiSpawn {
  x: number;
  y: number;
  kind: SushiKind;
}

export interface BasketballChallenge {
  ballStart: { x: number; y: number };
  hoop: { x: number; y: number; side: 'left' | 'right' };
  rewardSushi: number;
}

export interface LevelDef {
  id: number;
  name: string;
  difficultyLabel: string;
  hint?: string;
  theme: LevelTheme;
  spawn: { x: number; y: number };
  clearBonus: number;
  blocks: Block[];
  hazards: StaticHazard[];
  patrols: PatrolHazard[];
  movingPlatforms: MovingPlatform[];
  bouncers: Bouncer[];
  sushi: SushiSpawn[];
  basketball?: BasketballChallenge;
}

export interface SaveData {
  coins: number;
  unlocked: {
    species: SpeciesId[];
    fur: FurId[];
    face: FaceId[];
    hat: HatId[];
    outfit: OutfitId[];
  };
  equipped: CustomizationConfig;
  completedLevels: number[];
  bestTimes: Record<number, number>;
  muted: boolean;
}

export interface HudSnapshot {
  levelId: number;
  levelName: string;
  sushiCollected: number;
  sushiTotal: number;
  coinsEarnedThisRun: number;
  hearts: number;
  maxHearts: number;
  elapsedTime: number;
  jumpsRemaining: number;
  maxJumps: number;
}

export interface LevelCompleteInfo {
  levelId: number;
  levelName: string;
  sushiCoins: number;
  bonusCoins: number;
  isFirstClear: boolean;
  elapsedTime: number;
  hasNextLevel: boolean;
}
