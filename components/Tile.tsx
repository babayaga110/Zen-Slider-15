
import React from 'react';

interface TileProps {
  value: number;
  index: number; // Current position in the 0-15 grid
  isMovable: boolean;
  onClick: () => void;
  disabled: boolean;
}

const Tile: React.FC<TileProps> = ({ value, index, isMovable, onClick, disabled }) => {
  // Calculate position based on grid index (4x4)
  const row = Math.floor(index / 4);
  const col = index % 4;

  // We use 1-15 values. Value 0 (empty) is not rendered as a button.
  if (value === 0) return null;

  const style: React.CSSProperties = {
    position: 'absolute',
    width: 'calc(25% - 0.5rem)',
    height: 'calc(25% - 0.5rem)',
    left: `calc(${col * 25}% + 0.25rem)`,
    top: `calc(${row * 25}% + 0.25rem)`,
    // Target specific properties for smooth hardware-accelerated feel
    transition: 'left 0.3s cubic-bezier(0.25, 1, 0.5, 1), top 0.3s cubic-bezier(0.25, 1, 0.5, 1), transform 0.2s ease, background-color 0.2s ease',
    zIndex: isMovable ? 10 : 1,
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled || !isMovable}
      style={style}
      className={`
        flex items-center justify-center text-2xl font-bold rounded-xl
        select-none shadow-md border-b-4
        ${isMovable 
          ? 'bg-indigo-600 text-white border-indigo-800 cursor-pointer ring-2 ring-indigo-400 ring-offset-2 ring-offset-slate-200 animate-pulse-subtle hover:scale-[1.04] hover:brightness-110 active:scale-95 active:shadow-inner' 
          : 'bg-white text-slate-700 border-slate-200 cursor-default'
        }
        ${disabled ? 'opacity-80 pointer-events-none' : ''}
      `}
    >
      {value}
    </button>
  );
};

export default Tile;
