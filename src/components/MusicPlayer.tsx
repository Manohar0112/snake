import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, Music } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'AI Synthwave Alpha', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cyberpunk Beta (Gen)', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Neon Grid Gamma', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' }
];

export function MusicPlayer() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const currentTrack = TRACKS[currentIdx];

  const handlePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().catch(e => console.error("Playback blocked:", e));
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      if (isPlaying) {
        audioRef.current.play().catch(e => {
          console.error("Autoplay on skip blocked:", e);
          setIsPlaying(false);
        });
      }
    }
  }, [currentIdx]);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
      <div className="bg-black glitch-border p-4 flex items-center gap-6 min-w-[400px] relative overflow-hidden">
        {/* Cover Art / Icon */}
        <div className="w-16 h-16 border-4 border-[#ff00ff] flex items-center justify-center relative bg-black">
          {isPlaying && (
            <div className="absolute inset-0 static-noise opacity-50"></div>
          )}
          <Music className={`w-8 h-8 ${isPlaying ? 'text-[#00ffff]' : 'text-[#ff00ff]'}`} />
        </div>

        {/* Track Info */}
        <div className="flex-1 w-40">
          <div className="text-2xl text-[#00ffff] mb-1 truncate uppercase">
            {currentTrack.title.replace(/ /g, '_')}
          </div>
          <div className="text-sm text-[#ff00ff] bg-black px-1 inline-block border-l-4 border-[#00ffff]">
            {isPlaying ? 'AUDIO_STREAM: ACTIVE' : 'AUDIO_STREAM: HALTED'}
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 border-4 border-[#00ffff] bg-black p-2">
          <button 
            onClick={handlePrev}
            className="text-[#ff00ff] hover:text-[#00ffff] hover:bg-[#ff00ff] border-2 border-transparent hover:border-[#00ffff] transition-none p-1"
          >
            <SkipBack className="w-6 h-6" />
          </button>
          
          <button 
            onClick={handlePlayPause}
            className="w-12 h-12 flex items-center justify-center bg-[#00ffff] text-black border-4 border-[#ff00ff] hover:bg-[#ff00ff] hover:border-[#00ffff] transition-none"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" />
            ) : (
              <Play className="w-6 h-6 ml-1" />
            )}
          </button>

          <button 
            onClick={handleNext}
            className="text-[#ff00ff] hover:text-[#00ffff] hover:bg-[#ff00ff] border-2 border-transparent hover:border-[#00ffff] transition-none p-1"
          >
            <SkipForward className="w-6 h-6" />
          </button>
        </div>
      </div>
      
      {/* Hidden Audio Element */}
      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleNext}
        preload="auto"
        volume={0.4}
      />
    </div>
  );
}
