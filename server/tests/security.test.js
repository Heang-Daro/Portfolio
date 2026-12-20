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

describe('Security Controls', () => {
  it('sets Helmet security headers on responses', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['x-frame-options']).toBe('SAMEORIGIN');
  });

  it('strips NoSQL injection operators from request body', async () => {
    await request(app).post('/api/v1/auth/register').send({
      fullName: 'Sec User',
      email: 'sec@example.com',
      password: 'Password123!',
      username: 'secuser',
    });

    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({
        email: { $ne: null },
        password: { $ne: null },
      });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('blocks unauthenticated access to all protected modules', async () => {
    const protectedGets = [
      '/api/v1/auth/me',
      '/api/v1/profile/me',
      '/api/v1/education',
      '/api/v1/experience',
      '/api/v1/skills',
      '/api/v1/projects',
      '/api/v1/portfolio/me',
      '/api/v1/portfolio/qr',
      '/api/v1/resumes',
      '/api/v1/analytics/overview',
      '/api/v1/contact/messages',
    ];

    for (const path of protectedGets) {
      const res = await request(app).get(path);
      expect(res.status).toBe(401);
    }
  });
});
