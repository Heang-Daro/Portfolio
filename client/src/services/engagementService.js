import { api } from './api.js';

export const engagementService = {
  async getQrData() {
    const res = await api.get('/portfolio/qr');
    return res.data.data;
  },
  async downloadQr(format = 'png') {
    const res = await api.get(`/portfolio/qr?format=${format}&download=true`, { responseType: 'blob' });
    const mime = format === 'svg' ? 'image/svg+xml' : 'image/png';
    const url = window.URL.createObjectURL(new Blob([res.data], { type: mime }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `portfolio-qr.${format}`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
  async getAnalyticsOverview() {
    const res = await api.get('/analytics/overview');
    return res.data.data;
  },
  async getVisitorBreakdown() {
    const res = await api.get('/analytics/visitors');
    return res.data.data;
  },
  async getProjectAnalytics() {
    const res = await api.get('/analytics/projects');
    return res.data.data.projects || [];
  },
  async listMessages(params = {}) {
    const res = await api.get('/contact/messages', { params });
    return {
      messages: res.data.data.messages || [],
      meta: res.data.meta,
    };
  },
  async updateMessageStatus(id, status) {
    const res = await api.patch(`/contact/messages/${id}/read`, { status });
    return res.data.data.message;
  },
  async deleteMessage(id) {
    await api.delete(`/contact/messages/${id}`);
  },
  async getPublicPortfolio(username) {
    const res = await api.get(`/public/portfolio/${encodeURIComponent(username)}`);
    return res.data.data;
  },
  async trackProjectView(username, projectId) {
    await api.post(`/public/analytics/project/${encodeURIComponent(username)}/${projectId}`);
  },
  async sendPublicContact(username, payload) {
    const res = await api.post(`/public/contact/${encodeURIComponent(username)}`, payload);
    return res.data;
  },
};
