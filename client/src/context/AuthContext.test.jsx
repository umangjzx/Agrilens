import { describe, it, expect, vi, beforeEach } from 'vitest';
import { renderHook, act, waitFor } from '@testing-library/react';
import { AuthProvider, useAuth } from './AuthContext';
import * as authApi from '../api/auth';

vi.mock('../api/auth');

describe('AuthContext', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('starts logged out when there is no stored token', async () => {
    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));
    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it('logs in, stores the token/user, and updates state', async () => {
    const user = { id: '1', name: 'Test Farmer', email: 'farmer@example.com' };
    authApi.loginUser.mockResolvedValue({ token: 'abc123', user });

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));

    await act(async () => {
      await result.current.login('farmer@example.com', 'password123');
    });

    expect(result.current.isAuthenticated).toBe(true);
    expect(result.current.user).toEqual(user);
    expect(localStorage.getItem('agrilens_token')).toBe('abc123');
    expect(JSON.parse(localStorage.getItem('agrilens_user'))).toEqual(user);
  });

  it('logs out and clears storage', async () => {
    const user = { id: '1', name: 'Test Farmer', email: 'farmer@example.com' };
    authApi.loginUser.mockResolvedValue({ token: 'abc123', user });

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));
    await act(async () => {
      await result.current.login('farmer@example.com', 'password123');
    });

    act(() => result.current.logout());

    expect(result.current.isAuthenticated).toBe(false);
    expect(result.current.user).toBeNull();
    expect(localStorage.getItem('agrilens_token')).toBeNull();
  });

  it('clears a stale token if /me rejects on load', async () => {
    localStorage.setItem('agrilens_token', 'stale-token');
    localStorage.setItem('agrilens_user', JSON.stringify({ id: '1', name: 'Stale User' }));
    authApi.fetchMe.mockRejectedValue(new Error('401'));

    const { result } = renderHook(() => useAuth(), { wrapper: AuthProvider });
    await waitFor(() => expect(result.current.loading).toBe(false));

    expect(result.current.isAuthenticated).toBe(false);
    expect(localStorage.getItem('agrilens_token')).toBeNull();
  });
});
