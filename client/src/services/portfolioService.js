import { api } from './api.js';

export const portfolioService = {
  async getMe() {
    const res = await api.get('/portfolio/me');
    return res.data.data.portfolio;
  },
  async updateMe(payload) {
    const res = await api.patch('/portfolio/me', payload);
    return res.data.data.portfolio;
  },
  async listThemes() {
    const res = await api.get('/themes');
    return res.data.data.themes;
  },
  async updateTheme(payload) {
    const res = await api.patch('/portfolio/theme', payload);
    return res.data.data.portfolio;
  },
  async publish(status = 'published') {
    const res = await api.post('/portfolio/publish', { status });
    return res.data.data.portfolio;
  },
  async unpublish() {
    const res = await api.post('/portfolio/unpublish');
    return res.data.data.portfolio;
  },
};
