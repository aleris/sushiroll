import React, { useEffect } from 'react';
import { Check, Lock, Play, X } from 'lucide-react';
import { soundEngine } from '../game/audio';
import { LEVELS } from '../game/levels';
import { SaveData } from '../game/types';

interface LevelSelectModalProps {
  save: SaveData;
  onSelectLevel: (levelId: number) => void;
  onClose: () => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const LevelSelectModal: React.FC<LevelSelectModalProps> = ({
  save,
  onSelectLevel,
  onClose,
}) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Escape') {
        e.preventDefault();
        soundEngine.playClick();
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);
  const highestCompleted = save.completedLevels.reduce((max, id) => Math.max(max, id), 0);
  const maxUnlocked = Math.min(LEVELS.length, highestCompleted + 1);

  return (
    <div
      className="fixed inset-0 z-40 flex items-center justify-center p-4 sm:p-6 bg-[#1d140f]/75"
      role="dialog"
      aria-modal="true"
      aria-label="Alege Nivelul"
    >
      <div className="w-full max-w-3xl max-h-[88vh] flex flex-col bg-[#FBF6EC] border-[3px] border-[#3A271E] rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.45)] overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 bg-[#F2E6D3] border-b-2 border-[#DECBB0]">
          <div>
            <h2 className="font-display text-2xl font-bold text-[#2D1E18]">Alege Nivelul</h2>
            <p className="text-xs text-[#6E5343] mt-0.5">
              Culege tot sushi-ul din fiecare ecran pentru a debloca nivelul următor și bănuți bonus.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onClose();
            }}
            aria-label="Închide lista de niveluri"
            className="w-10 h-10 flex items-center justify-center rounded-xl bg-[#E8D7BE] hover:bg-[#DEC6A4] text-[#2D1E18] border-2 border-[#3A271E] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto storybook-scroll grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {LEVELS.map((lvl) => {
            const completed = save.completedLevels.includes(lvl.id);
            const unlocked = lvl.id <= maxUnlocked;
            const best = save.bestTimes[lvl.id];

            const themeAccent =
              lvl.theme === 'meadow'
                ? 'bg-[#E9F3E1]'
                : lvl.theme === 'sunset'
                  ? 'bg-[#FAEBD9]'
                  : 'bg-[#E4E7F2]';

            return (
              <button
                key={lvl.id}
                type="button"
                disabled={!unlocked}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectLevel(lvl.id);
                }}
                className={`group flex items-center justify-between gap-3 p-4 rounded-xl border-2 text-left transition-all ${
                  unlocked
                    ? 'bg-[#FFFDF9] border-[#3A271E] shadow-[0_3px_0_#3A271E] hover:-translate-y-0.5 hover:bg-[#FFF8EB] cursor-pointer'
                    : 'bg-[#F0E8DC] border-[#D9C9B2] opacity-65 cursor-not-allowed'
                }`}
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div
                    className={`w-12 h-12 rounded-xl border-2 border-[#3A271E] flex items-center justify-center font-display font-bold text-xl shrink-0 tabular-nums ${
                      completed ? 'bg-[#73B55C] text-white' : `${themeAccent} text-[#2D1E18]`
                    }`}
                  >
                    {unlocked ? (completed ? <Check className="w-6 h-6" /> : lvl.id) : <Lock className="w-5 h-5 text-[#7D6657]" />}
                  </div>

                  <div className="min-w-0">
                    <div className="font-display font-bold text-base text-[#2D1E18] truncate">
                      {lvl.id}. {lvl.name}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6E5343] flex items-center gap-1.5 tabular-nums flex-wrap">
                      <span>{lvl.difficultyLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {lvl.sushi.length + (lvl.basketball ? lvl.basketball.rewardSushi : 0)} sushi
                      </span>
                      {lvl.basketball && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-[#C4521A]">Baschet</span>
                        </>
                      )}
                      {typeof best === 'number' && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{formatTime(best)}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {unlocked && (
                  <span className="w-9 h-9 rounded-lg bg-[#F4E6CE] group-hover:bg-[#D95338] group-hover:text-white text-[#2D1E18] flex items-center justify-center shrink-0 transition-colors">
                    <Play className="w-4 h-4 fill-current" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
