import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { clearTestDb, setupTestDb, teardownTestDb } from './setup.js';

beforeAll(async () => {
  await setupTestDb();
});

beforeEach(async () => {
  await clearTestDb();
});

afterAll(async () => {
  await teardownTestDb();
});

describe('Auth API', () => {
  const sampleUser = {
    fullName: 'Ada Lovelace',
    email: 'ada@example.com',
    password: 'StrongPassword123!',
    username: 'adalovelace',
  };

  it('registers a user, creates profile, sets HttpOnly refresh cookie, and hides sensitive fields', async () => {
    const res = await request(app).post('/api/v1/auth/register').send(sampleUser);

    expect(res.status).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.user.email).toBe('ada@example.com');
    expect(res.body.data.user.passwordHash).toBeUndefined();
    expect(res.body.data.profile.username).toBe('adalovelace');
    expect(res.body.data.accessToken).toBeTruthy();
    expect(res.headers['set-cookie']).toBeDefined();
    expect(res.headers['set-cookie'][0]).toContain('HttpOnly');
  });

  it('prevents duplicate email registration', async () => {
    await request(app).post('/api/v1/auth/register').send(sampleUser);
    const res = await request(app).post('/api/v1/auth/register').send({
      ...sampleUser,
      username: 'ada2',
    });

    expect(res.status).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it('logs in and locks account after 5 failed attempts', async () => {
    await request(app).post('/api/v1/auth/register').send(sampleUser);

    for (let i = 0; i < 5; i += 1) {
      const bad = await request(app).post('/api/v1/auth/login').send({
        email: sampleUser.email,
        password: 'WrongPassword!',
      });
      expect(bad.status).toBe(401);
    }

    const locked = await request(app).post('/api/v1/auth/login').send({
      email: sampleUser.email,
      password: sampleUser.password,
    });
    expect(locked.status).toBe(423);
  });

  it('rotates refresh tokens and revokes token family on reuse', async () => {
    const agent = request.agent(app);
    await agent.post('/api/v1/auth/register').send(sampleUser);

    const refreshRes1 = await agent.post('/api/v1/auth/refresh');
    expect(refreshRes1.status).toBe(200);
    expect(refreshRes1.body.data.accessToken).toBeTruthy();

    // Extract first cookie from register vs rotated cookie
    const regRes = await request(app).post('/api/v1/auth/login').send({
      email: sampleUser.email,
      password: sampleUser.password,
    });
    const firstCookie = regRes.headers['set-cookie'][0].split(';')[0];

    const rotated = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', firstCookie);
    expect(rotated.status).toBe(200);
    const secondCookie = rotated.headers['set-cookie'][0].split(';')[0];

    // Reusing firstCookie must fail and revoke the family
    const reuseAttempt = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', firstCookie);
    expect(reuseAttempt.status).toBe(401);

    // Second cookie in same family should now also be revoked
    const afterRevoke = await request(app)
      .post('/api/v1/auth/refresh')
      .set('Cookie', secondCookie);
    expect(afterRevoke.status).toBe(401);
  });

  it('supports email verification, forgot/reset password, and logout-all', async () => {
    const regRes = await request(app).post('/api/v1/auth/register').send(sampleUser);
    const { accessToken, verificationToken } = regRes.body.data;

    const verifyRes = await request(app)
      .post('/api/v1/auth/verify-email')
      .send({ token: verificationToken });
    expect(verifyRes.status).toBe(200);
    expect(verifyRes.body.data.user.isEmailVerified).toBe(true);

    const forgotRes = await request(app)
      .post('/api/v1/auth/forgot-password')
      .send({ email: sampleUser.email });
    expect(forgotRes.status).toBe(200);
    const resetToken = forgotRes.body.data.resetToken;

    const resetRes = await request(app)
      .post('/api/v1/auth/reset-password')
      .send({ token: resetToken, password: 'NewPassword456!' });
    expect(resetRes.status).toBe(200);

    const loginNew = await request(app).post('/api/v1/auth/login').send({
      email: sampleUser.email,
      password: 'NewPassword456!',
    });
    expect(loginNew.status).toBe(200);

    const logoutAllRes = await request(app)
      .post('/api/v1/auth/logout-all')
      .set('Authorization', `Bearer ${loginNew.body.data.accessToken}`);
    expect(logoutAllRes.status).toBe(200);

    // Old access token check on /auth/me still works until expiry, refresh cookie is cleared
    const meRes = await request(app)
      .get('/api/v1/auth/me')
      .set('Authorization', `Bearer ${accessToken}`);
    expect(meRes.status).toBe(200);
  });
});
