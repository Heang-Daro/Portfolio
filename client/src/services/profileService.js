import { api } from './api.js';

export const profileService = {
  async getMe() {
    const res = await api.get('/profile/me');
    return res.data.data.profile;
  },
  async updateMe(payload) {
    const res = await api.patch('/profile/me', payload);
    return res.data.data.profile;
  },
  async uploadPhoto(file) {
    const formData = new FormData();
    formData.append('photo', file);
    const res = await api.post('/profile/me/photo', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return res.data.data.profile;
  },
};
