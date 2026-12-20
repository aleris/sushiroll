import {
  CustomizationConfig,
  FaceId,
  FurId,
  FurPalette,
  HatId,
  OutfitId,
  SaveData,
  ShopCategory,
  ShopItem,
  SpeciesId,
} from './types';

export const SAVE_STORAGE_KEY = 'sushi_roll_animalute_save_v1';

export const CATEGORY_LABELS: Record<ShopCategory, string> = {
  species: 'Animăluțe',
  fur: 'Blăniță',
  face: 'Fățuci',
  hat: 'Pălărioare',
  outfit: 'Costume',
};

export const FUR_PALETTES: Record<FurId, FurPalette> = {
  cream: {
    base: '#F7E7CE',
    light: '#FFF7EA',
    shade: '#D8BE9B',
    belly: '#FFFBF4',
    earInner: '#F4A6A6',
    accent: '#C9A47A',
  },
  ginger: {
    base: '#F2994A',
    light: '#FFBE7B',
    shade: '#C86D26',
    belly: '#FFF1D9',
    earInner: '#F7A8B0',
    accent: '#B55719',
  },
  sakura: {
    base: '#F7B7C8',
    light: '#FFD9E3',
    shade: '#D8829A',
    belly: '#FFF2F6',
    earInner: '#F07C9C',
    accent: '#C46480',
  },
  matcha: {
    base: '#97C67E',
    light: '#BEE2A8',
    shade: '#6A9754',
    belly: '#EEF8E6',
    earInner: '#F2B5A7',
    accent: '#547D40',
  },
  sky: {
    base: '#8EC5E8',
    light: '#BFE2FA',
    shade: '#5B98C2',
    belly: '#F0F9FF',
    earInner: '#F3B0BE',
    accent: '#467FA8',
  },
  lavender: {
    base: '#BFA7E2',
    light: '#DFD0F7',
    shade: '#8E73B8',
    belly: '#F7F2FF',
    earInner: '#F2A9C5',
    accent: '#755B9E',
  },
  cocoa: {
    base: '#9C6B4E',
    light: '#BC8C6E',
    shade: '#6E452E',
    belly: '#EED6C4',
    earInner: '#DF9B92',
    accent: '#583420',
  },
  honey: {
    base: '#F4C858',
    light: '#FFE28F',
    shade: '#CC9A2A',
    belly: '#FFF8DE',
    earInner: '#F4A29A',
    accent: '#B5821A',
  },
  nori: {
    base: '#434A57',
    light: '#646E80',
    shade: '#272C36',
    belly: '#D8DEE8',
    earInner: '#DF98A4',
    accent: '#1E222B',
  },
};

