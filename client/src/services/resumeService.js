import { api } from './api.js';

export const resumeService = {
  async list(params = {}) {
    const res = await api.get('/resumes', { params });
    return res.data.data.resumes || [];
  },
  async create(payload) {
    const res = await api.post('/resumes', payload);
    return res.data.data.resume;
  },
  async update(id, payload) {
    const res = await api.patch(`/resumes/${id}`, payload);
    return res.data.data.resume;
  },
  async remove(id) {
    await api.delete(`/resumes/${id}`);
  },
  async exportPdf(id, filename = 'resume.pdf') {
    const res = await api.post(`/resumes/${id}/export`, {}, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};
