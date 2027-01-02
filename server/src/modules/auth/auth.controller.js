import { env } from '../../config/env.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import { parseDurationToMs } from '../../utils/crypto.js';
import * as authService from './auth.service.js';

const REFRESH_COOKIE_NAME = 'refreshToken';

function getCookieOptions() {
  return {
    httpOnly: true,
    secure: env.NODE_ENV === 'production',
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN),
    path: '/api/v1/auth',
  };
}

function getRequestMetadata(req) {
  return {
    userAgent: req.headers['user-agent'] || '',
    ipAddress: req.ip || '',
  };
}

export const register = asyncHandler(async (req, res) => {
  const result = await authService.registerUser(req.body, getRequestMetadata(req));
  res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getCookieOptions());

  sendSuccess(res, {
    statusCode: 201,
    message: 'Account created successfully',
    data: {
      user: result.user,
      profile: result.profile,
      accessToken: result.accessToken,
      ...(result.verificationToken ? { verificationToken: result.verificationToken } : {}),
    },
  });
});

export const login = asyncHandler(async (req, res) => {
  const result = await authService.loginUser(req.body, getRequestMetadata(req));
  res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getCookieOptions());

  sendSuccess(res, {
    message: 'Signed in successfully',
    data: {
      user: result.user,
      profile: result.profile,
      accessToken: result.accessToken,
    },
  });
});

export const googleAuth = asyncHandler(async (req, res) => {
  const result = await authService.loginWithGoogle(req.body, getRequestMetadata(req));
  res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getCookieOptions());

  sendSuccess(res, {
    message: 'Signed in with Google successfully',
    data: {
      user: result.user,
      profile: result.profile,
      accessToken: result.accessToken,
    },
  });
});

export const refresh = asyncHandler(async (req, res) => {
  const rawToken = req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;
  const result = await authService.rotateRefreshToken(rawToken, getRequestMetadata(req));
  res.cookie(REFRESH_COOKIE_NAME, result.refreshToken, getCookieOptions());

  sendSuccess(res, {
    message: 'Token refreshed',
    data: {
      accessToken: result.accessToken,
    },
  });
});

export const logout = asyncHandler(async (req, res) => {
  const rawToken = req.cookies?.[REFRESH_COOKIE_NAME] || req.body?.refreshToken;
  await authService.logoutSession(rawToken);
  res.clearCookie(REFRESH_COOKIE_NAME, { ...getCookieOptions(), maxAge: undefined });

  sendSuccess(res, {
    message: 'Signed out successfully',
  });
});

export const logoutAll = asyncHandler(async (req, res) => {
  await authService.logoutAllSessions(req.user.id);
  res.clearCookie(REFRESH_COOKIE_NAME, { ...getCookieOptions(), maxAge: undefined });

  sendSuccess(res, {
    message: 'Signed out from all devices',
  });
});

export const forgotPassword = asyncHandler(async (req, res) => {
  const result = await authService.requestPasswordReset(req.body.email);
  sendSuccess(res, {
    message: 'If an account exists for that email, password reset instructions have been sent.',
    data: result.resetToken ? { resetToken: result.resetToken } : null,
  });
});

export const resetPassword = asyncHandler(async (req, res) => {
  await authService.resetPassword(req.body);
  res.clearCookie(REFRESH_COOKIE_NAME, { ...getCookieOptions(), maxAge: undefined });

  sendSuccess(res, {
    message: 'Password reset successfully. Please sign in with your new password.',
  });
});

export const resendVerification = asyncHandler(async (req, res) => {
  await authService.resendVerificationEmail(req.user.id);
  sendSuccess(res, {
    message: 'Verification email sent',
  });
});

export const verifyEmail = asyncHandler(async (req, res) => {
  const user = await authService.verifyEmail(req.body.token);
  sendSuccess(res, {
    message: 'Email verified successfully',
    data: { user },
  });
});

export const me = asyncHandler(async (req, res) => {
  const data = await authService.getCurrentUser(req.user.id);
  sendSuccess(res, {
    message: 'Current user fetched',
    data,
  });
});
