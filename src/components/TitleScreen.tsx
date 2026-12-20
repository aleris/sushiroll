import React, { useEffect, useState } from 'react';
import { Grid, Play, RotateCcw, Shirt, Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../game/audio';
import { TITLE_KEYART_URL } from '../game/worldRenderer';
import { SaveData } from '../game/types';
import { AnimalPreviewCanvas } from './AnimalPreviewCanvas';

interface TitleScreenProps {
  save: SaveData;
  nextLevelId: number;
  totalLevels: number;
  isActive: boolean;
  onStartPlay: () => void;
  onOpenLevels: () => void;
  onOpenShop: () => void;
  onToggleMute: () => void;
  onResetAll: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  save,
  nextLevelId,
  totalLevels,
  isActive,
  onStartPlay,
  onOpenLevels,
  onOpenShop,
  onToggleMute,
  onResetAll,
}) => {
  const [imgError, setImgError] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  useEffect(() => {
    if (!isActive) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (confirmResetOpen) {
        if (e.code === 'Escape') {
          e.preventDefault();
          soundEngine.playClick();
          setConfirmResetOpen(false);
        }
        return;
      }
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        soundEngine.playClick();
        onStartPlay();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isActive, confirmResetOpen, onStartPlay]);

  const hasProgress = save.completedLevels.length > 0;

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F5EFE0] flex flex-col justify-between">
      {/* Illustrated Key-Art Backdrop */}
      {!imgError ? (
        <img
          src={TITLE_KEYART_URL}
          alt="Grădină japoneză cu flori de cireș și coline verzi"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#E5F2EE] via-[#F7F1DF] to-[#C8D9B5]"
        />
      )}

      {/* Soft readable sunlit scrim over the upper-center calm sky area */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#FFFBF2]/70 via-[#FFFBF2]/30 to-[#2D1E18]/45"
      />

      {/* Quiet top corner bar: coins, full reset, & mute toggle */}
      <div className="relative z-10 flex items-center justify-between px-6 sm:px-10 pt-5">
        <div className="flex items-center gap-3 text-sm font-semibold text-[#2D1E18] tabular-nums bg-[#FFFBF2]/92 border-2 border-[#3A271E] rounded-xl px-3.5 py-1.5 shadow-[0_3px_0_#3A271E]">
          <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" fill="#F5BE3B" stroke="#2D1E18" strokeWidth="2.2" />
            <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#D98B1E" />
          </svg>
          <span>
            {save.coins} {save.coins === 1 ? 'bănuț' : 'bănuți'}
          </span>
          <span aria-hidden="true" className="text-[#9E8472]">·</span>
          <span>
            {save.completedLevels.length}/{totalLevels} niveluri
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={save.muted ? 'Pornește sunetul' : 'Oprește sunetul'}
          className="w-11 h-11 flex items-center justify-center rounded-xl bg-[#FFFBF2]/92 hover:bg-[#FFF3DC] text-[#2D1E18] border-2 border-[#3A271E] shadow-[0_3px_0_#3A271E] transition-transform active:translate-y-0.5 cursor-pointer"
        >
          {save.muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>

      {/* Center Stage: Bespoke Inline SVG Title Lockup + Live Rolling Mascot + Primary CTA */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center -mt-4">
        {/* Bespoke Storybook SVG Title Lockup */}
        <svg
          viewBox="0 0 680 124"
          className="w-full max-w-[600px] h-auto drop-shadow-[0_6px_0_rgba(45,30,24,0.18)]"
          role="img"
          aria-label="Fuga după Sushi"
        >
          {/* Decorative wooden sushi plaque curl accents */}
          <path
            d="M120 36 Q340 12 560 36"
            fill="none"
            stroke="#D95338"
            strokeWidth="4"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Small inline nigiri emblem centered above title */}
          <g transform="translate(340, 26)">
            <rect x="-18" y="-3" width="36" height="14" rx="6" fill="#FFFDF7" stroke="#2D1E18" strokeWidth="2.6" />
            <path d="M-21 1 Q-19 -13 0 -13 Q19 -13 21 1 Q0 5 -21 1 Z" fill="#FF784E" stroke="#2D1E18" strokeWidth="2.6" />
            <line x1="-9" y1="-11" x2="-4" y2="0" stroke="#FFD7C4" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="-12" x2="5" y2="0" stroke="#FFD7C4" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="9" y1="-11" x2="13" y2="-1" stroke="#FFD7C4" strokeWidth="2.2" strokeLinecap="round" />
          </g>

          {/* Heavy espresso shadow layer */}
          <text
            x="340"
            y="108"
            textAnchor="middle"
            fontFamily="Nunito, Plus Jakarta Sans, system-ui, sans-serif"
            fontWeight="900"
            fontSize="66"
            letterSpacing="0.5"
            fill="#2D1E18"
            transform="translate(0, 5)"
          >
            FUGA DUPĂ SUSHI
          </text>
          {/* Crisp outline + warm sunlit fill */}
          <text
            x="340"
            y="108"
            textAnchor="middle"
            fontFamily="Nunito, Plus Jakarta Sans, system-ui, sans-serif"
            fontWeight="900"
            fontSize="66"
            letterSpacing="0.5"
            fill="#FFF9EE"
            stroke="#2D1E18"
            strokeWidth="10"
            paintOrder="stroke fill"
            strokeLinejoin="round"
          >
            FUGA DUPĂ SUSHI
          </text>
        </svg>

        {/* Live Animated Equipped Rolling Animal Mascot */}
        <div className="my-1 sm:my-2 flex items-center justify-center">
          <AnimalPreviewCanvas config={save.equipped} size={156} animateRoll />
        </div>

        {/* Action Cluster — Single Dominant Start CTA + Secondary Buttons */}
        <div className="mt-2 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onStartPlay();
            }}
            className="inline-flex items-center justify-center gap-2.5 px-9 py-3.5 rounded-2xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold text-xl border-[3px] border-[#2D1E18] shadow-[0_5px_0_#2D1E18] active:translate-y-1 active:shadow-[0_2px_0_#2D1E18] transition-all cursor-pointer whitespace-nowrap"
          >
            <Play className="w-5 h-5 fill-current" />
            {hasProgress ? `Continuă Nivelul ${nextLevelId}` : 'Începe Jocul'}
          </button>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenLevels();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FFFBF2] hover:bg-[#FFF2DA] text-[#2D1E18] font-display font-semibold text-base border-[2.5px] border-[#2D1E18] shadow-[0_4px_0_#2D1E18] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
            >
              <Grid className="w-4 h-4" />
              Niveluri
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenShop();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#FFE7A8] hover:bg-[#FFD97D] text-[#2D1E18] font-display font-semibold text-base border-[2.5px] border-[#2D1E18] shadow-[0_4px_0_#2D1E18] active:translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
            >
              <Shirt className="w-4 h-4" />
              Garderobă
            </button>
          </div>
        </div>
      </div>

      {/* Single flat control-hint line at bottom + compact Reset in bottom-right */}
      <div className="relative z-10 pb-5 px-6 flex items-center justify-center">
        <p className="text-xs sm:text-sm font-semibold text-[#FFFDF8] bg-[#2D1E18]/80 px-4 py-1.5 rounded-xl tracking-wide text-center">
          ← → Rostogolește-te · ↑ Săritură (apasă repetat pentru a sări mai sus) · R Reîncepe · Esc Pauză
        </p>

        <button
          type="button"
          onClick={() => {
            soundEngine.playClick();
            setConfirmResetOpen(true);
          }}
          aria-label="Resetare completă"
          title="Resetare completă"
          className="absolute right-4 sm:right-6 bottom-4 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFFBF2]/85 hover:bg-[#FCE8E4] text-[#5C3A2E] hover:text-[#B43322] font-display font-semibold text-[11px] border border-[#3A271E]/80 shadow-[0_2px_0_rgba(58,39,30,0.65)] transition-all active:translate-y-0.5 cursor-pointer whitespace-nowrap"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Resetează</span>
        </button>
      </div>

      {/* Full Reset Confirmation Dialog */}
      {confirmResetOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D140F]/70"
          role="alertdialog"
          aria-modal="true"
          aria-label="Confirmare resetare completă"
        >
          <div className="w-full max-w-sm bg-[#FBF6EC] border-[3px] border-[#2D1E18] rounded-2xl p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] text-center">
            <h2 className="font-display text-2xl font-bold text-[#2D1E18]">
              Resetare completă?
            </h2>
            <p className="mt-2 text-sm text-[#573E31] leading-relaxed">
              Vei șterge toți bănuții, nivelurile completate și toate animăluțele sau accesoriile cumpărate.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setConfirmResetOpen(false);
                }}
                className="py-2.5 px-4 rounded-xl bg-[#EFE3CF] hover:bg-[#E4D2B5] text-[#2D1E18] font-display font-semibold border-2 border-[#2D1E18] cursor-pointer"
              >
                Anulează
              </button>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmResetOpen(false);
                }}
                className="py-2.5 px-4 rounded-xl bg-[#D94338] hover:bg-[#BE3329] text-white font-display font-bold border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] active:translate-y-0.5 cursor-pointer"
              >
                Resetează tot
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
