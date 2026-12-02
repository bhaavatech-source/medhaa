import { fireEvent, render, screen } from '@testing-library/react';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { GameCard } from './GameCard';

vi.mock('./UpgradeModal', () => ({
  UpgradeModal: ({ gameTitle }: { gameTitle: string }) => <div role="dialog">{gameTitle}</div>,
}));

beforeAll(() => {
  vi.stubGlobal('matchMedia', () => ({
    matches: false, addEventListener: vi.fn(), removeEventListener: vi.fn(),
  }));
});

const game = {
  slug: 'ready-for-the-world', title: 'Ready for the World', domain: 'life-skills',
  ageLabel: '11-17', skills: ['Self-Discipline'], tier: 'premium-only' as const,
  onPlay: vi.fn(), apiUrl: '/api',
};

describe('GameCard access labels', () => {
  it('shows the IAST game name even when the API still sends its legacy title', () => {
    render(<GameCard {...game} slug="devanagari-game" title="Devanagari Game"
      access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 20 }} />);
    expect(screen.getByRole('heading', { name: 'Akṣarābhyāsaḥ' })).toBeInTheDocument();
    expect(screen.queryByText('Devanagari Game')).not.toBeInTheDocument();
  });

  it('shows the actual remaining subscription trial even after the tenth account day', () => {
    const trialEndsAt = new Date(Date.now() + 3 * 86400000).toISOString();
    render(<GameCard {...game} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 12, trialEndsAt }} />);
    expect(screen.getByText('Trial · 3d')).toBeInTheDocument();
  });

  it('does not label a paid subscriber as a trial', () => {
    render(<GameCard {...game} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 2, trialEndsAt: null }} />);
    expect(screen.getByText('Premium')).toBeInTheDocument();
    expect(screen.queryByText(/Trial/)).not.toBeInTheDocument();
  });

  it('lets an entitled premium subscriber play without an upgrade prompt', () => {
    const onPlay = vi.fn();
    render(<GameCard {...game} onPlay={onPlay} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 20 }} />);

    fireEvent.click(screen.getByRole('button', { name: /Play Now/ }));

    expect(onPlay).toHaveBeenCalledWith(game.slug);
    expect(screen.queryByRole('button', { name: /Upgrade to play/ })).not.toBeInTheDocument();
  });

  it('keeps the access badge below the preview image', () => {
    const { container } = render(<GameCard {...game} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 20 }} />);
    const badge = screen.getByText('Premium');
    expect(container.querySelector('.game-card-banner')).not.toContainElement(badge);
    expect(container.querySelector('.game-card-body')).toContainElement(badge);
  });

  it('loads a desktop preview video only while the card is hovered', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true, addEventListener: vi.fn(), removeEventListener: vi.fn(),
    }));
    const { container } = render(<GameCard {...game} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 20 }} />);
    const preview = container.querySelector('.game-card-banner')!;
    expect(preview.querySelector('img')).toBeInTheDocument();
    expect(preview.querySelector('video')).not.toBeInTheDocument();
    fireEvent.mouseEnter(preview);
    expect(preview.querySelector('video')).toHaveAttribute('preload', 'none');
    fireEvent.mouseLeave(preview);
    expect(preview.querySelector('video')).not.toBeInTheDocument();
  });

  it('shows Play Now while access is being checked and explains the pending check after a click', () => {
    render(<GameCard {...game} access={{ allowed: false, reason: 'Premium game', daysSinceSignup: 20 }} accessPending />);
    fireEvent.click(screen.getByRole('button', { name: 'Play Now' }));
    expect(screen.getByRole('status')).toHaveTextContent('Checking access…');
    expect(screen.getByRole('button', { name: 'Checking access…' })).toBeDisabled();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('starts the game after a requested access check succeeds', () => {
    const onPlay = vi.fn();
    const props = { ...game, onPlay };
    const { rerender } = render(<GameCard {...props} access={{ allowed: false, reason: 'Premium game', daysSinceSignup: 20 }} accessPending />);

    fireEvent.click(screen.getByRole('button', { name: 'Play Now' }));
    rerender(<GameCard {...props} access={{ allowed: true, reason: 'premium subscriber', daysSinceSignup: 20 }} />);

    expect(onPlay).toHaveBeenCalledWith(game.slug);
  });

  it('shows Play Now and retries access after a failed lookup', () => {
    const onRetryAccess = vi.fn();
    const props = { ...game, access: { allowed: false, reason: 'Premium game', daysSinceSignup: 20 } };
    const { rerender } = render(<GameCard {...props} accessUnavailable onRetryAccess={onRetryAccess} />);
    onRetryAccess.mockImplementation(() => {
      rerender(<GameCard {...props} accessPending onRetryAccess={onRetryAccess} />);
    });

    fireEvent.click(screen.getByRole('button', { name: 'Play Now' }));

    expect(onRetryAccess).toHaveBeenCalledOnce();
    expect(screen.getByRole('status')).toHaveTextContent('Checking access…');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('shows Play Now for a locked premium game but keeps access gated until clicked', () => {
    const onPlay = vi.fn();
    render(<GameCard {...game} onPlay={onPlay} access={{ allowed: false, reason: 'Premium game', daysSinceSignup: 20 }} />);

    fireEvent.click(screen.getByRole('button', { name: 'Play Now' }));

    expect(screen.getByRole('dialog')).toHaveTextContent(game.title);
    expect(onPlay).not.toHaveBeenCalled();
  });

  it('explains when a rotating game is not yet unlocked', () => {
    render(<GameCard {...game} tier="rotating-free" access={{ allowed: false, reason: 'unlocks on day 31', daysSinceSignup: 20 }} />);

    fireEvent.click(screen.getByRole('button', { name: 'Play Now' }));

    expect(screen.getByRole('status')).toHaveTextContent('unlocks on day 31');
  });
});