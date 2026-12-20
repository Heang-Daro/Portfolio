import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import {
  createOwnedResource,
  deleteOwnedResource,
  listOwnedResources,
  updateOwnedResource,
} from '../../utils/ownedCrudService.js';
import { Education } from './education.model.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await listOwnedResources(Education, req.user.id, req.query, { startDate: -1 });
  sendSuccess(res, { message: 'Education entries fetched', data: { education: items }, meta });
});

export const create = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.isCurrent) payload.endDate = null;
  const item = await createOwnedResource(Education, req.user.id, payload);
  sendSuccess(res, { statusCode: 201, message: 'Education entry created', data: { education: item } });
});

export const update = asyncHandler(async (req, res) => {
  const payload = { ...req.body };
  if (payload.isCurrent) payload.endDate = null;
  const item = await updateOwnedResource(Education, req.user.id, req.params.id, payload, 'Education entry');
  sendSuccess(res, { message: 'Education entry updated', data: { education: item } });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteOwnedResource(Education, req.user.id, req.params.id, 'Education entry');
  sendSuccess(res, { message: 'Education entry deleted' });
});
