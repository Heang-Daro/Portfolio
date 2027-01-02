import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { ApiError } from '../../utils/ApiError.js';
import { generateRandomToken, generateUuid, hashToken, parseDurationToMs } from '../../utils/crypto.js';
import { sendEmail, sendEmailInBackground } from '../../utils/mailer.js';
import { passwordResetEmail, verificationEmail } from './auth.emails.js';
import { User } from './user.model.js';
import { RefreshToken } from './refreshToken.model.js';
import { UserProfile } from '../profile/profile.model.js';

const BCRYPT_ROUNDS = env.NODE_ENV === 'test' ? 6 : 12;
const MAX_FAILED_ATTEMPTS = 5;
const LOCK_DURATION_MS = 15 * 60 * 1000;
const VERIFICATION_TTL_MS = 24 * 60 * 60 * 1000;
const PASSWORD_RESET_TTL_MS = 60 * 60 * 1000;

function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user._id.toString(),
      email: user.email,
      role: user.role,
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN },
  );
}

function signRefreshToken(userId, familyId) {
  return jwt.sign(
    {
      sub: userId.toString(),
      familyId,
      jti: generateUuid(),
    },
    env.JWT_REFRESH_SECRET,
    { expiresIn: env.JWT_REFRESH_EXPIRES_IN },
  );
}

async function generateUniqueUsername(baseInput) {
  const cleaned = String(baseInput || 'user')
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 22);
  const base = cleaned.length >= 3 ? cleaned : `user${cleaned}`;

  const existing = await UserProfile.exists({ username: base });
  if (!existing) return base;

  for (let i = 0; i < 10; i += 1) {
    const candidate = `${base.slice(0, 24)}-${Math.floor(1000 + Math.random() * 9000)}`;
    const taken = await UserProfile.exists({ username: candidate });
    if (!taken) return candidate;
  }

  return `user-${generateRandomToken(4)}`;
}

async function createTokenSession({ user, familyId = generateUuid(), metadata = {} }) {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user._id, familyId);
  const tokenHash = hashToken(refreshToken);
  const expiresAt = new Date(Date.now() + parseDurationToMs(env.JWT_REFRESH_EXPIRES_IN));

  await RefreshToken.create({
    user: user._id,
    tokenHash,
    familyId,
    expiresAt,
    deviceInfo: {
      userAgent: metadata.userAgent || '',
      ipAddress: metadata.ipAddress || '',
    },
  });

  return { accessToken, refreshToken, tokenHash };
}

