
import React from 'react';

interface ControlsProps {
  moves: number;
  seconds: number;
  onShuffle: () => void;
  onRestart: () => void;
}

const Controls: React.FC<ControlsProps> = ({ moves, seconds, onShuffle, onRestart }) => {
  const formatTime = (totalSeconds: number) => {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Moves</p>
          <p className="text-2xl font-bold text-slate-800">{moves}</p>
        </div>
        <div className="h-10 w-px bg-slate-200"></div>
        <div className="text-center">
          <p className="text-xs uppercase tracking-wider text-slate-500 font-semibold">Time</p>
          <p className="text-2xl font-bold text-slate-800 font-mono">{formatTime(seconds)}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onShuffle}
          className="bg-indigo-600 text-white py-3 px-6 rounded-lg font-bold shadow-md hover:bg-indigo-700 transition-colors"
        >
          Shuffle & Play
        </button>
        <button
          onClick={onRestart}
          className="bg-slate-200 text-slate-700 py-3 px-6 rounded-lg font-bold hover:bg-slate-300 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  );
};

export default Controls;
