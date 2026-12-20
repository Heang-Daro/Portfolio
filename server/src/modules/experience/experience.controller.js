import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import {
  createOwnedResource,
  deleteOwnedResource,
  listOwnedResources,
  updateOwnedResource,
} from '../../utils/ownedCrudService.js';
import { Experience } from './experience.model.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await listOwnedResources(Experience, req.user.id, req.query, { startDate: -1 });
  sendSuccess(res, { message: 'Experience entries fetched', data: { experience: items }, meta });
});

export const create = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.isCurrent) payload.endDate = null;
  const item = await createOwnedResource(Experience, req.user.id, payload);
  sendSuccess(res, { statusCode: 201, message: 'Experience entry created', data: { experience: item } });
});

export const update = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.isCurrent) payload.endDate = null;
  const item = await updateOwnedResource(Experience, req.user.id, req.params.id, payload, 'Experience entry');
  sendSuccess(res, { message: 'Experience entry updated', data: { experience: item } });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteOwnedResource(Experience, req.user.id, req.params.id, 'Experience entry');
  sendSuccess(res, { message: 'Experience entry deleted' });
});
