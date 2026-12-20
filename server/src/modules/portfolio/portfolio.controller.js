import QRCode from 'qrcode';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { UserProfile } from '../profile/profile.model.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as portfolioService from './portfolio.service.js';

export const getMe = asyncHandler(async (req, res) => {
  const portfolio = await portfolioService.getMyPortfolio(req.user.id);
  sendSuccess(res, { message: 'Portfolio fetched', data: { portfolio } });
});

export const updateMe = asyncHandler(async (req, res) => {
  const portfolio = await portfolioService.updateMyPortfolio(req.user.id, req.body);
  sendSuccess(res, { message: 'Portfolio updated', data: { portfolio } });
});

export const updateTheme = asyncHandler(async (req, res) => {
  const portfolio = await portfolioService.updatePortfolioTheme(req.user.id, req.body);
  sendSuccess(res, { message: 'Portfolio theme updated', data: { portfolio } });
});

export const publish = asyncHandler(async (req, res) => {
  const visibility = req.body?.status === 'unlisted' ? 'unlisted' : 'published';
  const portfolio = await portfolioService.publishPortfolio(req.user.id, visibility);
  sendSuccess(res, { message: 'Portfolio published', data: { portfolio } });
});

export const unpublish = asyncHandler(async (req, res) => {
  const portfolio = await portfolioService.unpublishPortfolio(req.user.id);
  sendSuccess(res, { message: 'Portfolio unpublished', data: { portfolio } });
});

export const getQrCode = asyncHandler(async (req, res) => {
  const profile = await UserProfile.findOne({ user: req.user.id });
  if (!profile) {
    throw new ApiError(404, 'Profile not found');
  }

  const baseUrl = env.CLIENT_URL.split(',')[0].trim().replace(/\/+$/, '');
  const publicUrl = `${baseUrl}/@${profile.username}`;
  const format = String(req.query.format || 'json').toLowerCase();

  if (format === 'svg') {
    const svg = await QRCode.toString(publicUrl, { type: 'svg', margin: 2, width: 320 });
    res.setHeader('Content-Type', 'image/svg+xml');
    if (req.query.download === 'true') {
      res.setHeader('Content-Disposition', `attachment; filename="${profile.username}-qr.svg"`);
    }
    return res.send(svg);
  }

  if (format === 'png') {
    const pngBuffer = await QRCode.toBuffer(publicUrl, { type: 'png', margin: 2, width: 512 });
    res.setHeader('Content-Type', 'image/png');
    if (req.query.download === 'true') {
      res.setHeader('Content-Disposition', `attachment; filename="${profile.username}-qr.png"`);
    }
    return res.send(pngBuffer);
  }

  const [dataUrl, svg] = await Promise.all([
    QRCode.toDataURL(publicUrl, { margin: 2, width: 320 }),
    QRCode.toString(publicUrl, { type: 'svg', margin: 2, width: 320 }),
  ]);

  return sendSuccess(res, {
    message: 'QR code generated',
    data: {
      publicUrl,
      pngDataUrl: dataUrl,
      svg,
    },
  });
});
