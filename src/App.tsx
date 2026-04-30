import React from 'react';
import { MusicPlayer } from './components/MusicPlayer';
import { useSnake } from './hooks/useSnake';
import { RefreshCcw, Gamepad2 } from 'lucide-react';

export default function App() {
  const { snake, food, score, isGameOver, isPaused, resetGame, gridSize } = useSnake();

  return (
    <div className="min-h-screen bg-slate-950 text-white font-sans overflow-hidden flex flex-col items-center justify-center relative selection:bg-fuchsia-500/30">
      {/* Subtle grid background for the whole page */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

      {/* Header & Score */}
      <header className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10 hidden sm:flex">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-fuchsia-500/20 rounded-xl border border-fuchsia-500/50 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
            <Gamepad2 size={28} className="text-fuchsia-400" />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400 drop-shadow-[0_0_8px_rgba(217,70,239,0.5)]">
            Neon<br/>Snake
          </h1>
        </div>

        <div className="flex flex-col items-end">
          <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest mb-1 shadow-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">Score</span>
          <div className="text-5xl font-black text-white font-mono tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            {score.toString().padStart(4, '0')}
          </div>
        </div>
      </header>
      
      {/* Mobile-only header layout */}
      <header className="absolute top-4 w-full px-4 flex justify-between items-center z-10 sm:hidden">
        <h1 className="text-xl font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
          Neon Snake
        </h1>
        <div className="flex flex-col items-end">
          <div className="text-3xl font-black text-white font-mono tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
            {score.toString().padStart(4, '0')}
          </div>
        </div>
      </header>

      {/* Game Board container */}
      <main className="relative z-10 w-full max-w-[500px] aspect-square p-4 sm:p-8 flex items-center justify-center mt-12 sm:mt-0">
        {/* Outer Glow frame */}
        <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 blur-3xl rounded-full -z-10"></div>

        <div className="w-full aspect-square bg-slate-900 border-2 border-slate-800 rounded-lg shadow-2xl relative overflow-hidden flex flex-col pointer-events-auto shadow-[0_0_50px_rgba(0,0,0,0.8)]">

          {/* Grid visual overlay */}
          <div
            className="absolute inset-0 grid pointer-events-none opacity-20 mix-blend-screen"
            style={{
              gridTemplateColumns: `repeat(${gridSize}, minmax(0, 1fr))`,
              gridTemplateRows: `repeat(${gridSize}, minmax(0, 1fr))`,
            }}
          >
              {Array.from({ length: gridSize * gridSize }).map((_, i) => (
                  <div key={i} className="border border-white/5" />
              ))}
          </div>

          {/* Game Grid */}
          <div className="w-full h-full relative">
            {/* Food */}
            <div
                className="absolute bg-lime-400 rounded-sm shadow-[0_0_12px_rgba(163,230,53,1)] animate-pulse"
                style={{
                    left: `${(food.x / gridSize) * 100}%`,
                    top: `${(food.y / gridSize) * 100}%`,
                    width: `${100 / gridSize}%`,
                    height: `${100 / gridSize}%`,
                    transform: 'scale(0.8)'
                }}
            />

            {/* Snake */}
            {snake.map((segment, index) => {
                const isHead = index === 0;
                return (
                    <div
                        key={`${segment.x}-${segment.y}-${index}`}
                        className={`absolute rounded-sm transition-all duration-75 ${
                            isHead
                            ? 'bg-fuchsia-400 shadow-[0_0_15px_rgba(217,70,239,1)] z-10'
                            : 'bg-fuchsia-600 shadow-[0_0_8px_rgba(217,70,239,0.4)]'
                        }`}
                        style={{
                            left: `${(segment.x / gridSize) * 100}%`,
                            top: `${(segment.y / gridSize) * 100}%`,
                            width: `${100 / gridSize}%`,
                            height: `${100 / gridSize}%`,
                            transform: isHead ? 'scale(0.95)' : 'scale(0.85)'
                        }}
                    />
                )
            })}
          </div>

          {/* Overlays (Game Over / Paused) */}
          {(isGameOver || isPaused) && (
              <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
                  <h2 className="text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-red-500 drop-shadow-[0_0_10px_rgba(239,68,68,0.5)]">
                      {isGameOver ? 'SYS_FAILURE' : 'PAUSED'}
                  </h2>
                  {isGameOver && (
                     <div className="text-slate-400 mb-8 font-mono text-center">
                         <p>FINAL SCORE: {score}</p>
                         <p className="text-xs mt-4 opacity-50">Press Space to Pause/Unpause</p>
                     </div>
                  )}
                  {!isGameOver && (
                     <div className="text-slate-400 mb-8 font-mono text-center text-xs opacity-50">
                         <p>Press Space to Resume</p>
                     </div>
                  )}
                  {isGameOver && (
                      <button
                        onClick={resetGame}
                        className="flex items-center justify-center gap-2 bg-transparent border border-fuchsia-500 text-fuchsia-400 px-6 py-3 rounded-md hover:bg-fuchsia-500/10 hover:shadow-[0_0_20px_rgba(217,70,239,0.3)] transition-all uppercase tracking-widest font-mono text-sm"
                      >
                         <RefreshCcw size={18} />
                         Reboot
                      </button>
                  )}
              </div>
          )}

        </div>
      </main>

      <MusicPlayer />
    </div>
  );
}
