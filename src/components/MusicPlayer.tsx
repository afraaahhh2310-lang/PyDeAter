import { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music } from 'lucide-react';

export const TRACKS = [
  { id: 1, title: 'AI Neon Dreams', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Echoes', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Virtual Horizon', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const track = TRACKS[currentTrackIdx];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Playback prevented:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIdx]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-4 sm:gap-6 bg-slate-900/80 backdrop-blur-md px-6 sm:px-8 py-4 rounded-full border border-cyan-500/50 shadow-[0_0_20px_rgba(6,182,212,0.3)] z-50">
      <audio
        ref={audioRef}
        src={track.url}
        onEnded={nextTrack}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        autoPlay={isPlaying}
      />

      <div className="flex flex-col min-w-[120px] sm:min-w-[150px]">
        <span className="text-xs text-cyan-400 font-mono uppercase tracking-widest flex items-center gap-2">
            <Music size={12} className={isPlaying ? "animate-pulse" : ""} />
            Now Playing
        </span>
        <span className="text-white font-medium whitespace-nowrap text-sm truncate max-w-[120px] sm:max-w-[160px]">
          {track.title}
        </span>
      </div>

      <div className="flex items-center gap-2 sm:gap-4 ml-4">
        <button
          onClick={prevTrack}
          className="text-slate-400 hover:text-white hover:text-cyan-400 transition-colors p-2 hover:bg-slate-800 rounded-full"
        >
          <SkipBack fill="currentColor" size={20} />
        </button>
        <button
          onClick={togglePlay}
          className="w-12 h-12 flex items-center justify-center bg-cyan-500 text-slate-950 rounded-full hover:bg-cyan-400 transition-all hover:scale-105 shadow-[0_0_15px_rgba(6,182,212,0.6)]"
        >
          {isPlaying ? <Pause fill="currentColor" size={24} /> : <Play fill="currentColor" size={24} className="ml-1" />}
        </button>
        <button
          onClick={nextTrack}
          className="text-slate-400 hover:text-white hover:text-cyan-400 transition-colors p-2 hover:bg-slate-800 rounded-full"
        >
          <SkipForward fill="currentColor" size={20} />
        </button>
      </div>
    </div>
  );
}
