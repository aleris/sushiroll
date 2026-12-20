import { LevelDef } from './types';

export const WORLD_W = 1280;
export const WORLD_H = 720;
export const PLAYER_RADIUS = 22;
export const MAX_JUMPS = 5; // 1 ground jump + 4 mid-air taps
export const COINS_PER_SUSHI = 1;

export const LEVELS: LevelDef[] = [
  {
    id: 1,
    name: 'Poiana Începătorilor',
    difficultyLabel: 'Foarte ușor',
    hint: 'Folosește ← → pentru a te rostogoli și apasă ↑ de mai multe ori pentru a sări tot mai sus!',
    theme: 'meadow',
    spawn: { x: 100, y: 604 },
    clearBonus: 3,
    blocks: [
      // Full earth ground
      { x: 0, y: 640, w: 1280, h: 80, kind: 'earth' },
      // Gentle stepping earth mound
      { x: 240, y: 560, w: 150, h: 80, kind: 'earth' },
      // Cozy stone arch (92px clearance underneath to roll right through!)
      { x: 480, y: 508, w: 230, h: 40, kind: 'stone' },
      // Left floating stone perch (optional playground)
      { x: 110, y: 410, w: 150, h: 36, kind: 'stone' },
      // Right stepping earth terraces
      { x: 790, y: 536, w: 150, h: 104, kind: 'earth' },
      { x: 980, y: 440, w: 220, h: 200, kind: 'earth' },
    ],
    hazards: [],
    patrols: [],
    movingPlatforms: [],
    bouncers: [],
    sushi: [
      { x: 315, y: 522, kind: 'nigiri' },
      { x: 595, y: 604, kind: 'maki' },
      { x: 595, y: 470, kind: 'tamago' },
      { x: 865, y: 498, kind: 'ebi' },
      { x: 1090, y: 344, kind: 'dragon' },
    ],
  },

  {
    id: 2,
    name: 'Cărarea de Piatră',
    difficultyLabel: 'Ușor',
    hint: 'Sari peste spinii de bambus și explorează blocurile înalte de piatră!',
    theme: 'meadow',
    spawn: { x: 90, y: 604 },
    clearBonus: 4,
    blocks: [
      { x: 0, y: 640, w: 1280, h: 80, kind: 'earth' },
      { x: 220, y: 560, w: 130, h: 80, kind: 'earth' },
      // Elevated stone corridor (96px roll-under gap)
      { x: 520, y: 500, w: 250, h: 44, kind: 'stone' },
      // Right ascending stone blocks
      { x: 940, y: 540, w: 120, h: 100, kind: 'stone' },
      { x: 1090, y: 430, w: 160, h: 210, kind: 'stone' },
      // Upper stone shelves
      { x: 780, y: 340, w: 170, h: 36, kind: 'stone' },
      { x: 370, y: 315, w: 185, h: 36, kind: 'stone' },
      { x: 110, y: 390, w: 140, h: 36, kind: 'earth' },
    ],
    hazards: [
      { x: 396, y: 616, w: 78, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 816, y: 616, w: 78, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [],
    bouncers: [],
    sushi: [
      { x: 285, y: 522, kind: 'nigiri' },
      { x: 645, y: 604, kind: 'maki' },
      { x: 645, y: 462, kind: 'tamago' },
      { x: 1170, y: 392, kind: 'ebi' },
      { x: 865, y: 302, kind: 'nigiri' },
      { x: 462, y: 277, kind: 'dragon' },
    ],
  },

  {
    id: 3,
    name: 'Terasele de Bambus',
    difficultyLabel: 'Ușurel',
    hint: 'Rostogolește-te pe sub zidurile de piatră și urcă cu sărituri repetate!',
    theme: 'meadow',
    spawn: { x: 86, y: 604 },
    clearBonus: 4,
    blocks: [
      { x: 0, y: 640, w: 1280, h: 80, kind: 'earth' },
      { x: 210, y: 545, w: 140, h: 95, kind: 'earth' },
      // Hanging stone wall with 94px roll-under tunnel
      { x: 486, y: 366, w: 48, h: 180, kind: 'stone' },
      // Flanking ledges
      { x: 260, y: 390, w: 150, h: 36, kind: 'stone' },
      { x: 600, y: 492, w: 170, h: 36, kind: 'stone' },
      // High-left earth shelf
      { x: 70, y: 252, w: 180, h: 40, kind: 'earth' },
      // Right stepping blocks
      { x: 850, y: 560, w: 120, h: 80, kind: 'earth' },
      { x: 1080, y: 468, w: 165, h: 172, kind: 'stone' },
      // High-right & center shrine
      { x: 820, y: 325, w: 185, h: 36, kind: 'stone' },
      { x: 515, y: 214, w: 180, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 382, y: 616, w: 72, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 774, y: 616, w: 66, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 988, y: 616, w: 74, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [],
    bouncers: [],
    sushi: [
      { x: 510, y: 604, kind: 'maki' },
      { x: 335, y: 352, kind: 'nigiri' },
      { x: 685, y: 454, kind: 'tamago' },
      { x: 160, y: 214, kind: 'ebi' },
      { x: 1162, y: 430, kind: 'nigiri' },
      { x: 912, y: 287, kind: 'maki' },
      { x: 605, y: 176, kind: 'dragon' },
    ],
  },

  {
    id: 4,
    name: 'Pernele Mochi',
    difficultyLabel: 'Moderat',
    hint: 'Pernele roz Mochi te aruncă sus în aer! Ferește-te de bălțile de wasabi!',
    theme: 'sunset',
    spawn: { x: 88, y: 584 },
    clearBonus: 5,
    blocks: [
      // Left earth bank
      { x: 0, y: 620, w: 330, h: 100, kind: 'earth' },
      // Center earth island
      { x: 550, y: 600, w: 180, h: 120, kind: 'earth' },
      // Right earth bank
      { x: 950, y: 620, w: 330, h: 100, kind: 'earth' },
      // Stone stepping islands over wasabi
      { x: 375, y: 495, w: 135, h: 36, kind: 'stone' },
      { x: 775, y: 475, w: 135, h: 36, kind: 'stone' },
      // Left staircase to balcony
      { x: 135, y: 495, w: 110, h: 36, kind: 'earth' },
      { x: 80, y: 355, w: 185, h: 36, kind: 'stone' },
      // High center stone shrine
      { x: 530, y: 345, w: 220, h: 40, kind: 'stone' },
      // Right temple ledges
      { x: 970, y: 460, w: 120, h: 36, kind: 'stone' },
      { x: 960, y: 282, w: 210, h: 40, kind: 'stone' },
    ],
    hazards: [
      { x: 330, y: 664, w: 220, h: 56, kind: 'wasabi' },
      { x: 730, y: 664, w: 220, h: 56, kind: 'wasabi' },
    ],
    patrols: [],
    movingPlatforms: [],
    bouncers: [
      { x: 604, y: 576, w: 72, h: 24, power: -700 },
      { x: 1126, y: 596, w: 72, h: 24, power: -710 },
    ],
    sushi: [
      { x: 442, y: 457, kind: 'nigiri' },
      { x: 640, y: 307, kind: 'tamago' },
      { x: 640, y: 196, kind: 'dragon' },
      { x: 172, y: 317, kind: 'maki' },
      { x: 842, y: 437, kind: 'ebi' },
      { x: 1030, y: 422, kind: 'nigiri' },
      { x: 1065, y: 244, kind: 'tamago' },
    ],
  },

  {
    id: 5,
    name: 'Podul din Vale',
    difficultyLabel: 'Moderat+',
    hint: 'Apropie-te de mingea de baschet și aruncă-te cu ea în coș pentru +5 sushi!',
    theme: 'sunset',
    spawn: { x: 88, y: 544 },
    clearBonus: 5,
    blocks: [
      // Left cliff
      { x: 0, y: 580, w: 220, h: 140, kind: 'earth' },
      // Right cliff
      { x: 1060, y: 580, w: 220, h: 140, kind: 'earth' },
      // Valley stone pillars
      { x: 360, y: 530, w: 96, h: 190, kind: 'stone' },
      { x: 824, y: 530, w: 96, h: 190, kind: 'stone' },
      // Center floating stone island
      { x: 565, y: 430, w: 150, h: 40, kind: 'stone' },
      // Left upper climb
      { x: 235, y: 445, w: 90, h: 32, kind: 'stone' },
      { x: 55, y: 326, w: 175, h: 40, kind: 'earth' },
      // Right upper temple
      { x: 1065, y: 298, w: 180, h: 40, kind: 'stone' },
    ],
    hazards: [
      { x: 220, y: 672, w: 840, h: 48, kind: 'wasabi' },
      { x: 1086, y: 556, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [
      { x: 640, y: 565, w: 112, h: 24, axis: 'x', range: 115, speed: 1.25, phase: 0 },
      { x: 640, y: 270, w: 120, h: 24, axis: 'x', range: 215, speed: 1.05, phase: 1.2 },
      { x: 968, y: 420, w: 88, h: 24, axis: 'y', range: 110, speed: 1.35, phase: 0.4 },
    ],
    bouncers: [],
    sushi: [
      { x: 408, y: 492, kind: 'nigiri' },
      { x: 872, y: 492, kind: 'maki' },
      { x: 640, y: 392, kind: 'tamago' },
      { x: 465, y: 220, kind: 'ebi' },
      { x: 815, y: 220, kind: 'nigiri' },
      { x: 142, y: 288, kind: 'maki' },
      { x: 1155, y: 260, kind: 'dragon' },
      { x: 640, y: 525, kind: 'ebi' },
    ],
    basketball: {
      ballStart: { x: 174, y: 564 },
      hoop: { x: 1190, y: 466, side: 'right' },
      rewardSushi: 5,
    },
  },

  {
    id: 6,
    name: 'Labirintul de Piatră',
    difficultyLabel: 'Provocator',
    hint: 'Găsește toate tunelurile și camerele ascunse printre blocurile de piatră!',
    theme: 'sunset',
    spawn: { x: 82, y: 614 },
    clearBonus: 6,
    blocks: [
      { x: 0, y: 650, w: 1280, h: 70, kind: 'earth' },
      // Lower-left tunnel roof (90px gap below)
      { x: 180, y: 520, w: 260, h: 40, kind: 'stone' },
      // Vertical stone divider (90px gap below)
      { x: 440, y: 360, w: 44, h: 200, kind: 'stone' },
      // Upper-left rooms
      { x: 40, y: 382, w: 175, h: 36, kind: 'earth' },
      { x: 225, y: 234, w: 175, h: 36, kind: 'stone' },
      // Center pedestal with Mochi bouncer
      { x: 520, y: 570, w: 112, h: 80, kind: 'stone' },
      // Center-high stone bridges
      { x: 515, y: 356, w: 210, h: 36, kind: 'stone' },
      { x: 530, y: 186, w: 180, h: 36, kind: 'stone' },
      // Right labyrinth shelves
      { x: 750, y: 598, w: 96, h: 52, kind: 'earth' },
      { x: 770, y: 486, w: 220, h: 36, kind: 'stone' },
      { x: 1110, y: 506, w: 130, h: 36, kind: 'stone' },
      { x: 925, y: 312, w: 195, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 274, y: 626, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 42, y: 358, w: 52, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 646, y: 626, w: 76, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 842, y: 462, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 904, y: 626, w: 68, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [],
    bouncers: [{ x: 540, y: 546, w: 72, h: 24, power: -720 }],
    sushi: [
      { x: 386, y: 614, kind: 'maki' },
      { x: 148, y: 344, kind: 'nigiri' },
      { x: 312, y: 196, kind: 'ebi' },
      { x: 620, y: 318, kind: 'tamago' },
      { x: 620, y: 148, kind: 'dragon' },
      { x: 952, y: 448, kind: 'nigiri' },
      { x: 1055, y: 614, kind: 'maki' },
      { x: 1022, y: 274, kind: 'ebi' },
    ],
  },

  {
    id: 7,
    name: 'Noaptea Felinarelor',
    difficultyLabel: 'Greu',
    hint: 'Atenție la butoiașele de bambus care se rostogolesc pe terase!',
    theme: 'night',
    spawn: { x: 84, y: 604 },
    clearBonus: 7,
    blocks: [
      // Left & right earth grounds
      { x: 0, y: 640, w: 480, h: 80, kind: 'earth' },
      { x: 800, y: 640, w: 480, h: 80, kind: 'earth' },
      // Mid-left patrol terrace
      { x: 155, y: 454, w: 350, h: 36, kind: 'stone' },
      // High-left lantern shelf
      { x: 55, y: 268, w: 165, h: 36, kind: 'stone' },
      // Center-high stone bridge
      { x: 485, y: 294, w: 310, h: 36, kind: 'stone' },
      // Right stepping stone with mochi bouncer
      { x: 830, y: 492, w: 110, h: 34, kind: 'stone' },
      // High-right sanctuary
      { x: 995, y: 350, w: 220, h: 40, kind: 'earth' },
    ],
    hazards: [
      { x: 480, y: 668, w: 320, h: 52, kind: 'wasabi' },
      { x: 610, y: 270, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 320, y: 432, minX: 185, maxX: 475, radius: 22, speed: 130 },
      { x: 1020, y: 618, minX: 835, maxX: 1225, radius: 22, speed: 150 },
    ],
    movingPlatforms: [
      { x: 640, y: 560, w: 118, h: 24, axis: 'x', range: 95, speed: 1.45, phase: 0 },
    ],
    bouncers: [{ x: 849, y: 468, w: 72, h: 24, power: -710 }],
    sushi: [
      { x: 235, y: 414, kind: 'nigiri' },
      { x: 425, y: 414, kind: 'maki' },
      { x: 950, y: 604, kind: 'tamago' },
      { x: 1165, y: 604, kind: 'ebi' },
      { x: 640, y: 512, kind: 'nigiri' },
      { x: 138, y: 230, kind: 'maki' },
      { x: 535, y: 256, kind: 'ebi' },
      { x: 745, y: 256, kind: 'tamago' },
      { x: 1105, y: 248, kind: 'dragon' },
    ],
  },

  {
    id: 8,
    name: 'Templul Marelui Sushi',
    difficultyLabel: 'Greu+',
    hint: 'Adună toate cele 10 sushi-uri din templul luminat de felinare!',
    theme: 'night',
    spawn: { x: 78, y: 612 },
    clearBonus: 7,
    blocks: [
      // Bottom earth/stone chambers separated by wasabi
      { x: 0, y: 648, w: 280, h: 72, kind: 'earth' },
      { x: 450, y: 628, w: 380, h: 92, kind: 'stone' },
      { x: 1000, y: 648, w: 280, h: 72, kind: 'earth' },
      // Left wing
      { x: 175, y: 540, w: 92, h: 32, kind: 'stone' },
      { x: 285, y: 478, w: 145, h: 36, kind: 'earth' },
      { x: 195, y: 242, w: 200, h: 36, kind: 'stone' },
      // Center chamber & top altar
      { x: 560, y: 478, w: 160, h: 36, kind: 'stone' },
      { x: 580, y: 178, w: 120, h: 32, kind: 'stone' },
      // Right wing
      { x: 850, y: 478, w: 145, h: 36, kind: 'earth' },
      { x: 1015, y: 382, w: 220, h: 36, kind: 'stone' },
      { x: 885, y: 242, w: 210, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 280, y: 676, w: 170, h: 44, kind: 'wasabi' },
      { x: 830, y: 676, w: 170, h: 44, kind: 'wasabi' },
      { x: 266, y: 218, w: 58, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 606, minX: 482, maxX: 798, radius: 22, speed: 160 },
      { x: 990, y: 220, minX: 912, maxX: 1068, radius: 20, speed: 118 },
    ],
    movingPlatforms: [
      { x: 94, y: 392, w: 86, h: 24, axis: 'y', range: 112, speed: 1.45, phase: 0 },
      { x: 640, y: 330, w: 112, h: 24, axis: 'x', range: 105, speed: 1.4, phase: 0.7 },
    ],
    bouncers: [
      { x: 604, y: 454, w: 72, h: 24, power: -710 },
      { x: 1154, y: 624, w: 72, h: 24, power: -720 },
    ],
    sushi: [
      { x: 640, y: 586, kind: 'tamago' },
      { x: 358, y: 440, kind: 'nigiri' },
      { x: 228, y: 204, kind: 'maki' },
      { x: 362, y: 204, kind: 'ebi' },
      { x: 922, y: 440, kind: 'nigiri' },
      { x: 1125, y: 344, kind: 'maki' },
      { x: 990, y: 168, kind: 'ebi' },
      { x: 525, y: 288, kind: 'tamago' },
      { x: 755, y: 288, kind: 'nigiri' },
      { x: 640, y: 136, kind: 'dragon' },
    ],
  },

  {
    id: 9,
    name: 'Grădina Suspendată',
    difficultyLabel: 'Provocator',
    hint: 'Folosește pernele Mochi și platforma de lemn pentru a zbura peste pârâul de wasabi!',
    theme: 'meadow',
    spawn: { x: 82, y: 584 },
    clearBonus: 8,
    blocks: [
      // Left & right earth hills
      { x: 0, y: 620, w: 260, h: 100, kind: 'earth' },
      { x: 1020, y: 620, w: 260, h: 100, kind: 'earth' },
      // Central low stone pier
      { x: 560, y: 604, w: 160, h: 116, kind: 'stone' },
      // Mid-level suspended garden islands
      { x: 240, y: 458, w: 170, h: 36, kind: 'earth' },
      { x: 870, y: 458, w: 170, h: 36, kind: 'earth' },
      // High stone sky gardens
      { x: 60, y: 274, w: 175, h: 36, kind: 'stone' },
      { x: 465, y: 264, w: 350, h: 36, kind: 'stone' },
      { x: 1045, y: 274, w: 175, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 260, y: 668, w: 300, h: 52, kind: 'wasabi' },
      { x: 720, y: 668, w: 300, h: 52, kind: 'wasabi' },
      { x: 610, y: 240, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [
      { x: 640, y: 420, w: 120, h: 24, axis: 'x', range: 135, speed: 1.35, phase: 0 },
    ],
    bouncers: [
      { x: 150, y: 596, w: 72, h: 24, power: -720 },
      { x: 604, y: 580, w: 72, h: 24, power: -740 },
      { x: 1058, y: 596, w: 72, h: 24, power: -720 },
    ],
    sushi: [
      { x: 325, y: 420, kind: 'nigiri' },
      { x: 955, y: 420, kind: 'maki' },
      { x: 640, y: 372, kind: 'tamago' },
      { x: 148, y: 236, kind: 'ebi' },
      { x: 530, y: 226, kind: 'nigiri' },
      { x: 750, y: 226, kind: 'maki' },
      { x: 1132, y: 236, kind: 'ebi' },
      { x: 360, y: 560, kind: 'tamago' },
      { x: 640, y: 158, kind: 'dragon' },
    ],
  },

  {
    id: 10,
    name: 'Tunelurile de Smarald',
    difficultyLabel: 'Provocator+',
    hint: 'Ia mingea de baschet de pe etajul central și dă coș sus pentru +5 sushi!',
    theme: 'meadow',
    spawn: { x: 80, y: 614 },
    clearBonus: 8,
    blocks: [
      // Full earth floor
      { x: 0, y: 650, w: 1280, h: 70, kind: 'earth' },
      // First gallery ceiling (96px clearance underneath)
      { x: 140, y: 514, w: 420, h: 40, kind: 'earth' },
      // Right gallery ceiling (96px clearance underneath)
      { x: 720, y: 514, w: 420, h: 40, kind: 'earth' },
      // Second floor stone corridors
      { x: 40, y: 362, w: 300, h: 38, kind: 'stone' },
      { x: 470, y: 362, w: 340, h: 38, kind: 'stone' },
      { x: 940, y: 362, w: 300, h: 38, kind: 'stone' },
      // Top canopy stone roofs
      { x: 220, y: 214, w: 260, h: 34, kind: 'stone' },
      { x: 800, y: 214, w: 260, h: 34, kind: 'stone' },
    ],
    hazards: [
      { x: 295, y: 626, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 925, y: 626, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 180, y: 490, w: 58, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 1040, y: 490, w: 58, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 610, y: 338, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 628, minX: 480, maxX: 800, radius: 22, speed: 140 },
    ],
    movingPlatforms: [],
    bouncers: [],
    sushi: [
      { x: 215, y: 612, kind: 'maki' },
      { x: 1065, y: 612, kind: 'nigiri' },
      { x: 410, y: 476, kind: 'tamago' },
      { x: 870, y: 476, kind: 'ebi' },
      { x: 165, y: 324, kind: 'nigiri' },
      { x: 1115, y: 324, kind: 'maki' },
      { x: 350, y: 176, kind: 'ebi' },
      { x: 930, y: 176, kind: 'tamago' },
      { x: 640, y: 142, kind: 'dragon' },
    ],
    basketball: {
      ballStart: { x: 525, y: 346 },
      hoop: { x: 640, y: 236, side: 'right' },
      rewardSushi: 5,
    },
  },

  {
    id: 11,
    name: 'Turnurile Apusului',
    difficultyLabel: 'Greu',
    hint: 'Trei turnuri de piatră unite prin poduri mișcătoare — urcă până în vârf!',
    theme: 'sunset',
    spawn: { x: 110, y: 584 },
    clearBonus: 9,
    blocks: [
      // Left tower base & tiers
      { x: 0, y: 620, w: 260, h: 100, kind: 'stone' },
      { x: 40, y: 444, w: 210, h: 36, kind: 'stone' },
      { x: 55, y: 268, w: 190, h: 36, kind: 'stone' },
      // Center tower base & tiers
      { x: 485, y: 620, w: 310, h: 100, kind: 'stone' },
      { x: 505, y: 432, w: 270, h: 36, kind: 'stone' },
      { x: 550, y: 226, w: 180, h: 36, kind: 'stone' },
      // Right tower base & tiers
      { x: 1020, y: 620, w: 260, h: 100, kind: 'stone' },
      { x: 1030, y: 444, w: 210, h: 36, kind: 'stone' },
      { x: 1035, y: 268, w: 190, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 260, y: 672, w: 225, h: 48, kind: 'wasabi' },
      { x: 795, y: 672, w: 225, h: 48, kind: 'wasabi' },
      { x: 118, y: 420, w: 54, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 1108, y: 420, w: 54, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 598, minX: 515, maxX: 765, radius: 22, speed: 150 },
      { x: 640, y: 410, minX: 532, maxX: 748, radius: 20, speed: 135 },
    ],
    movingPlatforms: [
      { x: 372, y: 525, w: 104, h: 24, axis: 'y', range: 115, speed: 1.4, phase: 0 },
      { x: 908, y: 525, w: 104, h: 24, axis: 'y', range: 115, speed: 1.4, phase: 2.2 },
    ],
    bouncers: [],
    sushi: [
      { x: 640, y: 582, kind: 'nigiri' },
      { x: 1150, y: 582, kind: 'maki' },
      { x: 82, y: 406, kind: 'tamago' },
      { x: 1198, y: 406, kind: 'ebi' },
      { x: 640, y: 376, kind: 'nigiri' },
      { x: 372, y: 345, kind: 'maki' },
      { x: 908, y: 345, kind: 'tamago' },
      { x: 150, y: 230, kind: 'ebi' },
      { x: 1130, y: 230, kind: 'nigiri' },
      { x: 640, y: 186, kind: 'dragon' },
    ],
  },

  {
    id: 12,
    name: 'Cascada de Wasabi',
    difficultyLabel: 'Greu',
    hint: 'Folosește perna centrală și lifturile laterale pentru a ocoli marele bazin de wasabi!',
    theme: 'sunset',
    spawn: { x: 82, y: 524 },
    clearBonus: 9,
    blocks: [
      // Left & right high rocky cliffs
      { x: 0, y: 560, w: 195, h: 160, kind: 'earth' },
      { x: 1085, y: 560, w: 195, h: 160, kind: 'earth' },
      // Center narrow island in the gorge
      { x: 568, y: 590, w: 144, h: 130, kind: 'stone' },
      // Stepped floating ledges
      { x: 265, y: 465, w: 150, h: 36, kind: 'stone' },
      { x: 865, y: 465, w: 150, h: 36, kind: 'stone' },
      { x: 430, y: 332, w: 155, h: 36, kind: 'earth' },
      { x: 695, y: 332, w: 155, h: 36, kind: 'earth' },
      // High corners & top crown
      { x: 45, y: 256, w: 150, h: 36, kind: 'stone' },
      { x: 1085, y: 256, w: 150, h: 36, kind: 'stone' },
      { x: 565, y: 182, w: 150, h: 34, kind: 'stone' },
    ],
    hazards: [
      { x: 195, y: 672, w: 373, h: 48, kind: 'wasabi' },
      { x: 712, y: 672, w: 373, h: 48, kind: 'wasabi' },
      { x: 312, y: 441, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 912, y: 441, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [],
    movingPlatforms: [
      { x: 252, y: 350, w: 92, h: 24, axis: 'y', range: 82, speed: 1.45, phase: 0.4 },
      { x: 1028, y: 350, w: 92, h: 24, axis: 'y', range: 82, speed: 1.45, phase: 2.0 },
    ],
    bouncers: [
      { x: 604, y: 566, w: 72, h: 24, power: -750 },
    ],
    sushi: [
      { x: 1180, y: 522, kind: 'nigiri' },
      { x: 340, y: 400, kind: 'maki' },
      { x: 940, y: 400, kind: 'tamago' },
      { x: 508, y: 294, kind: 'ebi' },
      { x: 772, y: 294, kind: 'nigiri' },
      { x: 120, y: 218, kind: 'maki' },
      { x: 1160, y: 218, kind: 'ebi' },
      { x: 430, y: 550, kind: 'tamago' },
      { x: 850, y: 550, kind: 'nigiri' },
      { x: 640, y: 142, kind: 'dragon' },
    ],
  },

  {
    id: 13,
    name: 'Pagoda cu Trei Etaje',
    difficultyLabel: 'Greu+',
    hint: 'Ferește-te de butoiașele de pe etajele pagodei și adună sushi-ul de pe acoperiș!',
    theme: 'night',
    spawn: { x: 80, y: 614 },
    clearBonus: 10,
    blocks: [
      // Ground floor
      { x: 0, y: 650, w: 1280, h: 70, kind: 'earth' },
      // Floor 1 wide pagoda deck (leaving 110px side gaps for climbing)
      { x: 150, y: 508, w: 980, h: 36, kind: 'stone' },
      // Floor 2 pagoda deck
      { x: 250, y: 364, w: 780, h: 36, kind: 'stone' },
      // Floor 3 pagoda roof
      { x: 380, y: 222, w: 520, h: 36, kind: 'stone' },
      // Side lantern stepping perches
      { x: 36, y: 435, w: 84, h: 28, kind: 'stone' },
      { x: 1160, y: 435, w: 84, h: 28, kind: 'stone' },
      { x: 95, y: 290, w: 100, h: 28, kind: 'stone' },
      { x: 1085, y: 290, w: 100, h: 28, kind: 'stone' },
    ],
    hazards: [
      { x: 340, y: 626, w: 64, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 876, y: 626, w: 64, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 610, y: 484, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 610, y: 198, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 360, y: 486, minX: 185, maxX: 575, radius: 22, speed: 155 },
      { x: 920, y: 486, minX: 705, maxX: 1095, radius: 22, speed: 155 },
      { x: 640, y: 342, minX: 285, maxX: 995, radius: 22, speed: 180 },
    ],
    movingPlatforms: [],
    bouncers: [
      { x: 604, y: 626, w: 72, h: 24, power: -680 },
    ],
    sushi: [
      { x: 245, y: 612, kind: 'maki' },
      { x: 1035, y: 612, kind: 'nigiri' },
      { x: 370, y: 468, kind: 'tamago' },
      { x: 910, y: 468, kind: 'ebi' },
      { x: 440, y: 326, kind: 'nigiri' },
      { x: 640, y: 326, kind: 'maki' },
      { x: 840, y: 326, kind: 'tamago' },
      { x: 475, y: 184, kind: 'ebi' },
      { x: 805, y: 184, kind: 'nigiri' },
      { x: 640, y: 132, kind: 'dragon' },
    ],
  },

  {
    id: 14,
    name: 'Dansul Platformelor',
    difficultyLabel: 'Foarte greu',
    hint: 'Sincronizează săriturile între cele 4 platforme plutitoare!',
    theme: 'sunset',
    spawn: { x: 78, y: 574 },
    clearBonus: 11,
    blocks: [
      // Left & right earth anchor ledges
      { x: 0, y: 610, w: 170, h: 110, kind: 'earth' },
      { x: 1110, y: 610, w: 170, h: 110, kind: 'earth' },
      // Three slender stone pillars across the gorge
      { x: 365, y: 525, w: 80, h: 195, kind: 'stone' },
      { x: 600, y: 455, w: 80, h: 265, kind: 'stone' },
      { x: 835, y: 525, w: 80, h: 195, kind: 'stone' },
      // High stone islands
      { x: 130, y: 260, w: 140, h: 34, kind: 'stone' },
      { x: 1010, y: 260, w: 140, h: 34, kind: 'stone' },
    ],
    hazards: [
      { x: 170, y: 676, w: 195, h: 44, kind: 'wasabi' },
      { x: 445, y: 676, w: 155, h: 44, kind: 'wasabi' },
      { x: 680, y: 676, w: 155, h: 44, kind: 'wasabi' },
      { x: 915, y: 676, w: 195, h: 44, kind: 'wasabi' },
    ],
    patrols: [],
    movingPlatforms: [
      { x: 265, y: 455, w: 96, h: 24, axis: 'y', range: 115, speed: 1.5, phase: 0 },
      { x: 1015, y: 455, w: 96, h: 24, axis: 'y', range: 115, speed: 1.5, phase: 1.6 },
      { x: 495, y: 300, w: 106, h: 24, axis: 'x', range: 120, speed: 1.45, phase: 0.5 },
      { x: 785, y: 205, w: 106, h: 24, axis: 'x', range: 130, speed: 1.35, phase: 2.4 },
    ],
    bouncers: [
      { x: 369, y: 501, w: 72, h: 24, power: -730 },
      { x: 839, y: 501, w: 72, h: 24, power: -730 },
    ],
    sushi: [
      { x: 405, y: 430, kind: 'nigiri' },
      { x: 640, y: 415, kind: 'maki' },
      { x: 875, y: 430, kind: 'tamago' },
      { x: 1195, y: 572, kind: 'ebi' },
      { x: 200, y: 222, kind: 'nigiri' },
      { x: 1080, y: 222, kind: 'maki' },
      { x: 405, y: 254, kind: 'ebi' },
      { x: 585, y: 254, kind: 'tamago' },
      { x: 685, y: 156, kind: 'nigiri' },
      { x: 885, y: 156, kind: 'maki' },
      { x: 640, y: 325, kind: 'dragon' },
    ],
  },

  {
    id: 15,
    name: 'Fortăreața Bambusului',
    difficultyLabel: 'Foarte greu',
    hint: 'Driblează mingea prin fortăreață și sari cu ea în coșul din dreapta sus pentru +5 sushi!',
    theme: 'night',
    spawn: { x: 76, y: 614 },
    clearBonus: 12,
    blocks: [
      // Ground earth
      { x: 0, y: 650, w: 1280, h: 70, kind: 'earth' },
      // Vertical stone bastion walls (with 96px roll-under gaps!)
      { x: 390, y: 374, w: 46, h: 180, kind: 'stone' },
      { x: 844, y: 374, w: 46, h: 180, kind: 'stone' },
      // Left chamber ledges
      { x: 50, y: 492, w: 260, h: 36, kind: 'stone' },
      { x: 95, y: 294, w: 270, h: 36, kind: 'earth' },
      // Center stronghold decks
      { x: 470, y: 492, w: 340, h: 36, kind: 'stone' },
      { x: 500, y: 272, w: 280, h: 36, kind: 'stone' },
      // Right chamber ledges
      { x: 970, y: 492, w: 260, h: 36, kind: 'stone' },
      { x: 915, y: 294, w: 270, h: 36, kind: 'earth' },
      // Top central watchtower
      { x: 565, y: 154, w: 150, h: 28, kind: 'stone' },
    ],
    hazards: [
      { x: 220, y: 626, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 998, y: 626, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 150, y: 468, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 1074, y: 468, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 628, minX: 465, maxX: 815, radius: 22, speed: 170 },
      { x: 230, y: 274, minX: 122, maxX: 338, radius: 20, speed: 130 },
      { x: 1050, y: 274, minX: 942, maxX: 1158, radius: 20, speed: 130 },
    ],
    movingPlatforms: [],
    bouncers: [
      { x: 604, y: 468, w: 72, h: 24, power: -735 },
    ],
    sushi: [
      { x: 413, y: 612, kind: 'maki' },
      { x: 867, y: 612, kind: 'nigiri' },
      { x: 640, y: 588, kind: 'tamago' },
      { x: 96, y: 454, kind: 'ebi' },
      { x: 1184, y: 454, kind: 'nigiri' },
      { x: 525, y: 454, kind: 'maki' },
      { x: 755, y: 454, kind: 'tamago' },
      { x: 230, y: 236, kind: 'ebi' },
      { x: 1050, y: 236, kind: 'nigiri' },
      { x: 640, y: 234, kind: 'maki' },
      { x: 640, y: 118, kind: 'dragon' },
    ],
    basketball: {
      ballStart: { x: 162, y: 634 },
      hoop: { x: 1175, y: 192, side: 'right' },
      rewardSushi: 5,
    },
  },

  {
    id: 16,
    name: 'Marele Banchet al Sushi-ului',
    difficultyLabel: 'Foarte greu',
    hint: 'Culege toate cele 12 delicatese de sushi din templul nocturn!',
    theme: 'night',
    spawn: { x: 76, y: 608 },
    clearBonus: 13,
    blocks: [
      // Bottom earth/stone terrace with twin wasabi moats
      { x: 0, y: 644, w: 235, h: 76, kind: 'earth' },
      { x: 415, y: 632, w: 450, h: 88, kind: 'stone' },
      { x: 1045, y: 644, w: 235, h: 76, kind: 'earth' },
      // Mid-lower wing shelves
      { x: 245, y: 492, w: 165, h: 36, kind: 'stone' },
      { x: 870, y: 492, w: 165, h: 36, kind: 'stone' },
      // Mid-center sanctuary
      { x: 530, y: 464, w: 220, h: 36, kind: 'stone' },
      // Upper-left & upper-right banquet balconies
      { x: 50, y: 312, w: 210, h: 36, kind: 'earth' },
      { x: 1020, y: 312, w: 210, h: 36, kind: 'earth' },
      // High twin dragon pedestals
      { x: 325, y: 196, w: 165, h: 32, kind: 'stone' },
      { x: 790, y: 196, w: 165, h: 32, kind: 'stone' },
    ],
    hazards: [
      { x: 235, y: 676, w: 180, h: 44, kind: 'wasabi' },
      { x: 865, y: 676, w: 180, h: 44, kind: 'wasabi' },
      { x: 298, y: 468, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 926, y: 468, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 610, y: 440, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 610, minX: 448, maxX: 832, radius: 22, speed: 175 },
      { x: 155, y: 292, minX: 78, maxX: 232, radius: 20, speed: 122 },
      { x: 1125, y: 292, minX: 1048, maxX: 1202, radius: 20, speed: 122 },
    ],
    movingPlatforms: [
      { x: 640, y: 298, w: 120, h: 24, axis: 'x', range: 170, speed: 1.5, phase: 0 },
    ],
    bouncers: [
      { x: 145, y: 620, w: 72, h: 24, power: -740 },
      { x: 1063, y: 620, w: 72, h: 24, power: -740 },
    ],
    sushi: [
      { x: 540, y: 590, kind: 'nigiri' },
      { x: 740, y: 590, kind: 'maki' },
      { x: 1190, y: 606, kind: 'tamago' },
      { x: 274, y: 454, kind: 'ebi' },
      { x: 1006, y: 454, kind: 'nigiri' },
      { x: 565, y: 426, kind: 'maki' },
      { x: 715, y: 426, kind: 'tamago' },
      { x: 155, y: 254, kind: 'ebi' },
      { x: 1125, y: 254, kind: 'nigiri' },
      { x: 640, y: 250, kind: 'maki' },
      { x: 408, y: 156, kind: 'dragon' },
      { x: 872, y: 156, kind: 'dragon' },
    ],
  },

  {
    id: 17,
    name: 'Valea Cireșilor',
    difficultyLabel: 'Foarte greu',
    hint: 'Lansează-te de pe pernele Mochi spre terasele suspendate și ferește-te de butoiașe!',
    theme: 'meadow',
    spawn: { x: 76, y: 596 },
    clearBonus: 14,
    blocks: [
      // Left & right sunlit banks
      { x: 0, y: 632, w: 220, h: 88, kind: 'earth' },
      { x: 1060, y: 632, w: 220, h: 88, kind: 'earth' },
      // Central stone island
      { x: 540, y: 586, w: 200, h: 134, kind: 'stone' },
      // Mid-level stone terraces
      { x: 240, y: 452, w: 185, h: 36, kind: 'stone' },
      { x: 855, y: 452, w: 185, h: 36, kind: 'stone' },
      // High earth canopies
      { x: 50, y: 246, w: 250, h: 36, kind: 'earth' },
      { x: 980, y: 246, w: 250, h: 36, kind: 'earth' },
      // Top central shrine
      { x: 530, y: 204, w: 220, h: 34, kind: 'stone' },
    ],
    hazards: [
      { x: 220, y: 676, w: 320, h: 44, kind: 'wasabi' },
      { x: 740, y: 676, w: 320, h: 44, kind: 'wasabi' },
      { x: 304, y: 428, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 920, y: 428, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 564, minX: 566, maxX: 714, radius: 22, speed: 155 },
      { x: 175, y: 226, minX: 78, maxX: 272, radius: 20, speed: 128 },
      { x: 1105, y: 226, minX: 1008, maxX: 1202, radius: 20, speed: 128 },
    ],
    movingPlatforms: [
      { x: 640, y: 392, w: 116, h: 24, axis: 'x', range: 135, speed: 1.5, phase: 0 },
    ],
    bouncers: [
      { x: 130, y: 608, w: 72, h: 24, power: -735 },
      { x: 1078, y: 608, w: 72, h: 24, power: -735 },
    ],
    sushi: [
      { x: 640, y: 544, kind: 'nigiri' },
      { x: 1200, y: 594, kind: 'maki' },
      { x: 272, y: 414, kind: 'tamago' },
      { x: 395, y: 414, kind: 'ebi' },
      { x: 885, y: 414, kind: 'nigiri' },
      { x: 1008, y: 414, kind: 'maki' },
      { x: 640, y: 344, kind: 'tamago' },
      { x: 175, y: 190, kind: 'ebi' },
      { x: 1105, y: 190, kind: 'nigiri' },
      { x: 565, y: 166, kind: 'maki' },
      { x: 640, y: 146, kind: 'dragon' },
    ],
  },

  {
    id: 18,
    name: 'Stâncile de Foc',
    difficultyLabel: 'Maestru',
    hint: 'Urcă cu lifturile din stânci și prinde podul suspendat de la înălțime!',
    theme: 'sunset',
    spawn: { x: 78, y: 608 },
    clearBonus: 16,
    blocks: [
      // Bottom stone/earth chambers
      { x: 0, y: 644, w: 300, h: 76, kind: 'stone' },
      { x: 490, y: 644, w: 300, h: 76, kind: 'earth' },
      { x: 980, y: 644, w: 300, h: 76, kind: 'stone' },
      // Mid-level cliff decks (center has 118px roll-under room!)
      { x: 45, y: 472, w: 255, h: 36, kind: 'stone' },
      { x: 490, y: 490, w: 300, h: 36, kind: 'stone' },
      { x: 980, y: 472, w: 255, h: 36, kind: 'stone' },
      // Upper cliff balconies
      { x: 80, y: 274, w: 230, h: 36, kind: 'stone' },
      { x: 970, y: 274, w: 230, h: 36, kind: 'stone' },
    ],
    hazards: [
      { x: 300, y: 676, w: 190, h: 44, kind: 'wasabi' },
      { x: 790, y: 676, w: 190, h: 44, kind: 'wasabi' },
      { x: 145, y: 448, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 1078, y: 448, w: 56, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 622, minX: 520, maxX: 760, radius: 22, speed: 165 },
      { x: 195, y: 254, minX: 108, maxX: 282, radius: 20, speed: 132 },
      { x: 1085, y: 254, minX: 998, maxX: 1172, radius: 20, speed: 132 },
    ],
    movingPlatforms: [
      { x: 395, y: 486, w: 94, h: 24, axis: 'y', range: 115, speed: 1.5, phase: 0 },
      { x: 885, y: 486, w: 94, h: 24, axis: 'y', range: 115, speed: 1.5, phase: 1.8 },
      { x: 640, y: 246, w: 120, h: 24, axis: 'x', range: 195, speed: 1.45, phase: 0.6 },
    ],
    bouncers: [
      { x: 604, y: 466, w: 72, h: 24, power: -730 },
    ],
    sushi: [
      { x: 640, y: 600, kind: 'maki' },
      { x: 1165, y: 606, kind: 'nigiri' },
      { x: 92, y: 434, kind: 'tamago' },
      { x: 252, y: 434, kind: 'ebi' },
      { x: 1025, y: 434, kind: 'nigiri' },
      { x: 1185, y: 434, kind: 'maki' },
      { x: 535, y: 452, kind: 'ebi' },
      { x: 745, y: 452, kind: 'tamago' },
      { x: 195, y: 218, kind: 'nigiri' },
      { x: 1085, y: 218, kind: 'maki' },
      { x: 475, y: 196, kind: 'dragon' },
      { x: 805, y: 196, kind: 'dragon' },
    ],
  },

  {
    id: 19,
    name: 'Labirintul Lunii',
    difficultyLabel: 'Maestru+',
    hint: 'Strecoară-te prin pasajele de piatră sub lumina lunii și adună toate sushi-urile!',
    theme: 'night',
    spawn: { x: 74, y: 616 },
    clearBonus: 18,
    blocks: [
      // Full earth floor
      { x: 0, y: 652, w: 1280, h: 68, kind: 'earth' },
      // Lower corridor stone roofs (96px roll-under tunnels!)
      { x: 145, y: 520, w: 325, h: 36, kind: 'stone' },
      { x: 545, y: 520, w: 190, h: 36, kind: 'stone' },
      { x: 810, y: 520, w: 325, h: 36, kind: 'stone' },
      // Vertical temple dividers rising from lower roofs
      { x: 430, y: 316, w: 40, h: 204, kind: 'stone' },
      { x: 810, y: 316, w: 40, h: 204, kind: 'stone' },
      // Mid-level balconies & center hall
      { x: 45, y: 372, w: 260, h: 36, kind: 'earth' },
      { x: 490, y: 326, w: 300, h: 36, kind: 'stone' },
      { x: 975, y: 372, w: 260, h: 36, kind: 'earth' },
      // High moonlit roofs & central altar
      { x: 120, y: 204, w: 270, h: 34, kind: 'stone' },
      { x: 890, y: 204, w: 270, h: 34, kind: 'stone' },
      { x: 565, y: 178, w: 150, h: 30, kind: 'stone' },
    ],
    hazards: [
      { x: 255, y: 628, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 963, y: 628, w: 62, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 150, y: 348, w: 54, h: 24, kind: 'spikes', orientation: 'up' },
      { x: 1076, y: 348, w: 54, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 630, minX: 430, maxX: 850, radius: 22, speed: 175 },
      { x: 640, y: 306, minX: 518, maxX: 762, radius: 20, speed: 148 },
    ],
    movingPlatforms: [],
    bouncers: [
      { x: 604, y: 496, w: 72, h: 24, power: -720 },
      { x: 1168, y: 628, w: 72, h: 24, power: -735 },
    ],
    sushi: [
      { x: 188, y: 614, kind: 'maki' },
      { x: 640, y: 590, kind: 'nigiri' },
      { x: 1088, y: 614, kind: 'tamago' },
      { x: 350, y: 482, kind: 'ebi' },
      { x: 930, y: 482, kind: 'nigiri' },
      { x: 95, y: 334, kind: 'maki' },
      { x: 1185, y: 334, kind: 'tamago' },
      { x: 545, y: 274, kind: 'ebi' },
      { x: 735, y: 274, kind: 'nigiri' },
      { x: 255, y: 166, kind: 'maki' },
      { x: 1025, y: 166, kind: 'ebi' },
      { x: 640, y: 134, kind: 'dragon' },
    ],
  },

  {
    id: 20,
    name: 'Coroana Maestrului Sushi',
    difficultyLabel: 'Legendă',
    hint: 'Marea finală! Culege sushi-ul și aruncă-te cu mingea de baschet în coș pentru +5 sushi!',
    theme: 'night',
    spawn: { x: 72, y: 608 },
    clearBonus: 25,
    blocks: [
      // Bottom grand palace terrace with twin wasabi basins
      { x: 0, y: 644, w: 210, h: 76, kind: 'earth' },
      { x: 400, y: 628, w: 480, h: 92, kind: 'stone' },
      { x: 1070, y: 644, w: 210, h: 76, kind: 'earth' },
      // Mid side balconies & center stone arch (124px roll-under clearance!)
      { x: 40, y: 454, w: 180, h: 34, kind: 'stone' },
      { x: 465, y: 468, w: 350, h: 36, kind: 'stone' },
      { x: 1060, y: 454, w: 180, h: 34, kind: 'stone' },
      // Upper earth-stone wings
      { x: 55, y: 264, w: 225, h: 36, kind: 'earth' },
      { x: 1000, y: 264, w: 225, h: 36, kind: 'earth' },
      // Crown Altar at top center
      { x: 520, y: 184, w: 240, h: 32, kind: 'stone' },
    ],
    hazards: [
      { x: 210, y: 676, w: 190, h: 44, kind: 'wasabi' },
      { x: 880, y: 676, w: 190, h: 44, kind: 'wasabi' },
      { x: 610, y: 444, w: 60, h: 24, kind: 'spikes', orientation: 'up' },
    ],
    patrols: [
      { x: 640, y: 606, minX: 432, maxX: 848, radius: 22, speed: 185 },
      { x: 168, y: 244, minX: 82, maxX: 252, radius: 20, speed: 138 },
      { x: 1112, y: 244, minX: 1028, maxX: 1198, radius: 20, speed: 138 },
    ],
    movingPlatforms: [
      { x: 305, y: 472, w: 90, h: 24, axis: 'y', range: 118, speed: 1.55, phase: 0 },
      { x: 975, y: 472, w: 90, h: 24, axis: 'y', range: 118, speed: 1.55, phase: 1.6 },
      { x: 640, y: 318, w: 116, h: 24, axis: 'x', range: 165, speed: 1.55, phase: 0.4 },
    ],
    bouncers: [
      { x: 122, y: 620, w: 72, h: 24, power: -745 },
      { x: 1086, y: 620, w: 72, h: 24, power: -745 },
    ],
    sushi: [
      { x: 515, y: 586, kind: 'nigiri' },
      { x: 765, y: 586, kind: 'maki' },
      { x: 1205, y: 606, kind: 'tamago' },
      { x: 130, y: 416, kind: 'ebi' },
      { x: 1150, y: 416, kind: 'nigiri' },
      { x: 525, y: 430, kind: 'maki' },
      { x: 755, y: 430, kind: 'tamago' },
      { x: 168, y: 208, kind: 'ebi' },
      { x: 1112, y: 208, kind: 'nigiri' },
      { x: 555, y: 274, kind: 'maki' },
      { x: 725, y: 274, kind: 'tamago' },
      { x: 395, y: 165, kind: 'dragon' },
      { x: 640, y: 138, kind: 'dragon' },
      { x: 885, y: 165, kind: 'dragon' },
    ],
    basketball: {
      ballStart: { x: 88, y: 438 },
      hoop: { x: 1185, y: 174, side: 'right' },
      rewardSushi: 5,
    },
  },
];


