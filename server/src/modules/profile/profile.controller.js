import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as profileService from './profile.service.js';

export const getMe = asyncHandler(async (req, res) => {
  const profile = await profileService.getMyProfile(req.user.id);
  sendSuccess(res, {
    message: 'Profile fetched',
    data: { profile },
  });
});

export const updateMe = asyncHandler(async (req, res) => {
  const profile = await profileService.updateMyProfile(req.user.id, req.body);
  sendSuccess(res, {
    message: 'Profile updated',
    data: { profile },
  });
});

export const uploadPhoto = asyncHandler(async (req, res) => {
  const profile = await profileService.uploadProfilePhoto(req.user.id, req.file);
  sendSuccess(res, {
    message: 'Profile photo uploaded',
    data: { profile },
  });
});
