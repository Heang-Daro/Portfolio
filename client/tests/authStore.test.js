import { describe, expect, it } from 'vitest';
import { useAuthStore } from '../src/stores/authStore.js';

describe('authStore', () => {
  it('sets and clears session state cleanly', () => {
    useAuthStore.getState().setSession({
      user: { email: 'test@example.com' },
      profile: { username: 'tester', fullName: 'Test User' },
      accessToken: 'jwt-token',
    });

    expect(useAuthStore.getState().isAuthenticated).toBe(true);
    expect(useAuthStore.getState().profile.username).toBe('tester');

    useAuthStore.getState().clearSession();
    expect(useAuthStore.getState().isAuthenticated).toBe(false);
    expect(useAuthStore.getState().accessToken).toBeNull();
  });
});
