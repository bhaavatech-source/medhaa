import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import LoginPage from './LoginPage';

const mocks = vi.hoisted(() => ({
  login: vi.fn(),
  navigate: vi.fn(),
}));

vi.mock('../contexts/AuthContext', () => ({
  useAuth: () => ({ login: mocks.login }),
}));

vi.mock('react-router-dom', () => ({
  useNavigate: () => mocks.navigate,
  useParams: () => ({}),
}));

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stores the refresh token returned by email/password login', async () => {
    const payload = btoa(JSON.stringify({ id: 'user-id', role: 'admin' }));
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        accessToken: `header.${payload}.signature`,
        refreshToken: 'refresh-token',
      }),
    }));

    render(<LoginPage />);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'admin@example.com' } });
    fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password' } });
    fireEvent.click(screen.getByRole('button', { name: 'Log In' }));

    await waitFor(() => {
      expect(localStorage.getItem('refreshToken')).toBe('refresh-token');
    });
    expect(mocks.login).toHaveBeenCalledWith(
      { id: 'user-id', email: 'admin@example.com', role: 'admin' },
      `header.${payload}.signature`,
    );
    expect(mocks.navigate).toHaveBeenCalledWith('/admin');
  });
});