export const SHOP_ITEMS: ShopItem[] = [
  // Species
  { id: 'cat', category: 'species', name: 'Pisicuță', price: 0 },
  { id: 'shiba', category: 'species', name: 'Cățeluș Shiba', price: 5 },
  { id: 'bunny', category: 'species', name: 'Iepuraș', price: 8 },
  { id: 'panda', category: 'species', name: 'Ursuleț Panda', price: 12 },
  { id: 'fox', category: 'species', name: 'Vulpiță', price: 16 },
  { id: 'frog', category: 'species', name: 'Broscuță', price: 20 },
  { id: 'hamster', category: 'species', name: 'Hamster', price: 25 },

  // Fur Colors
  { id: 'cream', category: 'fur', name: 'Crem Cald', price: 0, swatch: '#F7E7CE' },
  { id: 'ginger', category: 'fur', name: 'Ghimbir', price: 3, swatch: '#F2994A' },
  { id: 'sakura', category: 'fur', name: 'Roz Cireș', price: 4, swatch: '#F7B7C8' },
  { id: 'matcha', category: 'fur', name: 'Matcha', price: 5, swatch: '#97C67E' },
  { id: 'sky', category: 'fur', name: 'Albastru Cer', price: 7, swatch: '#8EC5E8' },
  { id: 'lavender', category: 'fur', name: 'Lavandă', price: 8, swatch: '#BFA7E2' },
  { id: 'cocoa', category: 'fur', name: 'Cacao', price: 10, swatch: '#9C6B4E' },
  { id: 'honey', category: 'fur', name: 'Auriu Miere', price: 12, swatch: '#F4C858' },
  { id: 'nori', category: 'fur', name: 'Negru Nori', price: 15, swatch: '#434A57' },

  // Faces
  { id: 'happy', category: 'face', name: 'Zâmbăreț', price: 0 },
  { id: 'sleepy', category: 'face', name: 'Somnoros', price: 4 },
  { id: 'hungry', category: 'face', name: 'Gurmand', price: 6 },
  { id: 'starry', category: 'face', name: 'Steluțe', price: 8 },
  { id: 'determined', category: 'face', name: 'Curajos', price: 10 },
  { id: 'blush', category: 'face', name: 'Obraji Roșii', price: 12 },
  { id: 'glasses', category: 'face', name: 'Ochelari', price: 15 },

  // Hats
  { id: 'none', category: 'hat', name: 'Fără Pălărie', price: 0 },
  { id: 'chef', category: 'hat', name: 'Bandană Bucătar', price: 4 },
  { id: 'lotus', category: 'hat', name: 'Frunză Lotus', price: 6 },
  { id: 'straw', category: 'hat', name: 'Pălărie Paie', price: 8 },
  { id: 'beret', category: 'hat', name: 'Beretă Roșie', price: 10 },
  { id: 'mushroom', category: 'hat', name: 'Ciupercuță', price: 13 },
  { id: 'crown', category: 'hat', name: 'Coroniță Aurie', price: 16 },
  { id: 'wizard', category: 'hat', name: 'Căciulă Vrăjitor', price: 20 },

  // Outfits
  { id: 'none', category: 'outfit', name: 'Fără Costum', price: 0 },
  { id: 'scarf', category: 'outfit', name: 'Eșarfă Roșie', price: 4 },
  { id: 'bowtie', category: 'outfit', name: 'Papion Clasic', price: 6 },
  { id: 'flowers', category: 'outfit', name: 'Guler cu Flori', price: 8 },
  { id: 'apron', category: 'outfit', name: 'Șorț Bucătar', price: 11 },
  { id: 'kimono', category: 'outfit', name: 'Kimono Ceai', price: 14 },
  { id: 'cape', category: 'outfit', name: 'Pelerină Erou', price: 18 },
];

export const DEFAULT_EQUIPPED: CustomizationConfig = {
  species: 'cat',
  fur: 'cream',
  face: 'happy',
  hat: 'none',
  outfit: 'none',
};

export const DEFAULT_SAVE: SaveData = {
  coins: 0,
  unlocked: {
    species: ['cat'],
    fur: ['cream'],
    face: ['happy'],
    hat: ['none'],
    outfit: ['none'],
  },
  equipped: { ...DEFAULT_EQUIPPED },
  completedLevels: [],
  bestTimes: {},
  muted: false,
};

export function loadSaveData(): SaveData {
  try {
    const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_SAVE);
    const parsed = JSON.parse(raw) as Partial<SaveData>;

    const mergeUnique = <T extends string>(defaults: T[], incoming?: T[]): T[] => {
      const set = new Set<T>(defaults);
      if (Array.isArray(incoming)) {
        for (const item of incoming) set.add(item);
      }
      return Array.from(set);
    };

    return {
      coins: typeof parsed.coins === 'number' && Number.isFinite(parsed.coins) ? Math.max(0, Math.floor(parsed.coins)) : 0,
      unlocked: {
        species: mergeUnique<SpeciesId>(['cat'], parsed.unlocked?.species),
        fur: mergeUnique<FurId>(['cream'], parsed.unlocked?.fur),
        face: mergeUnique<FaceId>(['happy'], parsed.unlocked?.face),
        hat: mergeUnique<HatId>(['none'], parsed.unlocked?.hat),
        outfit: mergeUnique<OutfitId>(['none'], parsed.unlocked?.outfit),
      },
      equipped: {
        species: parsed.equipped?.species ?? 'cat',
        fur: parsed.equipped?.fur ?? 'cream',
        face: parsed.equipped?.face ?? 'happy',
        hat: parsed.equipped?.hat ?? 'none',
        outfit: parsed.equipped?.outfit ?? 'none',
      },
      completedLevels: Array.isArray(parsed.completedLevels)
        ? parsed.completedLevels.filter((n): n is number => typeof n === 'number')
        : [],
      bestTimes: parsed.bestTimes && typeof parsed.bestTimes === 'object' ? parsed.bestTimes : {},
      muted: Boolean(parsed.muted),
    };
  } catch {
    return structuredClone(DEFAULT_SAVE);
  }
}

export function persistSaveData(save: SaveData): void {
  try {
    window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors
  }
}

export function isItemUnlocked(save: SaveData, category: ShopCategory, id: string): boolean {
  const list = save.unlocked[category] as string[];
  return list.includes(id);
}
