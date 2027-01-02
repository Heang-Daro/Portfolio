import { api } from './api.js';

export const authService = {
  async register(payload) {
    const res = await api.post('/auth/register', payload);
    return res.data.data;
  },
  async login(payload) {
    const res = await api.post('/auth/login', payload);
    return res.data.data;
  },
  async googleLogin(idToken) {
    const res = await api.post('/auth/google', { idToken });
    return res.data.data;
  },
  async logout() {
    await api.post('/auth/logout');
  },
  async logoutAll() {
    await api.post('/auth/logout-all');
  },
  async forgotPassword(email) {
    const res = await api.post('/auth/forgot-password', { email });
    return res.data;
  },
  async resetPassword(payload) {
    const res = await api.post('/auth/reset-password', payload);
    return res.data;
  },
  async verifyEmail(token) {
    const res = await api.post('/auth/verify-email', { token });
    return res.data.data;
  },
  async resendVerification() {
    const res = await api.post('/auth/resend-verification');
    return res.data;
  },
  async me() {
    const res = await api.get('/auth/me');
    return res.data.data;
  },
};
