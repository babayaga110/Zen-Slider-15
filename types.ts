
export type TileValue = number; // 0 represents empty space, 1-15 are tiles

export interface GameState {
  tiles: TileValue[];
  moves: number;
  seconds: number;
  isStarted: boolean;
  isSolved: boolean;
}
