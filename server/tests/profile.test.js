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
          telegram: 'https://t.me/userone',
          facebook: 'https://facebook.com/userone',
          tiktok: 'https://tiktok.com/@userone',
          inLove: 'https://chat-in-love-front.vercel.app/userone',
        },
        languages: [{ name: 'English', proficiency: 'Native' }],
      });

    expect(patchRes.status).toBe(200);
    expect(patchRes.body.data.profile.professionalTitle).toBe('Staff Software Engineer');
    expect(patchRes.body.data.profile.socialLinks.github).toBe('https://github.com/userone');
    expect(patchRes.body.data.profile.socialLinks.telegram).toBe('https://t.me/userone');
    expect(patchRes.body.data.profile.socialLinks.facebook).toBe('https://facebook.com/userone');
    expect(patchRes.body.data.profile.socialLinks.tiktok).toBe('https://tiktok.com/@userone');
    expect(patchRes.body.data.profile.socialLinks.inLove).toBe('https://chat-in-love-front.vercel.app/userone');
    expect(patchRes.body.data.profile.languages).toHaveLength(1);

    // User 2 cannot claim userone's username
    const conflictRes = await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token2}`)
      .send({ username: 'userone' });

    expect(conflictRes.status).toBe(409);
  });

  it('uploads a profile image file directly and rejects non-image uploads', async () => {
    const reg = await request(app).post('/api/v1/auth/register').send({
      fullName: 'Photo User',
      email: 'photo@example.com',
      password: 'Password123!',
      username: 'photouser',
    });
    const token = reg.body.data.accessToken;

    const fakePng = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
    const uploadRes = await request(app)
      .post('/api/v1/profile/me/photo')
      .set('Authorization', `Bearer ${token}`)
      .attach('photo', fakePng, { filename: 'avatar.png', contentType: 'image/png' });

    expect(uploadRes.status).toBe(200);
    expect(uploadRes.body.data.profile.profilePhotoUrl).toMatch(/^data:image\/png;base64,/);

    const badRes = await request(app)
      .post('/api/v1/profile/me/photo')
      .set('Authorization', `Bearer ${token}`)
      .attach('photo', Buffer.from('<script>alert(1)</script>'), {
        filename: 'xss.html',
        contentType: 'text/html',
      });

    expect(badRes.status).toBe(400);
  });
});
