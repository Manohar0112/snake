import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-black text-white">
      <div className="absolute inset-0 static-noise z-0 pointer-events-none"></div>

      <div className="w-full max-w-[1024px] h-full flex flex-col p-6 space-y-6 flex-1 z-10">
        <header className="flex justify-between items-end border-b-4 border-[#ff00ff] pb-4 w-full">
          <div>
            <h1 className="text-4xl text-[#00ffff] glitch-text pixel-font" data-text="SYNTH_SNAKE_OS">SYNTH_SNAKE_OS</h1>
            <p className="text-xl text-[#ff00ff] mt-2 animate-pulse font-['VT323']">v2.0.4 // NEURAL_AUDIO_LINK_ACTIVE</p>
          </div>
        </header>

        <main className="flex-1 w-full flex items-center justify-center relative tear-animate">
          <SnakeGame />
        </main>

        <footer className="flex justify-between items-center text-2xl text-[#00ffff] w-full mt-auto pt-4 bg-black border-t-4 border-[#00ffff]">
          <div>SYS_STATUS: NOMINAL</div>
          <div className="text-[#ff00ff] flex items-center gap-2">VISUALIZER:<span className="animate-bounce inline-block">CRITICAL</span></div>
          <div className="pixel-font text-[10px] bg-[#ff00ff] text-black px-2 py-1">[SPACE] = HALT_EXECUTION</div>
        </footer>
      </div>

      <MusicPlayer />
    </div>
  );
}
