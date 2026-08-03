import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Pause, Play, RotateCcw, SkipForward } from 'lucide-react';

const MIN_DISKS = 3;
const MAX_DISKS = 8;
const PLAYBACK_DELAY = 650;

function clampDisks(value) {
  const numericValue = Number.parseInt(value, 10);

  if (Number.isNaN(numericValue)) {
    return MIN_DISKS;
  }

  return Math.min(MAX_DISKS, Math.max(MIN_DISKS, numericValue));
}

function generateMoves(diskCount) {
  const result = [];

  const solve = (count, from, to, aux) => {
    if (count === 1) {
      result.push({ from, to });
      return;
    }

    solve(count - 1, from, aux, to);
    result.push({ from, to });
    solve(count - 1, aux, to, from);
  };

  solve(diskCount, 0, 2, 1);
  return result;
}

function createInitialTowers(diskCount) {
  return [Array.from({ length: diskCount }, (_, index) => diskCount - index), [], []];
}

function deriveTowers(diskCount, moves, currentStep) {
  const towers = createInitialTowers(diskCount);

  for (let index = 0; index < currentStep; index += 1) {
    const move = moves[index];

    // if (!move) {
    //   break;
    // }

    const disk = towers[move.from].pop();

    if (typeof disk === 'number') {
      towers[move.to].push(disk);
    }
  }

  return towers;
}

