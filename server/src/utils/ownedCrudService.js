import { ApiError } from './ApiError.js';
import { buildPaginationMeta, parsePagination } from './pagination.js';

export async function listOwnedResources(Model, userId, query = {}, defaultSort = { createdAt: -1 }) {
  const { page, limit, skip } = parsePagination(query);
  const filter = { user: userId };

  const [items, total] = await Promise.all([
    Model.find(filter).sort(defaultSort).skip(skip).limit(limit),
    Model.countDocuments(filter),
  ]);

  return {
    items: items.map((doc) => doc.toJSON()),
    meta: buildPaginationMeta({ page, limit, total }),
  };
}

export async function getOwnedResource(Model, userId, id, resourceName = 'Resource') {
  const doc = await Model.findOne({ _id: id, user: userId });
  if (!doc) {
    throw new ApiError(404, `${resourceName} not found`);
  }
  return doc.toJSON();
}

export async function createOwnedResource(Model, userId, data) {
  const doc = await Model.create({ ...data, user: userId });
  return doc.toJSON();
}

export async function updateOwnedResource(Model, userId, id, data, resourceName = 'Resource') {
  const doc = await Model.findOneAndUpdate(
    { _id: id, user: userId },
    { $set: data },
    { new: true, runValidators: true },
  );
  if (!doc) {
    throw new ApiError(404, `${resourceName} not found`);
  }
  return doc.toJSON();
}

export async function deleteOwnedResource(Model, userId, id, resourceName = 'Resource') {
  const doc = await Model.findOneAndDelete({ _id: id, user: userId });
  if (!doc) {
    throw new ApiError(404, `${resourceName} not found`);
  }
  return doc.toJSON();
}