export async function verifyGoogleIdToken(idToken) {
  const response = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`,
  );

  if (!response.ok) {
    throw new ApiError(401, 'Invalid Google ID token');
  }

  const payload = await response.json();
  if (!payload.sub || !payload.email) {
    throw new ApiError(401, 'Invalid Google token payload');
  }

  if (env.GOOGLE_CLIENT_ID && payload.aud !== env.GOOGLE_CLIENT_ID) {
    throw new ApiError(401, 'Google token audience mismatch');
  }

  if (payload.email_verified !== 'true' && payload.email_verified !== true) {
    throw new ApiError(401, 'Google account email is not verified');
  }

  return {
    googleId: payload.sub,
    email: payload.email.toLowerCase(),
    fullName: payload.name || payload.email.split('@')[0],
    profilePhotoUrl: payload.picture || '',
  };
}

export async function registerUser({ fullName, email, password, username }, metadata = {}) {
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, 'An account with this email already exists');
  }

  let chosenUsername = username;
  if (chosenUsername) {
    const taken = await UserProfile.exists({ username: chosenUsername });
    if (taken) {
      throw new ApiError(409, 'Username is already taken');
    }
  } else {
    chosenUsername = await generateUniqueUsername(email.split('@')[0]);
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const verificationToken = generateRandomToken(32);

  const user = await User.create({
    email,
    passwordHash,
    authProvider: 'local',
    emailVerificationTokenHash: hashToken(verificationToken),
    emailVerificationExpiresAt: new Date(Date.now() + VERIFICATION_TTL_MS),
  });

  const profile = await UserProfile.create({
    user: user._id,
    fullName,
    username: chosenUsername,
  });

  const { accessToken, refreshToken } = await createTokenSession({ user, metadata });

  sendEmailInBackground('verification', verificationEmail({ to: email, token: verificationToken }));

  return {
    user: user.toJSON(),
    profile: profile.toJSON(),
    accessToken,
    refreshToken,
    verificationToken: env.NODE_ENV === 'production' ? undefined : verificationToken,
  };
}

export async function loginUser({ email, password }, metadata = {}) {
  const user = await User.findOne({ email }).select('+passwordHash +failedLoginAttempts +lockUntil');

  if (!user) {
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.lockUntil && user.lockUntil.getTime() > Date.now()) {
    throw new ApiError(423, 'Account is temporarily locked due to multiple failed login attempts');
  }

  if (!user.passwordHash) {
    throw new ApiError(401, 'Please sign in with Google for this account');
  }

  const isMatch = await bcrypt.compare(password, user.passwordHash);
  if (!isMatch) {
    const attempts = (user.failedLoginAttempts || 0) + 1;
    const update = { failedLoginAttempts: attempts };
    if (attempts >= MAX_FAILED_ATTEMPTS) {
      update.lockUntil = new Date(Date.now() + LOCK_DURATION_MS);
    }
    await User.updateOne({ _id: user._id }, { $set: update });
    throw new ApiError(401, 'Invalid email or password');
  }

  if (user.failedLoginAttempts > 0 || user.lockUntil) {
    await User.updateOne(
      { _id: user._id },
      { $set: { failedLoginAttempts: 0, lockUntil: null } },
    );
  }

  const profile = await UserProfile.findOne({ user: user._id });
  const { accessToken, refreshToken } = await createTokenSession({ user, metadata });

  return {
    user: user.toJSON(),
    profile: profile ? profile.toJSON() : null,
    accessToken,
    refreshToken,
  };
}

export async function loginWithGoogle({ idToken }, metadata = {}, verifier = verifyGoogleIdToken) {
  const googleUser = await verifier(idToken);

  let user = await User.findOne({
    $or: [{ googleId: googleUser.googleId }, { email: googleUser.email }],
  }).select('+googleId');

  if (!user) {
    user = await User.create({
      email: googleUser.email,
      authProvider: 'google',
      googleId: googleUser.googleId,
      isEmailVerified: true,
    });

    const username = await generateUniqueUsername(googleUser.email.split('@')[0]);
    await UserProfile.create({
      user: user._id,
      fullName: googleUser.fullName,
      username,
      profilePhotoUrl: googleUser.profilePhotoUrl,
    });
  } else if (!user.googleId) {
    user.googleId = googleUser.googleId;
    user.isEmailVerified = true;
    await user.save();
  }

  const profile = await UserProfile.findOne({ user: user._id });
  const { accessToken, refreshToken } = await createTokenSession({ user, metadata });

  return {
    user: user.toJSON(),
    profile: profile ? profile.toJSON() : null,
    accessToken,
    refreshToken,
  };
}

export async function rotateRefreshToken(rawToken, metadata = {}) {
  if (!rawToken) {
    throw new ApiError(401, 'Refresh token is required');
  }

  let payload;
  try {
    payload = jwt.verify(rawToken, env.JWT_REFRESH_SECRET);
  } catch {
    throw new ApiError(401, 'Invalid or expired refresh token');
  }

  const tokenHash = hashToken(rawToken);
  const existingToken = await RefreshToken.findOne({ tokenHash });

  if (!existingToken) {
    throw new ApiError(401, 'Refresh session not found');
  }

  if (existingToken.revokedAt) {
    // Reuse detected: revoke entire token family
    await RefreshToken.updateMany(
      { familyId: existingToken.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
    throw new ApiError(401, 'Refresh token reuse detected; session family revoked');
  }

  if (existingToken.expiresAt.getTime() <= Date.now()) {
    throw new ApiError(401, 'Refresh token has expired');
  }

  const user = await User.findById(payload.sub);
  if (!user) {
    throw new ApiError(401, 'User account not found');
  }

  const { accessToken, refreshToken: newRefreshToken, tokenHash: newTokenHash } =
    await createTokenSession({
      user,
      familyId: existingToken.familyId,
      metadata,
    });

  existingToken.revokedAt = new Date();
  existingToken.replacedByTokenHash = newTokenHash;
  await existingToken.save();

  return {
    accessToken,
    refreshToken: newRefreshToken,
  };
}

export async function logoutSession(rawToken) {
  if (!rawToken) return;
  const tokenHash = hashToken(rawToken);
  await RefreshToken.updateOne(
    { tokenHash, revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
}

export async function logoutAllSessions(userId) {
  await RefreshToken.updateMany(
    { user: userId, revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
}

export async function requestPasswordReset(email) {
  // Do the same work whether or not the account exists, and do not wait for the email,
  // so neither the response nor its timing reveals which addresses are registered.
  const resetToken = generateRandomToken(32);
  const user = await User.findOneAndUpdate(
    { email },
    {
      $set: {
        passwordResetTokenHash: hashToken(resetToken),
        passwordResetExpiresAt: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
      },
    },
  );
  if (!user) {
    return { resetToken: undefined };
  }

  sendEmailInBackground('password-reset', passwordResetEmail({ to: user.email, token: resetToken }));

  return {
    resetToken: env.NODE_ENV === 'production' ? undefined : resetToken,
  };
}

export async function resetPassword({ token, password }) {
  const tokenHash = hashToken(token);
  const user = await User.findOne({
    passwordResetTokenHash: tokenHash,
    passwordResetExpiresAt: { $gt: new Date() },
  }).select('+passwordResetTokenHash +passwordResetExpiresAt');

  if (!user) {
    throw new ApiError(400, 'Invalid or expired password reset token');
  }

  user.passwordHash = await bcrypt.hash(password, BCRYPT_ROUNDS);
  user.passwordResetTokenHash = null;
  user.passwordResetExpiresAt = null;
  user.failedLoginAttempts = 0;
  user.lockUntil = null;
  await user.save();

  await logoutAllSessions(user._id);
}

export async function resendVerificationEmail(userId) {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  if (user.isEmailVerified) {
    throw new ApiError(409, 'Email is already verified');
  }

  const token = generateRandomToken(32);
  user.emailVerificationTokenHash = hashToken(token);
  user.emailVerificationExpiresAt = new Date(Date.now() + VERIFICATION_TTL_MS);
  await user.save();

  // The caller is signed in to this account, so reporting a failure reveals nothing.
  const sent = await sendEmail('verification', verificationEmail({ to: user.email, token }));
  if (!sent) {
    throw new ApiError(503, 'We could not send the verification email. Please try again later.');
  }
}

export async function verifyEmail(token) {
  const tokenHash = hashToken(token);
  const user = await User.findOne({
    emailVerificationTokenHash: tokenHash,
    emailVerificationExpiresAt: { $gt: new Date() },
  }).select('+emailVerificationTokenHash +emailVerificationExpiresAt');

  if (!user) {
    throw new ApiError(400, 'Invalid or expired verification token');
  }

  user.isEmailVerified = true;
  user.emailVerificationTokenHash = null;
  user.emailVerificationExpiresAt = null;
  await user.save();

  return user.toJSON();
}

export async function getCurrentUser(userId) {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(404, 'User not found');
  }
  const profile = await UserProfile.findOne({ user: user._id });
  return {
    user: user.toJSON(),
    profile: profile ? profile.toJSON() : null,
  };
}
