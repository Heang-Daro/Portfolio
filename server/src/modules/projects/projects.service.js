import { ApiError } from '../../utils/ApiError.js';
import {
  deleteOwnedResource,
  getOwnedResource,
  listOwnedResources,
} from '../../utils/ownedCrudService.js';
import { Project } from './project.model.js';

function slugifyTitle(title) {
  const base = String(title || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);
  return base || 'project';
}

async function resolveUniqueProjectSlug(userId, title, requestedSlug, excludeId = null) {
  if (requestedSlug) {
    const query = { user: userId, slug: requestedSlug };
    if (excludeId) query._id = { $ne: excludeId };
    const exists = await Project.exists(query);
    if (exists) {
      throw new ApiError(409, 'A project with this slug already exists');
    }
    return requestedSlug;
  }

  const base = slugifyTitle(title);
  let candidate = base;
  let counter = 2;
  while (true) {
    const query = { user: userId, slug: candidate };
    if (excludeId) query._id = { $ne: excludeId };
    const exists = await Project.exists(query);
    if (!exists) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
  }
}

export async function listProjects(userId, query) {
  return listOwnedResources(Project, userId, query, { isFeatured: -1, createdAt: -1 });
}

export async function getProjectById(userId, id) {
  return getOwnedResource(Project, userId, id, 'Project');
}

export async function createProject(userId, data) {
  const slug = await resolveUniqueProjectSlug(userId, data.title, data.slug);
  const project = await Project.create({
    ...data,
    slug,
    user: userId,
  });
  return project.toJSON();
}

export async function updateProject(userId, id, data) {
  const existing = await Project.findOne({ _id: id, user: userId });
  if (!existing) {
    throw new ApiError(404, 'Project not found');
  }

  const updates = { ...data };
  if (data.slug) {
    updates.slug = await resolveUniqueProjectSlug(userId, existing.title, data.slug, id);
  }

  Object.assign(existing, updates);
  await existing.save();
  return existing.toJSON();
}

export async function deleteProject(userId, id) {
  return deleteOwnedResource(Project, userId, id, 'Project');
}
