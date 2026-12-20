import { ApiError } from '../../utils/ApiError.js';
import { UserProfile } from './profile.model.js';

export async function getMyProfile(userId) {
  const profile = await UserProfile.findOne({ user: userId });
  if (!profile) {
    throw new ApiError(404, 'Profile not found');
  }
  return profile.toJSON();
}

export async function updateMyProfile(userId, updates) {
  if (updates.username) {
    const existing = await UserProfile.findOne({
      username: updates.username,
      user: { $ne: userId },
    });
    if (existing) {
      throw new ApiError(409, 'Username is already taken');
    }
  }

  const profile = await UserProfile.findOne({ user: userId });
  if (!profile) {
    throw new ApiError(404, 'Profile not found');
  }

  const allowedFields = [
    'fullName',
    'username',
    'profilePhotoUrl',
    'professionalTitle',
    'bio',
    'location',
    'publicEmail',
    'emailVisible',
    'phone',
    'phoneVisible',
    'website',
    'languages',
    'isPublic',
  ];

  for (const field of allowedFields) {
    if (updates[field] !== undefined) {
      profile[field] = updates[field];
    }
  }

  if (updates.socialLinks) {
    profile.socialLinks = {
      ...profile.socialLinks?.toObject?.(),
      ...updates.socialLinks,
    };
  }

  await profile.save();
  return profile.toJSON();
}
