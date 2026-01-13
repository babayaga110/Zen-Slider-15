
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { getInitialSolvedState, shuffleTiles, isGameSolved, getMovableIndices } from './utils/puzzleLogic';
import { playSlideSound, playVictorySound, playShuffleSound } from './utils/audio';
import Tile from './components/Tile';
import Controls from './components/Controls';
import { TileValue } from './types';

const App: React.FC = () => {
  const [tiles, setTiles] = useState<TileValue[]>(getInitialSolvedState());
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [isSolved, setIsSolved] = useState(false);
  const timerRef = useRef<number | null>(null);

  // Check if solved whenever tiles change
  useEffect(() => {
    if (isActive && isGameSolved(tiles)) {
      setIsSolved(true);
      setIsActive(false);
      playVictorySound();
      if (timerRef.current) clearInterval(timerRef.current);
    }
  }, [tiles, isActive]);

  // Timer logic
  useEffect(() => {
    if (isActive && !isSolved) {
      timerRef.current = window.setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, isSolved]);

  const handleTileClick = useCallback((index: number) => {
    if (isSolved) return;

    const movable = getMovableIndices(tiles);
    if (!movable.includes(index)) return;

    // Start timer on first move
    if (!isActive) {
      setIsActive(true);
    }

    const emptyIndex = tiles.indexOf(0);
    const newTiles = [...tiles];
    [newTiles[index], newTiles[emptyIndex]] = [newTiles[emptyIndex], newTiles[index]];
    
    playSlideSound();
    setTiles(newTiles);
    setMoves(prev => prev + 1);
  }, [tiles, isSolved, isActive]);

  const handleShuffle = () => {
    playShuffleSound();
    setTiles(shuffleTiles());
    setMoves(0);
    setSeconds(0);
    setIsActive(false); // Only start timer on first move
    setIsSolved(false);
  };

  const handleRestart = () => {
    setTiles(getInitialSolvedState());
    setMoves(0);
    setSeconds(0);
    setIsActive(false);
    setIsSolved(false);
  };

  const movableIndices = getMovableIndices(tiles);

  // We want to render tiles based on their VALUE, not their INDEX in the array.
  const tileValues = Array.from({ length: 15 }, (_, i) => i + 1);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full space-y-8">
        <header className="text-center">
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Zen Slider 15</h1>
          <p className="text-slate-500 mt-2">The classic 15-puzzle with smooth motion.</p>
        </header>

        {isSolved && (
          <div className="bg-emerald-100 border border-emerald-200 text-emerald-800 p-4 rounded-xl text-center animate-bounce shadow-sm">
            <span className="text-2xl font-bold">Puzzle Solved 🎉</span>
            <p className="text-sm font-medium mt-1">Magnificent! You finished in {moves} moves.</p>
          </div>
        )}

        <div className="bg-slate-200 p-1 rounded-2xl shadow-xl border border-slate-300 relative aspect-square w-full max-w-[400px] mx-auto overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-4 grid-rows-4 p-1 gap-2">
             {Array.from({length: 16}).map((_, i) => (
               <div key={`slot-${i}`} className="bg-slate-300/50 rounded-xl"></div>
             ))}
          </div>
          
          {tileValues.map((val) => {
            const currentIdx = tiles.indexOf(val);
            return (
              <Tile
                key={`tile-${val}`}
                value={val}
                index={currentIdx}
                isMovable={movableIndices.includes(currentIdx)}
                onClick={() => handleTileClick(currentIdx)}
                disabled={isSolved}
              />
            );
          })}
        </div>

        <Controls
          moves={moves}
          seconds={seconds}
          onShuffle={handleShuffle}
          onRestart={handleRestart}
        />

        <footer className="pt-8 text-center text-slate-400 text-xs uppercase tracking-widest font-semibold flex flex-col gap-2">
          <span>Arrange 1-15 in order</span>
          <span className="normal-case opacity-60">Highlighted tiles are movable</span>
        </footer>
      </div>
    </div>
  );
};

export default App;
