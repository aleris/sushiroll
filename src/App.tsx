import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Grid,
  Home,
  Pause,
  Play,
  RotateCcw,
  Shirt,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { GameCanvas, VirtualControlState } from './components/GameCanvas';
import { LevelSelectModal } from './components/LevelSelectModal';
import { ShopModal } from './components/ShopModal';
import { TitleScreen } from './components/TitleScreen';
import { soundEngine } from './game/audio';
import { LEVELS, MAX_JUMPS } from './game/levels';
import { DEFAULT_SAVE, isItemUnlocked, loadSaveData, persistSaveData } from './game/shopData';
import {
  GameScreen,
  HudSnapshot,
  LevelCompleteInfo,
  SaveData,
  ShopItem,
} from './game/types';

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function App() {
  const [save, setSave] = useState<SaveData>(() => {
    const loaded = loadSaveData();
    soundEngine.setMuted(loaded.muted);
    return loaded;
  });

  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [returnScreenFromOverlay, setReturnScreenFromOverlay] = useState<GameScreen>('TITLE');
  const [activeLevelId, setActiveLevelId] = useState<number>(() => {
    const highest = loadSaveData().completedLevels.reduce((m, id) => Math.max(m, id), 0);
    return Math.min(LEVELS.length, highest + 1);
  });
  const [runKey, setRunKey] = useState(0);
  const [completeInfo, setCompleteInfo] = useState<LevelCompleteInfo | null>(null);
  const [showLevelHint, setShowLevelHint] = useState(true);

  const activeLevel = useMemo(
    () => LEVELS.find((l) => l.id === activeLevelId) ?? LEVELS[0],
    [activeLevelId]
  );

  const [hud, setHud] = useState<HudSnapshot>(() => ({
    levelId: activeLevel.id,
    levelName: activeLevel.name,
    sushiCollected: 0,
    sushiTotal:
      activeLevel.sushi.length + (activeLevel.basketball ? activeLevel.basketball.rewardSushi : 0),
    coinsEarnedThisRun: 0,
    hearts: 3,
    maxHearts: 3,
    elapsedTime: 0,
    jumpsRemaining: MAX_JUMPS,
    maxJumps: MAX_JUMPS,
  }));

  const virtualControlsRef = useRef<VirtualControlState>({
    left: false,
    right: false,
    jumpQueued: false,
  });

  // Persist save changes to localStorage
  useEffect(() => {
    persistSaveData(save);
    soundEngine.setMuted(save.muted);
  }, [save]);

  // Auto-hide quiet level tip after 5.5s so the playfield stays pristine
  useEffect(() => {
    if (screen !== 'PLAYING') return;
    setShowLevelHint(true);
    const timer = window.setTimeout(() => setShowLevelHint(false), 5500);
    return () => window.clearTimeout(timer);
  }, [screen, activeLevelId, runKey]);

  const startLevel = useCallback((levelId: number) => {
    setActiveLevelId(levelId);
    setRunKey((k) => k + 1);
    setCompleteInfo(null);
    setScreen('PLAYING');
  }, []);

  const handleRestartLevel = useCallback(() => {
    soundEngine.playClick();
    setRunKey((k) => k + 1);
    setCompleteInfo(null);
    setScreen('PLAYING');
  }, []);

  const handleToggleMute = useCallback(() => {
    setSave((prev) => {
      const nextMuted = !prev.muted;
      soundEngine.setMuted(nextMuted);
      if (!nextMuted) soundEngine.playClick();
      return { ...prev, muted: nextMuted };
    });
  }, []);

  const handleResetAll = useCallback(() => {
    soundEngine.playClick();
    setSave((prev) => ({
      ...structuredClone(DEFAULT_SAVE),
      muted: prev.muted,
    }));
    setActiveLevelId(1);
    setCompleteInfo(null);
    setRunKey((k) => k + 1);
  }, []);

  const handleSushiCollected = useCallback((coinsAwarded: number) => {
    setSave((prev) => ({
      ...prev,
      coins: prev.coins + coinsAwarded,
    }));
  }, []);

  const handleLevelComplete = useCallback(
    (elapsedTime: number, sushiCoins: number) => {
      const lvl = LEVELS.find((l) => l.id === activeLevelId) ?? LEVELS[0];
      let firstClear = false;
      let bonus = 0;

      setSave((prev) => {
        firstClear = !prev.completedLevels.includes(lvl.id);
        bonus = firstClear ? lvl.clearBonus : Math.max(1, Math.round(lvl.clearBonus * 0.35));
        const completedLevels = firstClear
          ? [...prev.completedLevels, lvl.id].sort((a, b) => a - b)
          : prev.completedLevels;
        const prevBest = prev.bestTimes[lvl.id];
        const bestTimes = {
          ...prev.bestTimes,
          [lvl.id]: typeof prevBest === 'number' ? Math.min(prevBest, elapsedTime) : elapsedTime,
        };
        return {
          ...prev,
          coins: prev.coins + bonus,
          completedLevels,
          bestTimes,
        };
      });

      const isFirst = !save.completedLevels.includes(lvl.id);
      const computedBonus = isFirst ? lvl.clearBonus : Math.max(1, Math.round(lvl.clearBonus * 0.35));

      setCompleteInfo({
        levelId: lvl.id,
        levelName: lvl.name,
        sushiCoins,
        bonusCoins: computedBonus,
        isFirstClear: isFirst,
        elapsedTime,
        hasNextLevel: lvl.id < LEVELS.length,
      });
      setScreen('LEVEL_COMPLETE');
    },
    [activeLevelId, save.completedLevels]
  );

  const handleGameOver = useCallback(() => {
    setScreen('GAME_OVER');
  }, []);

  const handlePauseToggle = useCallback(() => {
    setScreen((prev) => {
      if (prev === 'PLAYING') {
        soundEngine.playClick();
        return 'PAUSED';
      }
      if (prev === 'PAUSED') {
        soundEngine.playClick();
        return 'PLAYING';
      }
      return prev;
    });
  }, []);

  const openShopFrom = useCallback((from: GameScreen) => {
    setReturnScreenFromOverlay(from);
    setScreen('SHOP');
  }, []);

  const openLevelsFrom = useCallback((from: GameScreen) => {
    setReturnScreenFromOverlay(from);
    setScreen('LEVEL_SELECT');
  }, []);

  const handleBuyOrEquip = useCallback((item: ShopItem) => {
    setSave((prev) => {
      const unlocked = isItemUnlocked(prev, item.category, item.id);
      if (unlocked) {
        soundEngine.playClick();
        return {
          ...prev,
          equipped: {
            ...prev.equipped,
            [item.category]: item.id,
          },
        };
      }
      if (prev.coins < item.price) return prev;
      soundEngine.playBuy();
      const catUnlocked = prev.unlocked[item.category] as string[];
      return {
        ...prev,
        coins: prev.coins - item.price,
        unlocked: {
          ...prev.unlocked,
          [item.category]: [...catUnlocked, item.id],
        },
        equipped: {
          ...prev.equipped,
          [item.category]: item.id,
        },
      };
    });
  }, []);

  // Keyboard shortcuts for Victory / Game Over modals
  useEffect(() => {
    if (screen !== 'LEVEL_COMPLETE' && screen !== 'GAME_OVER') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Enter' || e.code === 'Space') {
        e.preventDefault();
        if (screen === 'LEVEL_COMPLETE' && completeInfo) {
          soundEngine.playClick();
          if (completeInfo.hasNextLevel) {
            startLevel(completeInfo.levelId + 1);
          } else {
            openShopFrom('TITLE');
          }
        } else if (screen === 'GAME_OVER') {
          handleRestartLevel();
        }
      } else if (e.code === 'KeyR' && screen === 'GAME_OVER') {
        e.preventDefault();
        handleRestartLevel();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, completeInfo, startLevel, handleRestartLevel, openShopFrom]);

  const nextLevelId = useMemo(() => {
    const highest = save.completedLevels.reduce((m, id) => Math.max(m, id), 0);
    return Math.min(LEVELS.length, highest + 1);
  }, [save.completedLevels]);

  const isInArena =
    screen === 'PLAYING' ||
    screen === 'PAUSED' ||
    screen === 'LEVEL_COMPLETE' ||
    screen === 'GAME_OVER' ||
    ((screen === 'SHOP' || screen === 'LEVEL_SELECT') &&
      (returnScreenFromOverlay === 'PLAYING' ||
        returnScreenFromOverlay === 'PAUSED' ||
        returnScreenFromOverlay === 'LEVEL_COMPLETE' ||
        returnScreenFromOverlay === 'GAME_OVER'));

  const isSimulationPaused = screen !== 'PLAYING';

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#1D1612] flex items-center justify-center">
      {/* Title Screen */}
      {!isInArena && (
        <TitleScreen
          save={save}
          nextLevelId={nextLevelId}
          totalLevels={LEVELS.length}
          isActive={screen === 'TITLE'}
          onStartPlay={() => startLevel(nextLevelId)}
          onOpenLevels={() => openLevelsFrom('TITLE')}
          onOpenShop={() => openShopFrom('TITLE')}
          onToggleMute={handleToggleMute}
          onResetAll={handleResetAll}
        />
      )}

      {/* Fixed Single-Screen 16:9 Static Playfield Arena */}
      {isInArena && (
        <div className="relative w-full h-full flex items-center justify-center p-1 sm:p-2">
          <div className="relative w-full max-w-[160vh] aspect-video max-h-full rounded-xl overflow-hidden border-[3px] border-[#3A271E] shadow-[0_14px_44px_rgba(0,0,0,0.55)] bg-[#231B16]">
            <GameCanvas
              level={activeLevel}
              runKey={runKey}
              paused={isSimulationPaused}
              customization={save.equipped}
              virtualControlsRef={virtualControlsRef}
              onHudUpdate={setHud}
              onSushiCollected={handleSushiCollected}
              onLevelComplete={handleLevelComplete}
              onGameOver={handleGameOver}
              onPauseRequest={handlePauseToggle}
              onQuickRestart={handleRestartLevel}
            />

            {/* Low-Occlusion World-Matched Top Perimeter HUD (pointer-events-none wrapper, no backdrop-filter) */}
            <div className="pointer-events-none absolute inset-x-0 top-0 p-2.5 sm:p-3.5 flex items-start justify-between gap-3 z-10">
              {/* Left cluster: Level name, Sushi count, Hearts */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-[#FFFBF2]/95 border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] text-[#2D1E18]">
                  <span className="font-display font-bold text-sm sm:text-base whitespace-nowrap">
                    Niv. {hud.levelId} · {hud.levelName}
                  </span>
                </div>

                <div className="flex items-center gap-3 px-3.5 py-1.5 rounded-xl bg-[#FFFBF2]/95 border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] text-[#2D1E18] font-display font-bold text-sm sm:text-base tabular-nums">
                  {/* Inline Sushi icon */}
                  <span className="inline-flex items-center gap-1.5">
                    <svg width="20" height="18" viewBox="0 0 24 20" aria-hidden="true">
                      <rect x="3" y="8" width="18" height="9" rx="4" fill="#FFFDF7" stroke="#2D1E18" strokeWidth="2" />
                      <path d="M2 10 Q3 2 12 2 Q21 2 22 10 Q12 13 2 10 Z" fill="#FF784E" stroke="#2D1E18" strokeWidth="2" />
                    </svg>
                    <span>
                      {hud.sushiCollected}/{hud.sushiTotal}
                    </span>
                  </span>

                  <span aria-hidden="true" className="text-[#C4AE98]">·</span>

                  {/* Inline Coin readout */}
                  <span className="inline-flex items-center gap-1.5">
                    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" fill="#F5BE3B" stroke="#2D1E18" strokeWidth="2.2" />
                      <rect x="9.5" y="9.5" width="5" height="5" rx="1" fill="#D98B1E" />
                    </svg>
                    <span>{save.coins}</span>
                  </span>

                  <span aria-hidden="true" className="text-[#C4AE98]">·</span>

                  {/* Hearts */}
                  <span className="inline-flex items-center gap-1" aria-label={`${hud.hearts} vieți rămase`}>
                    {Array.from({ length: hud.maxHearts }).map((_, idx) => (
                      <svg key={idx} width="17" height="16" viewBox="0 0 24 22" aria-hidden="true">
                        <path
                          d="M12 20.5 C12 20.5 2 13.8 2 7.2 C2 3.8 4.6 1.5 7.6 1.5 C9.6 1.5 11.2 2.6 12 4.1 C12.8 2.6 14.4 1.5 16.4 1.5 C19.4 1.5 22 3.8 22 7.2 C22 13.8 12 20.5 12 20.5 Z"
                          fill={idx < hud.hearts ? '#E54B4B' : '#E6D9C7'}
                          stroke="#2D1E18"
                          strokeWidth="2.1"
                          strokeLinejoin="round"
                        />
                      </svg>
                    ))}
                  </span>
                </div>
              </div>

              {/* Right cluster: Timer + Interactive Quick Actions */}
              <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                <span className="hidden md:inline-block px-3 py-1.5 rounded-xl bg-[#FFFBF2]/92 border-2 border-[#2D1E18] font-display font-semibold text-sm text-[#2D1E18] tabular-nums">
                  {formatClock(hud.elapsedTime)}
                </span>

                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    openShopFrom('PLAYING');
                  }}
                  aria-label="Deschide garderoba"
                  title="Garderobă"
                  className="h-9 px-3 rounded-xl bg-[#FFE7A8] hover:bg-[#FFD873] text-[#2D1E18] border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] inline-flex items-center gap-1.5 font-display font-semibold text-xs sm:text-sm cursor-pointer active:translate-y-0.5 transition-transform"
                >
                  <Shirt className="w-4 h-4" />
                  <span className="hidden sm:inline">Garderobă</span>
                </button>

                <button
                  type="button"
                  onClick={handleRestartLevel}
                  aria-label="Reîncepe nivelul"
                  title="Reîncepe (R)"
                  className="w-9 h-9 rounded-xl bg-[#FFFBF2] hover:bg-[#FFF0D6] text-[#2D1E18] border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] flex items-center justify-center cursor-pointer active:translate-y-0.5 transition-transform"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={save.muted ? 'Pornește sunetul' : 'Oprește sunetul'}
                  className="w-9 h-9 rounded-xl bg-[#FFFBF2] hover:bg-[#FFF0D6] text-[#2D1E18] border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] flex items-center justify-center cursor-pointer active:translate-y-0.5 transition-transform"
                >
                  {save.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={handlePauseToggle}
                  aria-label="Pauză"
                  title="Pauză (Esc)"
                  className="w-9 h-9 rounded-xl bg-[#FFFBF2] hover:bg-[#FFF0D6] text-[#2D1E18] border-2 border-[#2D1E18] shadow-[0_3px_0_#2D1E18] flex items-center justify-center cursor-pointer active:translate-y-0.5 transition-transform"
                >
                  <Pause className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Brief friendly tip toast at top-center for the first few seconds */}
            {screen === 'PLAYING' && showLevelHint && activeLevel.hint && (
              <div className="pointer-events-none absolute inset-x-0 top-16 flex justify-center px-4 z-10">
                <p className="px-4 py-1.5 rounded-xl bg-[#2D1E18]/86 text-[#FFFBF2] text-xs sm:text-sm font-medium text-center shadow-md">
                  {activeLevel.hint}
                </p>
              </div>
            )}

            {/* Touch-friendly on-screen controls (visible on touch/narrow viewports) */}
            {screen === 'PLAYING' && (
              <div className="pointer-events-none lg:hidden absolute inset-x-0 bottom-2.5 px-3 flex items-end justify-between z-10">
                <div className="pointer-events-auto flex items-center gap-2.5">
                  <button
                    type="button"
                    aria-label="Stânga"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      virtualControlsRef.current.left = true;
                    }}
                    onPointerUp={() => {
                      virtualControlsRef.current.left = false;
                    }}
                    onPointerLeave={() => {
                      virtualControlsRef.current.left = false;
                    }}
                    onPointerCancel={() => {
                      virtualControlsRef.current.left = false;
                    }}
                    className="w-13 h-13 rounded-2xl bg-[#FFFBF2]/85 active:bg-[#FFE4A8] border-2 border-[#2D1E18] text-[#2D1E18] flex items-center justify-center shadow-[0_3px_0_#2D1E18]"
                  >
                    <ArrowLeft className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    aria-label="Dreapta"
                    onPointerDown={(e) => {
                      e.preventDefault();
                      virtualControlsRef.current.right = true;
                    }}
                    onPointerUp={() => {
                      virtualControlsRef.current.right = false;
                    }}
                    onPointerLeave={() => {
                      virtualControlsRef.current.right = false;
                    }}
                    onPointerCancel={() => {
                      virtualControlsRef.current.right = false;
                    }}
                    className="w-13 h-13 rounded-2xl bg-[#FFFBF2]/85 active:bg-[#FFE4A8] border-2 border-[#2D1E18] text-[#2D1E18] flex items-center justify-center shadow-[0_3px_0_#2D1E18]"
                  >
                    <ArrowRight className="w-6 h-6" />
                  </button>
                </div>

                <button
                  type="button"
                  aria-label="Sari"
                  onPointerDown={(e) => {
                    e.preventDefault();
                    virtualControlsRef.current.jumpQueued = true;
                  }}
                  className="pointer-events-auto w-15 h-15 rounded-2xl bg-[#D95338]/92 active:bg-[#B83E25] border-2 border-[#2D1E18] text-white flex items-center justify-center shadow-[0_4px_0_#2D1E18]"
                >
                  <ArrowUp className="w-7 h-7" />
                </button>
              </div>
            )}

            {/* PAUSE MODAL */}
            {screen === 'PAUSED' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#1D140F]/65">
                <div className="w-full max-w-sm bg-[#FBF6EC] border-[3px] border-[#2D1E18] rounded-2xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.45)] text-center">
                  <h2 className="font-display text-3xl font-bold text-[#2D1E18]">Pauză</h2>
                  <p className="mt-1 text-sm text-[#6E5343]">
                    Nivelul {activeLevel.id} · {activeLevel.name}
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setScreen('PLAYING');
                      }}
                      className="w-full py-3 px-4 rounded-xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold text-lg border-2 border-[#2D1E18] shadow-[0_4px_0_#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Play className="w-5 h-5 fill-current" />
                      Continuă
                    </button>

                    <button
                      type="button"
                      onClick={handleRestartLevel}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#FFFDF9] hover:bg-[#FFF2DA] text-[#2D1E18] font-display font-semibold border-2 border-[#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reîncepe Nivelul
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        openShopFrom('PAUSED');
                      }}
                      className="w-full py-2.5 px-4 rounded-xl bg-[#FFE7A8] hover:bg-[#FFD873] text-[#2D1E18] font-display font-semibold border-2 border-[#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Shirt className="w-4 h-4" />
                      Garderobă ({save.coins} {save.coins === 1 ? 'bănuț' : 'bănuți'})
                    </button>

                    <div className="grid grid-cols-2 gap-2.5 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          openLevelsFrom('PAUSED');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#F2E6D3] hover:bg-[#E8D5B8] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Grid className="w-4 h-4" />
                        Niveluri
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setScreen('TITLE');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#F2E6D3] hover:bg-[#E8D5B8] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Home className="w-4 h-4" />
                        Acasă
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* LEVEL COMPLETE MODAL */}
            {screen === 'LEVEL_COMPLETE' && completeInfo && (
              <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#1D140F]/65">
                <div className="w-full max-w-md bg-[#FBF6EC] border-[3px] border-[#2D1E18] rounded-2xl p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] text-center">
                  <div className="mx-auto w-14 h-14 rounded-2xl bg-[#FFE7A8] border-2 border-[#2D1E18] flex items-center justify-center mb-3">
                    <svg width="34" height="28" viewBox="0 0 34 28" aria-hidden="true">
                      <rect x="4" y="12" width="26" height="12" rx="5" fill="#FFFDF7" stroke="#2D1E18" strokeWidth="2.4" />
                      <path d="M2 14 Q4 3 17 3 Q30 3 32 14 Q17 18 2 14 Z" fill="#FF784E" stroke="#2D1E18" strokeWidth="2.4" />
                    </svg>
                  </div>

                  <h2 className="font-display text-3xl font-bold text-[#2D1E18]">
                    {completeInfo.hasNextLevel ? 'Nivel Complet!' : 'Toate Nivelurile Gata!'}
                  </h2>
                  <p className="mt-1 text-sm text-[#6E5343]">
                    Ai cules tot sushi-ul din {completeInfo.levelName} în{' '}
                    <span className="font-semibold text-[#2D1E18] tabular-nums">
                      {formatClock(completeInfo.elapsedTime)}
                    </span>
                    .
                  </p>

                  {/* Reward breakdown */}
                  <div className="mt-4 py-3 px-4 rounded-xl bg-[#F3E8D5] border border-[#DFCEB5] flex items-center justify-around text-sm tabular-nums">
                    <div>
                      <div className="text-xs text-[#6E5343]">Sushi cules</div>
                      <div className="font-display font-bold text-lg text-[#2D1E18]">
                        +{completeInfo.sushiCoins}
                      </div>
                    </div>
                    <div className="h-8 w-px bg-[#D9C5A9]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-[#6E5343]">
                        {completeInfo.isFirstClear ? 'Bonus nivel' : 'Bonus rejucare'}
                      </div>
                      <div className="font-display font-bold text-lg text-[#C43E24]">
                        +{completeInfo.bonusCoins}
                      </div>
                    </div>
                    <div className="h-8 w-px bg-[#D9C5A9]" aria-hidden="true" />
                    <div>
                      <div className="text-xs text-[#6E5343]">Total bănuți</div>
                      <div className="font-display font-bold text-lg text-[#A86A0E]">
                        {save.coins}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5">
                    {completeInfo.hasNextLevel ? (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          startLevel(completeInfo.levelId + 1);
                        }}
                        className="w-full py-3 px-5 rounded-xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold text-lg border-2 border-[#2D1E18] shadow-[0_4px_0_#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <Play className="w-5 h-5 fill-current" />
                        Nivelul Următor
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          startLevel(1);
                        }}
                        className="w-full py-3 px-5 rounded-xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold text-lg border-2 border-[#2D1E18] shadow-[0_4px_0_#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <RotateCcw className="w-5 h-5" />
                        Joacă din Nou de la Nivelul 1
                      </button>
                    )}

                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          openShopFrom('LEVEL_COMPLETE');
                        }}
                        className="py-2.5 px-2.5 rounded-xl bg-[#FFE7A8] hover:bg-[#FFD873] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Shirt className="w-4 h-4 shrink-0" />
                        Garderobă
                      </button>

                      <button
                        type="button"
                        onClick={handleRestartLevel}
                        className="py-2.5 px-2.5 rounded-xl bg-[#FFFDF9] hover:bg-[#FFF2DA] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-4 h-4 shrink-0" />
                        Rejoacă
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setScreen('TITLE');
                        }}
                        className="py-2.5 px-2.5 rounded-xl bg-[#F2E6D3] hover:bg-[#E8D5B8] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Home className="w-4 h-4 shrink-0" />
                        Acasă
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* GAME OVER MODAL */}
            {screen === 'GAME_OVER' && (
              <div className="absolute inset-0 z-30 flex items-center justify-center p-4 bg-[#1D140F]/65">
                <div className="w-full max-w-sm bg-[#FBF6EC] border-[3px] border-[#2D1E18] rounded-2xl p-6 shadow-[0_16px_40px_rgba(0,0,0,0.45)] text-center">
                  <h2 className="font-display text-3xl font-bold text-[#2D1E18]">Au! Ai căzut!</h2>
                  <p className="mt-1.5 text-sm text-[#6E5343]">
                    Ai păstrat toți bănuții adunați din sushi. Încearcă încă o dată — sigur reușești!
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <button
                      type="button"
                      onClick={handleRestartLevel}
                      className="w-full py-3 px-4 rounded-xl bg-[#D95338] hover:bg-[#C6452B] text-white font-display font-bold text-lg border-2 border-[#2D1E18] shadow-[0_4px_0_#2D1E18] inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-5 h-5" />
                      Reîncepe Nivelul
                    </button>

                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          openShopFrom('GAME_OVER');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#FFE7A8] hover:bg-[#FFD873] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Shirt className="w-4 h-4" />
                        Garderobă
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          setScreen('TITLE');
                        }}
                        className="py-2.5 px-3 rounded-xl bg-[#F2E6D3] hover:bg-[#E8D5B8] text-[#2D1E18] font-display font-semibold text-sm border-2 border-[#2D1E18] inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Home className="w-4 h-4" />
                        Acasă
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Wardrobe & Customization Shop Overlay */}
      {screen === 'SHOP' && (
        <ShopModal
          save={save}
          onBuyOrEquip={handleBuyOrEquip}
          onClose={() => setScreen(returnScreenFromOverlay)}
        />
      )}

      {/* Level Select Overlay */}
      {screen === 'LEVEL_SELECT' && (
        <LevelSelectModal
          save={save}
          onSelectLevel={(id) => startLevel(id)}
          onClose={() => setScreen(returnScreenFromOverlay)}
        />
      )}
    </main>
  );
}
