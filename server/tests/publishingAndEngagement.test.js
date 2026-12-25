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

async function registerUser(email, username) {
  const res = await request(app).post('/api/v1/auth/register').send({
    fullName: `User ${username}`,
    email,
    password: 'Password123!',
    username,
  });
  return res.body.data.accessToken;
}

describe('Publishing, QR Code, Analytics & Contact System', () => {
  it('hides draft portfolios and exposes published portfolios without private contact data', async () => {
    const token = await registerUser('pub@example.com', 'pubuser');

    await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token}`)
      .send({
        publicEmail: 'secret@example.com',
        emailVisible: false,
        phone: '+15551234567',
        phoneVisible: false,
      });

    // Draft should return 404
    const draftRes = await request(app).get('/api/v1/public/portfolio/pubuser');
    expect(draftRes.status).toBe(404);

    // Publish
    const pubRes = await request(app)
      .post('/api/v1/portfolio/publish')
      .set('Authorization', `Bearer ${token}`)
      .send({});
    expect(pubRes.status).toBe(200);
    expect(pubRes.body.data.portfolio.status).toBe('published');

    // Public fetch should succeed & hide private email/phone
    const liveRes = await request(app)
      .get('/api/v1/public/portfolio/pubuser')
      .set('User-Agent', 'Mozilla/5.0 Chrome/120.0');
    expect(liveRes.status).toBe(200);
    expect(liveRes.body.data.profile.username).toBe('pubuser');
    expect(liveRes.body.data.profile.publicEmail).toBe('');
    expect(liveRes.body.data.profile.phone).toBe('');
  });

  it('generates QR code in JSON, SVG, and PNG and updates when username changes', async () => {
    const token = await registerUser('qr@example.com', 'qruser1');

    const qrJson = await request(app)
      .get('/api/v1/portfolio/qr')
      .set('Authorization', `Bearer ${token}`);
    expect(qrJson.status).toBe(200);
    expect(qrJson.body.data.publicUrl).toContain('/@qruser1');
    expect(qrJson.body.data.pngDataUrl).toContain('data:image/png;base64,');

    // Change username
    await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ username: 'qruser2' });

    const qrSvg = await request(app)
      .get('/api/v1/portfolio/qr?format=svg')
      .set('Authorization', `Bearer ${token}`);
    expect(qrSvg.status).toBe(200);
    expect(qrSvg.headers['content-type']).toContain('image/svg+xml');

    const qrAfterRename = await request(app)
      .get('/api/v1/portfolio/qr')
      .set('Authorization', `Bearer ${token}`);
    expect(qrAfterRename.body.data.publicUrl).toContain('/@qruser2');
  });

  it('tracks deduplicated analytics views and protects analytics & contact inbox by owner', async () => {
    const tokenA = await registerUser('owner@example.com', 'owner1');
    const tokenB = await registerUser('other@example.com', 'other1');

    await request(app)
      .post('/api/v1/portfolio/publish')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({});

    const projRes = await request(app)
      .post('/api/v1/projects')
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ title: 'Analytics Demo', description: 'Demo project' });
    const projectId = projRes.body.data.project._id;

    // Two requests from same UA/IP same day -> deduplicated to 1 view
    await request(app)
      .get('/api/v1/public/portfolio/owner1')
      .set('User-Agent', 'Mozilla/5.0 Firefox/122.0');
    await request(app)
      .get('/api/v1/public/portfolio/owner1')
      .set('User-Agent', 'Mozilla/5.0 Firefox/122.0');

    await request(app)
      .post(`/api/v1/public/analytics/project/owner1/${projectId}`)
      .set('User-Agent', 'Mozilla/5.0 Firefox/122.0');

    const overviewRes = await request(app)
      .get('/api/v1/analytics/overview')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(overviewRes.status).toBe(200);
    expect(overviewRes.body.data.totalViews).toBe(1);
    expect(overviewRes.body.data.uniqueVisitors).toBe(1);

    const projAnalytics = await request(app)
      .get('/api/v1/analytics/projects')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(projAnalytics.status).toBe(200);
    expect(projAnalytics.body.data.projects[0].views).toBe(1);

    // Contact submission + honeypot spam check
    const spamRes = await request(app)
      .post('/api/v1/public/contact/owner1')
      .send({
        senderName: 'Bot',
        senderEmail: 'bot@spam.com',
        subject: 'Buy now',
        message: 'Spam message content here.',
        website: 'http://spam.example',
      });
    expect(spamRes.status).toBe(400);

    const msgRes = await request(app)
      .post('/api/v1/public/contact/owner1')
      .send({
        senderName: 'Recruiter',
        senderEmail: 'recruiter@company.com',
        subject: 'Interview Opportunity',
        message: 'We loved your portfolio and would like to chat.',
      });
    expect(msgRes.status).toBe(201);
    const msgId = msgRes.body.data.id;

    // Owner B cannot read or delete Owner A's messages
    const otherInbox = await request(app)
      .get('/api/v1/contact/messages')
      .set('Authorization', `Bearer ${tokenB}`);
    expect(otherInbox.body.data.messages).toHaveLength(0);

    const ownerInbox = await request(app)
      .get('/api/v1/contact/messages')
      .set('Authorization', `Bearer ${tokenA}`);
    expect(ownerInbox.body.data.messages).toHaveLength(1);

    const markRead = await request(app)
      .patch(`/api/v1/contact/messages/${msgId}/read`)
      .set('Authorization', `Bearer ${tokenA}`)
      .send({ status: 'read' });
    expect(markRead.status).toBe(200);
    expect(markRead.body.data.message.status).toBe('read');

    const delMsg = await request(app)
      .delete(`/api/v1/contact/messages/${msgId}`)
      .set('Authorization', `Bearer ${tokenA}`);
    expect(delMsg.status).toBe(200);
  });

  it('serves dynamic Open Graph HTML for crawlers and OG image for published portfolios', async () => {
    const token = await registerUser('oguser@example.com', 'oguser');
    await request(app)
      .patch('/api/v1/profile/me')
      .set('Authorization', `Bearer ${token}`)
      .send({ fullName: 'Heang Daro', professionalTitle: 'Full-Stack Developer' });
    await request(app)
      .post('/api/v1/portfolio/publish')
      .set('Authorization', `Bearer ${token}`);

    const botRes = await request(app)
      .get('/@oguser')
      .set('User-Agent', 'TelegramBot (like TwitterBot)');
    expect(botRes.status).toBe(200);
    expect(botRes.headers['content-type']).toContain('text/html');
    expect(botRes.text).toContain('property="og:title" content="Heang Daro — Full-Stack Developer"');
    expect(botRes.text).toContain('/api/v1/public/portfolio/oguser/og-image');

    const browserRes = await request(app)
      .get('/@oguser')
      .set('User-Agent', 'Mozilla/5.0 Chrome/125.0');
    expect(browserRes.status).toBe(302);
    expect(browserRes.headers.location).toContain('/@oguser');

    const ogImgRes = await request(app).get('/api/v1/public/portfolio/oguser/og-image');
    expect(ogImgRes.status).toBe(200);
    expect(ogImgRes.headers['content-type']).toContain('image/png');
  });
});
