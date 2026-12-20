import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import {
  createOwnedResource,
  deleteOwnedResource,
  listOwnedResources,
  updateOwnedResource,
} from '../../utils/ownedCrudService.js';
import { Skill } from './skill.model.js';

export const list = asyncHandler(async (req, res) => {
  const { items, meta } = await listOwnedResources(Skill, req.user.id, req.query, {
    displayOrder: 1,
    createdAt: 1,
  });
  sendSuccess(res, { message: 'Skills fetched', data: { skills: items }, meta });
});

export const create = asyncHandler(async (req, res) => {
  const item = await createOwnedResource(Skill, req.user.id, req.body);
  sendSuccess(res, { statusCode: 201, message: 'Skill created', data: { skill: item } });
});

export const update = asyncHandler(async (req, res) => {
  const item = await updateOwnedResource(Skill, req.user.id, req.params.id, req.body, 'Skill');
  sendSuccess(res, { message: 'Skill updated', data: { skill: item } });
});

export const remove = asyncHandler(async (req, res) => {
  await deleteOwnedResource(Skill, req.user.id, req.params.id, 'Skill');
  sendSuccess(res, { message: 'Skill deleted' });
});
