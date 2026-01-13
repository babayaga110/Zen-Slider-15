
import { TileValue } from '../types';

/**
 * Checks if a given configuration of tiles is solvable.
 * For a 4x4 puzzle:
 * - If the grid width is even, the puzzle is solvable if:
 *   (number of inversions + row of the empty square from bottom) is odd.
 *   Row from bottom is 1-indexed (1 is bottom, 4 is top).
 */
export const isSolvable = (tiles: TileValue[]): boolean => {
  let inversions = 0;
  for (let i = 0; i < tiles.length; i++) {
    for (let j = i + 1; j < tiles.length; j++) {
      if (tiles[i] > 0 && tiles[j] > 0 && tiles[i] > tiles[j]) {
        inversions++;
      }
    }
  }

  const emptyIndex = tiles.indexOf(0);
  const emptyRowFromBottom = 4 - Math.floor(emptyIndex / 4);

  // Solvable if (inversions + row_from_bottom) is odd
  return (inversions + emptyRowFromBottom) % 2 !== 0;
};

export const getInitialSolvedState = (): TileValue[] => {
  const tiles = Array.from({ length: 15 }, (_, i) => i + 1);
  tiles.push(0); // Empty at the end
  return tiles;
};

export const isGameSolved = (tiles: TileValue[]): boolean => {
  for (let i = 0; i < 15; i++) {
    if (tiles[i] !== i + 1) return false;
  }
  return tiles[15] === 0;
};

export const getMovableIndices = (tiles: TileValue[]): number[] => {
  const emptyIndex = tiles.indexOf(0);
  const row = Math.floor(emptyIndex / 4);
  const col = emptyIndex % 4;
  const movable: number[] = [];

  const neighbors = [
    { r: row - 1, c: col }, // Up
    { r: row + 1, c: col }, // Down
    { r: row, c: col - 1 }, // Left
    { r: row, c: col + 1 }, // Right
  ];

  neighbors.forEach(({ r, c }) => {
    if (r >= 0 && r < 4 && c >= 0 && c < 4) {
      movable.push(r * 4 + c);
    }
  });

  return movable;
};

export const shuffleTiles = (): TileValue[] => {
  let tiles: TileValue[];
  do {
    tiles = [...getInitialSolvedState()];
    // Fisher-Yates shuffle
    for (let i = tiles.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [tiles[i], tiles[j]] = [tiles[j], tiles[i]];
    }
  } while (!isSolvable(tiles) || isGameSolved(tiles));

  return tiles;
};
