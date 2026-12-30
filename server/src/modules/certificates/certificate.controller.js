import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import {
  createOwnedResource,
  deleteOwnedResource,
  listOwnedResources,
  updateOwnedResource,
} from '../../utils/ownedCrudService.js';
import { Certificate } from './certificate.model.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await listOwnedResources(Certificate, req.user.id, req.query, { issueDate: -1 });
  sendSuccess(res, { message: 'Certificates fetched', data: { certificates: items }, meta });
});

export const create = asyncHandler(async (req, res) => {
  const item = await createOwnedResource(Certificate, req.user.id, req.body);
  sendSuccess(res, { statusCode: 201, message: 'Certificate created', data: { certificate: item } });
});

export const update = asyncHandler(async (req, res) => {
  const item = await updateOwnedResource(Certificate, req.user.id, req.params.id, req.body, 'Certificate');
  sendSuccess(res, { message: 'Certificate updated', data: { certificate: item } });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteOwnedResource(Certificate, req.user.id, req.params.id, 'Certificate');
  sendSuccess(res, { message: 'Certificate deleted' });
});
