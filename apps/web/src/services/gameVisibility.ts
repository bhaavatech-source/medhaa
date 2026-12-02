export interface GameVisibilityState {
  tier: string;
  access: { allowed: boolean };
}

export function isGameVisible(_game: GameVisibilityState): boolean {
  return true;
}