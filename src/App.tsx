import React, { useState } from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';

export default function App() {
  const [highScore, setHighScore] = useState(0);

  const handleScoreChange = (score: number) => {
    if (score > highScore) {
      setHighScore(score);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center relative overflow-hidden font-mono-glitch">
      {/* Static Noise Overlay */}
      <div className="static-overlay" />
      
      <header className="z-10 mb-12 text-center glitch-tear">
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-7xl font-pixel tracking-tighter cyan-glow mb-4 glitch-text"
          data-text="SYSTEM_OVERRIDE"
        >
          SYSTEM_OVERRIDE
        </motion.h1>
        <p className="text-magenta text-sm uppercase tracking-[0.8em] font-bold opacity-90 glitch-text" data-text="SNAKE.EXE // AUDIO_STREAM">
          SNAKE.EXE // AUDIO_STREAM
        </p>
      </header>

      <main className="z-10 flex flex-col lg:flex-row items-center justify-center gap-12 w-full max-w-6xl px-4">
        {/* Left Side: Stats/Info */}
        <div className="hidden lg:flex flex-col gap-4 w-64">
          <div className="p-6 bg-black/60 magenta-border backdrop-blur-md">
            <h4 className="text-[12px] text-cyan/60 uppercase tracking-widest mb-2 font-pixel">MAX_SCORE</h4>
            <div className="text-4xl font-pixel text-magenta">{highScore}</div>
          </div>
          <div className="p-6 bg-black/60 cyan-border backdrop-blur-md">
            <h4 className="text-[12px] text-magenta/60 uppercase tracking-widest mb-2 font-pixel">STATUS</h4>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-cyan animate-pulse" />
              <span className="text-lg text-cyan font-pixel">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Center: Snake Game */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="relative"
        >
          <SnakeGame onScoreChange={handleScoreChange} />
        </motion.div>

        {/* Right Side: Music Player */}
        <motion.div
           initial={{ x: 20, opacity: 0 }}
           animate={{ x: 0, opacity: 1 }}
        >
          <MusicPlayer />
        </motion.div>
      </main>

      <footer className="z-10 mt-12 flex flex-col items-center gap-2">
        <div className="h-[2px] w-48 bg-magenta shadow-[0_0_10px_#ff00ff]" />
        <p className="text-[12px] text-cyan/40 uppercase tracking-widest font-pixel">ERR_CONNECTION_REFUSED // 2026</p>
      </footer>
    </div>
  );
}
