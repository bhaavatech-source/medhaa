import { describe, expect, it } from 'vitest';
import { isGameVisible } from './gameVisibility';

describe('isGameVisible', () => {
  it('shows rotating-free games even before access is allowed', () => {
    expect(isGameVisible({ tier: 'rotating-free', access: { allowed: false } })).toBe(true);
    expect(isGameVisible({ tier: 'rotating-free', access: { allowed: true } })).toBe(true);
  });

  it('shows other games regardless of their access state', () => {
    expect(isGameVisible({ tier: 'permanent-free', access: { allowed: false } })).toBe(true);
    expect(isGameVisible({ tier: 'premium-only', access: { allowed: false } })).toBe(true);
  });
});