import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as resumesService from './resumes.service.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await resumesService.listResumes(req.user.id, req.query);
  sendSuccess(res, { message: 'Resumes fetched', data: { resumes: items }, meta });
});

export const create = asyncHandler(async (req, res) => {
  const resume = await resumesService.createResume(req.user.id, req.body);
  sendSuccess(res, { statusCode: 201, message: 'Resume created', data: { resume } });
});

export const update = asyncHandler(async (req, res) => {
  const resume = await resumesService.updateResume(req.user.id, req.params.id, req.body);
  sendSuccess(res, { message: 'Resume updated', data: { resume } });
});

export const remove = asyncHandler(async (req, res) => {
  await resumesService.deleteResume(req.user.id, req.params.id);
  sendSuccess(res, { message: 'Resume deleted' });
});

export const exportPdf = asyncHandler(async (req, res) => {
  const { buffer, title } = await resumesService.generateResumePdfBuffer(req.user.id, req.params.id);
  const safeName = String(title || 'resume')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');

  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="${safeName || 'resume'}.pdf"`);
  res.setHeader('Content-Length', buffer.length);
  res.send(buffer);
});