export default function TowerOfHanoi() {
  const [diskCount, setDiskCount] = useState(3);
  const [inputValue, setInputValue] = useState('3');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const moves = useMemo(() => generateMoves(diskCount), [diskCount]);
  const towers = useMemo(() => deriveTowers(diskCount, moves, currentStep), [diskCount, moves, currentStep]);

  const totalMoves = moves.length;
  const safeCurrentStep = Math.min(currentStep, totalMoves);

  const resetPuzzle = (nextDiskCount = diskCount) => {
    const validatedCount = clampDisks(nextDiskCount);
    setDiskCount(validatedCount);
    setInputValue(String(validatedCount));
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const applyDiskCount = (value) => {
    const validatedCount = clampDisks(value);
    resetPuzzle(validatedCount);
  };

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    if (currentStep >= totalMoves) {
      setIsPlaying(false);
      return undefined;
    }

    const intervalId = window.setInterval(() => {
      setCurrentStep((previousStep) => {
        if (previousStep >= totalMoves) {
          setIsPlaying(false);
          return previousStep;
        }

        const nextStep = previousStep + 1;

        if (nextStep >= totalMoves) {
          setIsPlaying(false);
        }

        return nextStep;
      });
    }, PLAYBACK_DELAY);

    return () => window.clearInterval(intervalId);
  }, [isPlaying, currentStep, totalMoves]);

  const handleInputChange = (event) => {
    const value = event.target.value;
    setInputValue(value);

    if (value === '') {
      return;
    }

    const parsedValue = Number.parseInt(value, 10);

    if (Number.isNaN(parsedValue)) {
      return;
    }

    if (parsedValue >= MIN_DISKS && parsedValue <= MAX_DISKS) {
      setDiskCount(parsedValue);
      setCurrentStep(0);
      setIsPlaying(false);
    }
  };

  const handleBlur = () => {
    applyDiskCount(inputValue);
  };

  const handlePlayPause = () => {
    if (currentStep >= totalMoves) {
      setCurrentStep(0);
    }

    setIsPlaying((previousValue) => !previousValue);
  };

  const handleNextStep = () => {
    setIsPlaying(false);
    setCurrentStep((previousStep) => Math.min(previousStep + 1, totalMoves));
  };

  return (
    <div className="min-h-screen w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.95),_rgba(226,232,240,0.95)_38%,_rgba(15,23,42,0.96)_100%)] px-4 py-8 text-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <section className="overflow-hidden rounded-[2rem] border border-white/15 bg-slate-950/70 shadow-2xl shadow-slate-950/30 backdrop-blur-xl">
          <div className="grid gap-6 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-xl font-medium text-cyan-100">
              Tower of Hanoi Simulator
            </div>

              <div className="flex flex-wrap items-center gap-3 rounded-3xl border border-white/10 bg-white/5 p-4">
                <label className="flex items-center gap-3 text-sm font-medium text-slate-200">
                  Number of disks
                  <input
                    type="number"
                    min={MIN_DISKS}
                    max={MAX_DISKS}
                    value={inputValue}
                    onChange={handleInputChange}
                    onBlur={handleBlur}
                    className="w-24 rounded-2xl border border-white/15 bg-slate-900/80 px-3 py-2 text-center text-base text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/30"
                  />
                </label>
                <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-xs font-medium text-amber-100">
                  Valid range: {MIN_DISKS}-{MAX_DISKS}
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Move Counter</p>
                <div className="mt-3 text-4xl font-semibold text-white">
                  {safeCurrentStep}
                  <span className="text-slate-400"> / {totalMoves}</span>
                </div>
                <p className="mt-2 text-sm text-slate-400">Current move over total required moves.</p>
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">State</p>
                <div className="mt-3 text-2xl font-semibold text-white">
                  {isPlaying ? 'Playing' : currentStep === totalMoves ? 'Solved' : 'Paused'}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-slate-950/45 px-6 py-5 lg:px-8">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePlayPause}
                className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-cyan-300/50"
              >
                {isPlaying ? <Pause size={18} /> : <Play size={18} />}
                {isPlaying ? 'Pause' : 'Play'}
              </button>

              <button
                type="button"
                onClick={handleNextStep}
                disabled={currentStep >= totalMoves}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <SkipForward size={18} />
                Next Step
              </button>

              <button
                type="button"
                onClick={() => resetPuzzle(inputValue)}
                className="inline-flex items-center gap-2 rounded-full border border-rose-300/20 bg-rose-400/10 px-5 py-3 text-sm font-semibold text-rose-100 transition hover:bg-rose-400/20"
              >
                <RotateCcw size={18} />
                Reset
              </button>
            </div>
          </div>
        </section>

        <section className="rounded-[2rem] border border-white/10 bg-slate-950/55 p-4 shadow-2xl shadow-slate-950/30 backdrop-blur-xl md:p-6">
          <div className="grid min-h-[32rem] gap-4 lg:grid-cols-3">
            {towers.map((tower, towerIndex) => {
              const labels = ['Source', 'Auxiliary', 'Destination'];
              const towerHue = [190, 260, 18][towerIndex];

              return (
                <div
                  key={towerIndex}
                  className="relative flex min-h-[28rem] flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/60 p-5"
                >
                  <div className="flex items-center justify-between text-sm text-slate-400">
                    <span>{labels[towerIndex]}</span>
                    <span>{tower.length} disks</span>
                  </div>

                  <div className="relative mt-6 flex flex-1 items-end justify-center overflow-hidden rounded-[1.75rem] border border-white/5 bg-[linear-gradient(180deg,rgba(255,255,255,0.03),rgba(255,255,255,0.01))] px-4 pb-8 pt-8">
                    <div className="absolute bottom-5 left-1/2 h-[75%] w-3 -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-300/80 via-white/50 to-transparent opacity-70 blur-[0.2px]" />
                    <div className="absolute bottom-4 left-1/2 h-4 w-[76%] -translate-x-1/2 rounded-full bg-slate-950 shadow-[0_0_35px_rgba(15,23,42,0.75)]" />
                    <div
                      className="absolute bottom-8 left-1/2 h-[78%] w-1.5 -translate-x-1/2 rounded-full"
                      style={{
                        background: `linear-gradient(180deg, hsla(${towerHue}, 92%, 72%, 0.85), rgba(255,255,255,0.12))`,
                      }}
                    />

                    <div className="relative z-10 flex w-full flex-col-reverse items-center gap-2 pb-2">
                      {tower.map((diskSize) => {
                        const widthPercent = 28 + (diskSize / diskCount) * 62;
                        const gradientStops = [
                          'linear-gradient(135deg, #22d3ee 0%, #0f766e 100%)',
                          'linear-gradient(135deg, #f472b6 0%, #7c3aed 100%)',
                          'linear-gradient(135deg, #f59e0b 0%, #ef4444 100%)',
                          'linear-gradient(135deg, #38bdf8 0%, #6366f1 100%)',
                          'linear-gradient(135deg, #34d399 0%, #0ea5e9 100%)',
                          'linear-gradient(135deg, #fb7185 0%, #f97316 100%)',
                          'linear-gradient(135deg, #c084fc 0%, #3b82f6 100%)',
                          'linear-gradient(135deg, #f9a8d4 0%, #14b8a6 100%)',
                        ];
                        const background = gradientStops[(diskSize - 1) % gradientStops.length];

                        return (
                          <motion.div
                              key={diskSize}
                              layout
                              layoutId={`disk-${diskSize}`}
                              initial={false}
                              transition={{ 
                                type: 'spring', 
                                stiffness: 200,
                                damping: 15, 
                                mass: 1.2,     
                                restDelta: 0.01  
                              }}
                              whileLayout={{ 
                                scale: 1.15, 
                                zIndex: 50,
                                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
                              }}
                              className="relative flex h-9 items-center justify-center rounded-full border border-white/20 text-xs font-semibold tracking-wide text-white shadow-[0_12px_30px_rgba(15,23,42,0.35)]"
                              style={{ width: `${widthPercent}%`, background }}
                            >
                              <span className="opacity-90">Disk {diskSize}</span>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}