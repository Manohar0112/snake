import React, { useEffect, useRef, useState } from 'react';
import { Trophy } from 'lucide-react';

const GAME_SPEED = 120;
const BOARD_SIZE = 20;

function getRandomFoodPosition(snake: {x: number, y: number}[]) {
  let newFood;
  while (true) {
    newFood = {
      x: Math.floor(Math.random() * BOARD_SIZE),
      y: Math.floor(Math.random() * BOARD_SIZE)
    };
    if (!snake.some(s => s.x === newFood.x && s.y === newFood.y)) break;
  }
  return newFood;
}

export function SnakeGame() {
  const [renderTick, setRenderTick] = useState(0);

  const stateRef = useRef({
    snake: [{ x: 10, y: 10 }],
    dir: { x: 0, y: -1 },
    food: { x: 10, y: 5 },
    gameOver: false,
    score: 0,
    isPaused: true,
    hasStarted: false
  });

  const hasTurned = useRef(false);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const state = stateRef.current;
      
      // Pause/Play/Start game toggle with Space
      if (e.code === 'Space') {
        if (state.gameOver) {
          restartGame();
        } else {
          state.isPaused = !state.isPaused;
          state.hasStarted = true;
          setRenderTick(t => t + 1);
        }
        e.preventDefault();
        return;
      }

      if (state.isPaused || state.gameOver) return;
      if (hasTurned.current) return;

      const { dir } = state;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (dir.y !== 1) { state.dir = { x: 0, y: -1 }; hasTurned.current = true; e.preventDefault(); }
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (dir.y !== -1) { state.dir = { x: 0, y: 1 }; hasTurned.current = true; e.preventDefault(); }
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (dir.x !== 1) { state.dir = { x: -1, y: 0 }; hasTurned.current = true; e.preventDefault(); }
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (dir.x !== -1) { state.dir = { x: 1, y: 0 }; hasTurned.current = true; e.preventDefault(); }
          break;
      }

      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKey, { passive: false });
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    const loop = () => {
      const state = stateRef.current;
      if (state.gameOver || state.isPaused || !state.hasStarted) return;

      hasTurned.current = false;
      const head = state.snake[0];
      const newHead = { x: head.x + state.dir.x, y: head.y + state.dir.y };

      // Wall collision
      if (newHead.x < 0 || newHead.x >= BOARD_SIZE || newHead.y < 0 || newHead.y >= BOARD_SIZE) {
        state.gameOver = true;
        setRenderTick(t => t + 1);
        return;
      }

      // Self collision
      if (state.snake.some(s => s.x === newHead.x && s.y === newHead.y)) {
        state.gameOver = true;
        setRenderTick(t => t + 1);
        return;
      }

      const newSnake = [newHead, ...state.snake];

      // Food collision
      if (newHead.x === state.food.x && newHead.y === state.food.y) {
        state.score += 10;
        state.food = getRandomFoodPosition(newSnake);
      } else {
        newSnake.pop();
      }

      state.snake = newSnake;
      setRenderTick(t => t + 1);
    };

    interval = setInterval(loop, GAME_SPEED);
    return () => clearInterval(interval);
  }, []);

  const restartGame = () => {
    stateRef.current = {
      snake: [{ x: 10, y: 10 }],
      dir: { x: 0, y: -1 },
      food: getRandomFoodPosition([{ x: 10, y: 10 }]),
      gameOver: false,
      score: 0,
      isPaused: false,
      hasStarted: true
    };
    hasTurned.current = false;
    setRenderTick(t => t + 1);
  };

  const { snake, food, gameOver, score, isPaused, hasStarted } = stateRef.current;

  return (
    <div className="flex flex-col items-center select-none z-10 w-full h-full justify-center relative">
      <div className="absolute top-[-40px] right-[50px] flex space-x-12 z-20">
        <div className="text-right">
          <p className="text-2xl text-[#ff00ff]">CYCLES</p>
          <p className="text-4xl text-[#00ffff] pixel-font">{String(score).padStart(6, '0')}</p>
        </div>
        <div className="text-right">
          <p className="text-2xl text-[#ff00ff]">PEAK_CYCLES</p>
          <p className="text-4xl text-[#00ffff] pixel-font opacity-70">012450</p>
        </div>
      </div>

      <div className="w-[500px] h-[500px] glitch-border relative overflow-hidden bg-black game-grid flex items-center justify-center">
        {/* Game Render Grid */}
        <div 
          className="absolute inset-0 grid"
          style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)` }}
        >
          {Array.from({ length: BOARD_SIZE * BOARD_SIZE }).map((_, i) => {
            const x = i % BOARD_SIZE;
            const y = Math.floor(i / BOARD_SIZE);
            
            const isHead = snake[0].x === x && snake[0].y === y;
            const isBody = snake.some((s, idx) => idx !== 0 && s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div key={i} className="flex items-center justify-center relative">
                {isHead && (
                  <div className="w-[100%] h-[100%] snake-segment z-20"></div>
                )}
                {isBody && (
                  <div className="w-[100%] h-[100%] snake-segment z-10"></div>
                )}
                {isFood && (
                  <div className="w-[100%] h-[100%] food z-10 animate-ping"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Overlays */}
        {(!hasStarted || isPaused || gameOver) && (
          <div className="absolute inset-0 bg-black/90 z-30 flex flex-col items-center justify-center text-center p-6">
            {gameOver ? (
              <>
                <h2 className="text-3xl pixel-font text-[#ff00ff] mb-4 glitch-text" data-text="SECTOR_CORRUPT // FATAL">SECTOR_CORRUPT // FATAL</h2>
                <p className="text-[#00ffff] mb-8 text-3xl">FINAL_CYCLES: {score}</p>
                <div className="text-sm pixel-font text-black bg-[#ff00ff] border-4 border-[#00ffff] px-6 py-3 cursor-pointer hover:bg-[#00ffff] hover:text-black hover:border-[#ff00ff] transition-none" onClick={restartGame}>
                  [ INITIATE_REBOOT ]
                </div>
              </>
            ) : !hasStarted ? (
              <>
                <h2 className="text-3xl pixel-font text-[#00ffff] mb-8 glitch-text" data-text="AWAITING_INPUT">AWAITING_INPUT</h2>
                <div className="text-sm pixel-font text-black bg-[#00ffff] border-4 border-[#ff00ff] px-6 py-3 cursor-pointer hover:bg-[#ff00ff] hover:text-black hover:border-[#00ffff] transition-none" onClick={() => { stateRef.current.hasStarted = true; stateRef.current.isPaused = false; setRenderTick(t => t + 1); }}>
                  [ TRANSMIT_READY_SIGNAL ]
                </div>
              </>
            ) : (
              <div className="text-3xl text-[#ff00ff] pixel-font glitch-text" data-text="EXECUTION_HALTED">
                EXECUTION_HALTED
              </div>
            )}
          </div>
        )}

        <div className="absolute bottom-2 left-0 w-full flex justify-center z-10 pointer-events-none">
          <p className="text-xl text-[#00ffff] bg-black px-2">MEM_ALLOC: 400x400 // NO_SAFE_ZONE</p>
        </div>
      </div>
      
      <div className="mt-8 text-[#ff00ff] text-2xl pixel-font opacity-80 bg-black px-4 py-2 border-2 border-[#ff00ff] border-dashed">
        INPUT: [W,A,S,D] // HALT: [SPACE]
      </div>
    </div>
  );
}
