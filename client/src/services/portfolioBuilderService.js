import { api } from './api.js';

function createCrudClient(basePath, itemKey, listKey) {
  return {
    async list(params = {}) {
      const res = await api.get(basePath, { params });
      return {
        items: res.data.data[listKey] || [],
        meta: res.data.meta,
      };
    },
    async create(payload) {
      const res = await api.post(basePath, payload);
      return res.data.data[itemKey];
    },
    async update(id, payload) {
      const res = await api.patch(`${basePath}/${id}`, payload);
      return res.data.data[itemKey];
    },
    async remove(id) {
      await api.delete(`${basePath}/${id}`);
    },
  };
}

export const educationService = createCrudClient('/education', 'education', 'education');
export const experienceService = createCrudClient('/experience', 'experience', 'experience');
export const skillsService = createCrudClient('/skills', 'skill', 'skills');
export const projectsService = createCrudClient('/projects', 'project', 'projects');
