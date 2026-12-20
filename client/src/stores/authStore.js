import { create } from 'zustand';
import { api } from '../services/api.js';

export const useAuthStore = create((set, get) => ({
  user: null,
  profile: null,
  accessToken: null,
  isAuthenticated: false,
  isInitializing: true,

  setSession({ user, profile, accessToken }) {
    set({
      user: user ?? get().user,
      profile: profile !== undefined ? profile : get().profile,
      accessToken: accessToken ?? get().accessToken,
      isAuthenticated: true,
      isInitializing: false,
    });
  },

  setProfile(profile) {
    set({ profile });
  },

  clearSession() {
    set({
      user: null,
      profile: null,
      accessToken: null,
      isAuthenticated: false,
      isInitializing: false,
    });
  },

  async initializeAuth() {
    try {
      const refreshRes = await api.post('/auth/refresh');
      const accessToken = refreshRes.data?.data?.accessToken;
      if (!accessToken) {
        get().clearSession();
        return;
      }
      set({ accessToken });
      const meRes = await api.get('/auth/me');
      set({
        user: meRes.data?.data?.user || null,
        profile: meRes.data?.data?.profile || null,
        isAuthenticated: true,
        isInitializing: false,
      });
    } catch {
      get().clearSession();
    }
  },
}));
