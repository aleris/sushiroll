import React, { useEffect, useMemo, useState } from 'react';
import { Check, Lock, X } from 'lucide-react';
import { soundEngine } from '../game/audio';
import { CATEGORY_LABELS, isItemUnlocked, SHOP_ITEMS } from '../game/shopData';
import { CustomizationConfig, SaveData, ShopCategory, ShopItem } from '../game/types';
import { AnimalPreviewCanvas } from './AnimalPreviewCanvas';

interface ShopModalProps {
  save: SaveData;
  onBuyOrEquip: (item: ShopItem) => void;
  onClose: () => void;
}

const CATEGORIES: ShopCategory[] = ['species', 'fur', 'face', 'hat', 'outfit'];

export const ShopModal: React.FC<ShopModalProps> = ({ save, onBuyOrEquip, onClose }) => {
  const [activeCategory, setActiveCategory] = useState<ShopCategory>('species');
  const [hoveredItem, setHoveredItem] = useState<ShopItem | null>(null);
  const [pendingPurchase, setPendingPurchase] = useState<ShopItem | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        soundEngine.playClick();
        if (pendingPurchase) {
          setPendingPurchase(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, pendingPurchase]);

  const items = useMemo(
    () => SHOP_ITEMS.filter((it) => it.category === activeCategory),
    [activeCategory]
  );

  // Preview pending purchase or hovered item live on the animal
  const previewConfig: CustomizationConfig = useMemo(() => {
    const activePreviewItem = pendingPurchase ?? hoveredItem;
    if (!activePreviewItem) return save.equipped;
    return {
      ...save.equipped,
      [activePreviewItem.category]: activePreviewItem.id,
    } as CustomizationConfig;
  }, [save.equipped, hoveredItem, pendingPurchase]);

  const unlockedCount = useMemo(() => {
    return items.filter((it) => isItemUnlocked(save, it.category, it.id)).length;
  }, [items, save]);

  const handleItemClick = (item: ShopItem) => {
    const unlocked = isItemUnlocked(save, item.category, item.id);
    if (unlocked) {
      onBuyOrEquip(item);
      return;
    }
    if (save.coins >= item.price) {
      soundEngine.playClick();
      setPendingPurchase(item);
    }
  };

  const confirmPurchase = () => {
    if (!pendingPurchase) return;
    onBuyOrEquip(pendingPurchase);
    setPendingPurchase(null);
  };

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-[#1d140f]/75"
      role="dialog"
      aria-modal="true"
      aria-label="Magazin și Garderobă"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] flex flex-col bg-[#FBF6EC] border-[3px] border-[#3A271E] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-[#F2E6D3] border-b-2 border-[#DECBB0]">
          <div className="flex items-baseline gap-3 min-w-0">
            <h2 className="font-display text-2xl font-bold text-[#2D1E18] whitespace-nowrap">
              Garderoba Animăluțului
            </h2>
            <span className="hidden sm:inline text-sm text-[#6E5343] whitespace-nowrap">
              {unlockedCount}/{items.length} deblocate
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 text-[#2D1E18] font-display font-bold text-lg tabular-nums">
              <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" fill="#F5BE3B" stroke="#2D1E18" strokeWidth="2.2" />
                <circle cx="12" cy="12" r="6" fill="none" stroke="#FFF2B3" strokeWidth="1.6" />
                <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#D98B1E" />
              </svg>
              <span>{save.coins}</span>
              <span className="text-xs font-sans font-medium text-[#6E5343]">
                {save.coins === 1 ? 'bănuț' : 'bănuți'}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onClose();
              }}
              aria-label="Închide garderoba"
              className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#E8D7BE] hover:bg-[#DEC6A4] text-[#2D1E18] border-2 border-[#3A271E] transition-transform active:scale-95 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Category segmented tabs */}
        <div className="px-6 pt-4 pb-3 flex items-center gap-2 overflow-x-auto border-b border-[#E7D8C3]">
          {CATEGORIES.map((cat) => {
            const active = cat === activeCategory;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat);
                  setHoveredItem(null);
                  setPendingPurchase(null);
                }}
                className={`px-4 py-2 rounded-xl font-display font-semibold text-sm whitespace-nowrap shrink-0 transition-all cursor-pointer border-2 ${
                  active
                    ? 'bg-[#D95338] text-white border-[#2D1E18] shadow-[0_3px_0_#2D1E18]'
                    : 'bg-[#F3E9D8] text-[#573E31] border-transparent hover:border-[#CBB497] hover:text-[#2D1E18]'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            );
          })}
        </div>

        {/* Main 2-column body: Fixed-Position Live Preview + Catalog Grid */}
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-[260px_1fr]">
          {/* Left Preview Panel — top-anchored with fixed-height text slot so preview never jumps vertically */}
          <div className="flex flex-col items-center justify-start pt-6 pb-5 px-5 bg-[#F4EAD8] border-b md:border-b-0 md:border-r border-[#E4D3BA]">
            <div className="relative w-[198px] h-[198px] shrink-0 rounded-2xl bg-[#FFFDF8] border-2 border-[#DFCEB5] flex items-center justify-center">
              <AnimalPreviewCanvas config={previewConfig} size={172} animateRoll={false} />
            </div>

            <div className="mt-3.5 h-6 flex items-center justify-center w-full">
              <p className="font-display font-bold text-base text-[#2D1E18] text-center truncate">
                {hoveredItem ? hoveredItem.name : 'Stilul tău curent'}
              </p>
            </div>

            <div className="mt-1 h-14 flex items-start justify-center w-full">
              <p className="text-xs text-[#6E5343] text-center leading-relaxed max-w-[210px]">
                {hoveredItem
                  ? isItemUnlocked(save, hoveredItem.category, hoveredItem.id)
                    ? 'Apasă pentru a echipa'
                    : `Costă ${hoveredItem.price} ${hoveredItem.price === 1 ? 'bănuț' : 'bănuți'}`
                  : 'Culege sushi în nivele (1 sushi = 1 bănuț) pentru a personaliza animăluțul!'}
              </p>
            </div>
          </div>

          {/* Right Items Grid */}
          <div className="p-5 overflow-y-auto storybook-scroll">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {items.map((item) => {
                const unlocked = isItemUnlocked(save, item.category, item.id);
                const equipped = save.equipped[item.category] === item.id;
                const canAfford = save.coins >= item.price;

                const itemPreview: CustomizationConfig = {
                  ...save.equipped,
                  [item.category]: item.id,
                } as CustomizationConfig;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onMouseEnter={() => setHoveredItem(item)}
                    onMouseLeave={() => setHoveredItem(null)}
                    onFocus={() => setHoveredItem(item)}
                    onClick={() => handleItemClick(item)}
                    disabled={!unlocked && !canAfford}
                    className={`group relative flex flex-col items-center p-3 rounded-xl border-2 text-left transition-all cursor-pointer disabled:cursor-not-allowed ${
                      equipped
                        ? 'bg-[#FFF3DC] border-[#D95338] shadow-[0_3px_0_#D95338]'
                        : unlocked
                          ? 'bg-[#FFFDF9] border-[#DECBB0] hover:border-[#3A271E] hover:-translate-y-0.5'
                          : canAfford
                            ? 'bg-[#FFFDF9] border-[#DECBB0] hover:border-[#D98B1E] hover:-translate-y-0.5'
                            : 'bg-[#F3ECE0] border-[#E4D8C5] opacity-65'
                    }`}
                  >
                    {/* Mini visual preview */}
                    <div className="w-20 h-20 flex items-center justify-center">
                      {item.category === 'fur' && item.swatch ? (
                        <div className="relative flex items-center justify-center">
                          <span
                            className="w-12 h-12 rounded-full border-[2.5px] border-[#2D1E18] shadow-inner block"
                            style={{ backgroundColor: item.swatch }}
                          />
                        </div>
                      ) : (
                        <AnimalPreviewCanvas
                          config={itemPreview}
                          size={82}
                          animateRoll={false}
                        />
                      )}
                    </div>

                    <span className="mt-1 font-display font-semibold text-sm text-[#2D1E18] text-center leading-tight">
                      {item.name}
                    </span>

                    <div className="mt-1.5 flex items-center gap-1 text-xs font-semibold tabular-nums">
                      {equipped ? (
                        <span className="inline-flex items-center gap-1 text-[#C43E24]">
                          <Check className="w-3.5 h-3.5" />
                          Echipat
                        </span>
                      ) : unlocked ? (
                        <span className="text-[#4B7A47]">Disponibil</span>
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1 ${
                            canAfford ? 'text-[#A86A0E]' : 'text-[#8C7566]'
                          }`}
                        >
                          <Lock className="w-3 h-3" />
                          {item.price} {item.price === 1 ? 'bănuț' : 'bănuți'}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Purchase Confirmation Overlay */}
        {pendingPurchase && (
          <div className="absolute inset-0 z-20 flex items-center justify-center p-4 bg-[#1D140F]/60">
            <div
              role="alertdialog"
              aria-modal="true"
              aria-label="Confirmare cumpărare"
              className="w-full max-w-sm bg-[#FBF6EC] border-[3px] border-[#2D1E18] rounded-2xl p-6 shadow-[0_18px_44px_rgba(0,0,0,0.4)] text-center"
            >
              <div className="mx-auto w-28 h-28 rounded-2xl bg-[#FFFDF8] border-2 border-[#DFCEB5] flex items-center justify-center mb-3">
                <AnimalPreviewCanvas
                  config={{
                    ...save.equipped,
                    [pendingPurchase.category]: pendingPurchase.id,
                  } as CustomizationConfig}
                  size={104}
                  animateRoll={false}
                />
              </div>

              <h3 className="font-display text-2xl font-bold text-[#2D1E18]">
                Confirmă cumpărarea
              </h3>
              <p className="mt-1.5 text-sm text-[#573E31]">
                Vrei să cumperi <span className="font-semibold text-[#2D1E18]">{pendingPurchase.name}</span> pentru{' '}
                <span className="font-semibold text-[#A86A0E] tabular-nums">
                  {pendingPurchase.price} {pendingPurchase.price === 1 ? 'bănuț' : 'bănuți'}
                </span>
                ?
              </p>
              <p className="mt-1 text-xs text-[#7D6352] tabular-nums">
                Îți vor rămâne {save.coins - pendingPurchase.price}{' '}
                {save.coins - pendingPurchase.price === 1 ? 'bănuț' : 'bănuți'}.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setPendingPurchase(null);
                  }}
                  className="py-2.5 px-4 rounded-xl bg-[#EFE3CF] hover:bg-[#E4D2B5] text-[#2D1E18] font-display font-semibold border-2 border-[#2D1E18] cursor-pointer"
                >
                  Anulează
                </button>
                <button
                  type="button"
                  onClick={confirmPurchase}
                  className="py-2.5 px-4 rounded-xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] active:translate-y-0.5 cursor-pointer"
                >
                  Cumpără
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
