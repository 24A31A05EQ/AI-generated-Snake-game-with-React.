import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music as MusicIcon } from 'lucide-react';
import { motion } from 'motion/react';

const TRACKS = [
  {
    id: 1,
    title: "SYNTH_VOID_01",
    artist: "NEURAL_LINK",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/synth1/300/300"
  },
  {
    id: 2,
    title: "CYBER_PULSE_02",
    artist: "DATA_GHOST",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/synth2/300/300"
  },
  {
    id: 3,
    title: "GLITCH_CORE_03",
    artist: "VOID_RUNNER",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/synth3/300/300"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback failed", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setProgress(0);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    skipForward();
  };

  return (
    <div className="w-full max-w-md bg-black/80 border-2 border-cyan p-6 relative overflow-hidden magenta-border">
      {/* Background static effect for player */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://media.giphy.com/media/oEI9uWUqnW9Fe/giphy.gif')] bg-cover" />
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />

      <div className="relative z-10">
        <div className="flex items-center gap-6 mb-8">
          <div className="relative group">
            <div className="absolute -inset-1 bg-magenta opacity-30 blur group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
            <motion.div 
              key={currentTrack.cover}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative w-24 h-24 border-2 border-cyan overflow-hidden z-10"
            >
              <img 
                src={currentTrack.cover} 
                alt="Cover" 
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-0 left-0 w-full h-full border border-magenta/50 pointer-events-none z-20 translate-x-1 translate-y-1" />
            </motion.div>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-pixel text-cyan truncate glitch-text drop-shadow-[0_0_8px_#00ffff]" data-text={currentTrack.title}>
              {currentTrack.title}
            </h3>
            <p className="text-[10px] font-pixel text-magenta uppercase tracking-[0.2em] opacity-80 mt-1">
              {currentTrack.artist}
            </p>
          </div>
        </div>

        <div className="mt-8 space-y-6">
          {/* Progress Bar */}
          <div className="relative h-1 bg-cyan/20 border border-cyan/30 overflow-hidden">
            <motion.div 
              className="absolute top-0 left-0 h-full bg-magenta shadow-[0_0_10px_#ff00ff]"
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.3 }}
            >
              <div className="absolute right-0 top-0 h-full w-1 bg-white shadow-[0_0_15px_#fff]" />
            </motion.div>
          </div>

          {/* Controls Box */}
          <div className="border-2 border-cyan/40 p-4 bg-black/40 relative">
            <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-magenta" />
            <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-magenta" />
            
            <div className="flex items-center justify-between">
              <button onClick={skipBackward} className="p-2 text-cyan hover:text-magenta transition-colors hover:bg-cyan/10">
                <SkipBack size={24} />
              </button>
              
              <button 
                onClick={togglePlay}
                className="w-14 h-14 flex items-center justify-center bg-cyan text-black hover:bg-magenta transition-all active:scale-95 shadow-[0_0_15px_#00ffff] hover:shadow-[0_0_20px_#ff00ff]"
              >
                {isPlaying ? <Pause size={28} fill="currentColor" /> : <Play size={28} fill="currentColor" className="ml-1" />}
              </button>

              <button onClick={skipForward} className="p-2 text-cyan hover:text-magenta transition-colors hover:bg-cyan/10">
                <SkipForward size={24} />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-[8px] font-pixel text-cyan/40 uppercase tracking-tighter">
            <div className="flex items-center gap-2">
              <Volume2 size={12} className="text-cyan" />
              <span>VOL_75%</span>
            </div>
            <div className="flex items-center gap-2">
              <MusicIcon size={12} className="text-cyan animate-pulse" />
              <span>STREAM_ACTIVE // {currentTrackIndex + 1}/3</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
