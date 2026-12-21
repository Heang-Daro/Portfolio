import crypto from 'node:crypto';
import { env } from '../../config/env.js';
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

async function uploadToCloudinary(file) {
  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'portfoliohub/profiles';
  const signaturePayload = `folder=${folder}&timestamp=${timestamp}${env.CLOUDINARY_API_SECRET}`;
  const signature = crypto.createHash('sha1').update(signaturePayload).digest('hex');

  const formData = new FormData();
  const blob = new Blob([file.buffer], { type: file.mimetype });
  formData.append('file', blob, file.originalname || 'profile-photo');
  formData.append('api_key', env.CLOUDINARY_API_KEY);
  formData.append('timestamp', String(timestamp));
  formData.append('folder', folder);
  formData.append('signature', signature);

  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${encodeURIComponent(env.CLOUDINARY_CLOUD_NAME)}/image/upload`,
    { method: 'POST', body: formData },
  );

  if (!response.ok) {
    throw new ApiError(502, 'Failed to upload image to media storage');
  }

  const result = await response.json();
  return result.secure_url;
}

export async function uploadProfilePhoto(userId, file) {
  if (!file || !file.buffer) {
    throw new ApiError(400, 'Image file is required');
  }

  const profile = await UserProfile.findOne({ user: userId });
  if (!profile) {
    throw new ApiError(404, 'Profile not found');
  }

  const hasCloudinary =
    Boolean(env.CLOUDINARY_CLOUD_NAME) &&
    Boolean(env.CLOUDINARY_API_KEY) &&
    Boolean(env.CLOUDINARY_API_SECRET);

  const photoUrl = hasCloudinary
    ? await uploadToCloudinary(file)
    : `data:${file.mimetype};base64,${file.buffer.toString('base64')}`;

  profile.profilePhotoUrl = photoUrl;
  await profile.save();
  return profile.toJSON();
}
