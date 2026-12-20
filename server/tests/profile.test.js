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

describe('Profile API', () => {
  it('requires authentication to access /profile/me', async () => {
    const res = await request(app).get('/api/v1/profile/me');
    expect(res.status).toBe(401);
  });

  it('updates authenticated user profile and enforces unique username', async () => {
    const reg1 = await request(app).post('/api/v1/auth/register').send({
      fullName: 'User One',
      email: 'one@example.com',
      password: 'Password123!',
      username: 'userone',
    });
    const token1 = reg1.body.data.accessToken;

    const reg2 = await request(app).post('/api/v1/auth/register').send({
      fullName: 'User Two',
      email: 'two@example.com',
      password: 'Password123!',
      username: 'usertwo',
    });
    const token2 = reg2.body.data.accessToken;

    const patchRes = await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token1}`)
      .send({
        professionalTitle: 'Staff Software Engineer',
        bio: 'Building scalable web platforms.',
        location: 'San Francisco, CA',
        emailVisible: true,
        publicEmail: 'contact@userone.dev',
        socialLinks: {
          github: 'https://github.com/userone',
        },
        languages: [{ name: 'English', proficiency: 'Native' }],
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.profile.professionalTitle).toBe('Staff Software Engineer');
    expect(patchRes.body.data.profile.socialLinks.github).toBe('https://github.com/userone');
    expect(patchRes.body.data.profile.languages).toHaveLength(1);

    // User 2 cannot claim userone's username
    const conflictRes = await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token2}`)
      .send({ username: 'userone' });

    expect(conflictRes.status).toBe(409);
  });
});
