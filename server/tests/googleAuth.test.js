import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { verifyGoogleIdToken } from '../src/modules/auth/auth.service.js';
import { User } from '../src/modules/auth/user.model.js';

const CLIENT_ID = 'portfoliohub-test.apps.googleusercontent.com';
const originalClientId = env.GOOGLE_CLIENT_ID;

function mockGoogleToken(overrides = {}) {
  const payload = {
    sub: 'google-user-1',
    email: 'Ada@example.com',
    email_verified: 'true',
    name: 'Ada Lovelace',
    aud: CLIENT_ID,
    ...overrides,
  };
  const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => payload });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

function signIn() {
  return request(app).post('/api/v1/auth/google').send({ idToken: 'fake-google-id-token' });
}

// Refused requests must never reach the database, so these tests run without one.
let findUser;

beforeEach(() => {
  env.GOOGLE_CLIENT_ID = CLIENT_ID;
  findUser = vi.spyOn(User, 'findOne').mockImplementation(() => {
    throw new Error('Refused sign-in reached the database');
  });
});

afterEach(() => {
  env.GOOGLE_CLIENT_ID = originalClientId;
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('Google sign-in', () => {
  it('refuses sign-in without contacting Google when GOOGLE_CLIENT_ID is not configured', async () => {
    env.GOOGLE_CLIENT_ID = '';
    const fetchMock = mockGoogleToken({ aud: 'another-app.apps.googleusercontent.com' });

    const res = await signIn();

    expect(res.status).toBe(503);
    expect(res.body.success).toBe(false);
    expect(res.body.message).toBe('Google sign-in is not configured');
    expect(res.headers['set-cookie']).toBeUndefined();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(findUser).not.toHaveBeenCalled();
  });

  it.each([
    ['was issued for another app', 'another-app.apps.googleusercontent.com'],
    ['has no audience', undefined],
  ])('rejects a token that %s', async (_label, aud) => {
    mockGoogleToken({ aud });

    const res = await signIn();

    expect(res.status).toBe(401);
    expect(res.body.message).toBe('Google token audience mismatch');
    expect(res.headers['set-cookie']).toBeUndefined();
    expect(findUser).not.toHaveBeenCalled();
  });

  it('accepts a token issued for this app', async () => {
    mockGoogleToken();

    await expect(verifyGoogleIdToken('fake-google-id-token')).resolves.toEqual({
      googleId: 'google-user-1',
      email: 'ada@example.com',
      fullName: 'Ada Lovelace',
      profilePhotoUrl: '',
    });
  });
});
