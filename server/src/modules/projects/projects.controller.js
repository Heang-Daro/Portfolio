import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as projectsService from './projects.service.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await projectsService.listProjects(req.user.id, req.query);
  sendSuccess(res, { message: 'Projects fetched', data: { projects: items }, meta });
});

export const getOne = asyncHandler(async (req, res) => {
  const project = await projectsService.getProjectById(req.user.id, req.params.id);
  sendSuccess(res, { message: 'Project fetched', data: { project } });
});

export const create = asyncHandler(async (req, res) => {
  const project = await projectsService.createProject(req.user.id, req.body);
  sendSuccess(res, { statusCode: 201, message: 'Project created', data: { project } });
});

export const update = asyncHandler(async (req, res) => {
  const project = await projectsService.updateProject(req.user.id, req.params.id, req.body);
  sendSuccess(res, { message: 'Project updated', data: { project } });
});

export const remove = asyncHandler(async (req, res) => {
  await projectsService.deleteProject(req.user.id, req.params.id);
  sendSuccess(res, { message: 'Project deleted' });
});

export const previewLink = asyncHandler(async (req, res) => {
  const preview = await projectsService.previewProjectLink(req.body.url);
  sendSuccess(res, { message: 'Link preview fetched', data: { preview } });
});
