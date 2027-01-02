import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import app from '../src/app.js';
import { env } from '../src/config/env.js';
import { User } from '../src/modules/auth/user.model.js';
import {
  buildSmtpOptions,
  flushPendingEmails,
  isEmailConfigured,
  setEmailSender,
} from '../src/utils/mailer.js';
import { clearTestDb, setupTestDb, teardownTestDb } from './setup.js';

const sampleUser = {
  fullName: 'Ada Lovelace',
  email: 'ada@example.com',
  password: 'StrongPassword123!',
  username: 'adalovelace',
};

let outbox;
const post = (path, body) => request(app).post(`/api/v1/auth${path}`).send(body);

function linkFrom(message) {
  return new URL(message.text.match(/https?:\/\/\S+/)[0]);
}

beforeAll(setupTestDb);

beforeEach(async () => {
  await flushPendingEmails();
  await clearTestDb();
  outbox = [];
  setEmailSender(async (message) => {
    outbox.push(message);
  });
});

afterAll(async () => {
  await flushPendingEmails();
  setEmailSender();
  vi.restoreAllMocks();
  await teardownTestDb();
});

async function registerAndClearOutbox() {
  const res = await post('/register', sampleUser);
  await flushPendingEmails();
  const sent = outbox.splice(0);
  return { accessToken: res.body.data.accessToken, sent };
}

describe('Auth emails', () => {
  it('emails a verification link that verifies the account', async () => {
    const { sent } = await registerAndClearOutbox();

    expect(sent).toHaveLength(1);
    expect(sent[0].to).toBe(sampleUser.email);
    const link = linkFrom(sent[0]);
    expect(link.origin + link.pathname).toBe('http://localhost:5173/verify-email');
    expect(sent[0].html).toContain(`href="${link.href}"`);

    const res = await post('/verify-email', { token: link.searchParams.get('token') });
    expect(res.status).toBe(200);
    expect(res.body.data.user.isEmailVerified).toBe(true);
  });

  it('does not put user-supplied text in the email', async () => {
    await post('/register', { ...sampleUser, fullName: 'Win at evil.example' });
    await flushPendingEmails();
    expect(JSON.stringify(outbox)).not.toContain('evil.example');
  });

  it('emails a reset link that changes the password', async () => {
    await registerAndClearOutbox();
    await post('/forgot-password', { email: sampleUser.email });
    await flushPendingEmails();

    expect(outbox).toHaveLength(1);
    const link = linkFrom(outbox[0]);
    expect(link.pathname).toBe('/reset-password');

    const password = 'NewPassword456!';
    const reset = await post('/reset-password', { token: link.searchParams.get('token'), password });
    expect(reset.status).toBe(200);
    expect((await post('/login', { email: sampleUser.email, password })).status).toBe(200);
  });

  it('links to the first origin when CLIENT_URL lists several', async () => {
    const original = env.CLIENT_URL;
    env.CLIENT_URL = 'https://one.example/, https://two.example';
    try {
      const { sent } = await registerAndClearOutbox();
      expect(linkFrom(sent[0]).href).toMatch(/^https:\/\/one\.example\/verify-email\?token=/);
    } finally {
      env.CLIENT_URL = original;
    }
  });

  it('answers forgot-password identically for unknown, known, failing and slow sends in production', async () => {
    await registerAndClearOutbox();
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});
    const original = env.NODE_ENV;
    env.NODE_ENV = 'production';
    try {
      const unknown = await post('/forgot-password', { email: 'nobody@example.com' });
      await flushPendingEmails();
      expect(outbox).toHaveLength(0);

      const known = await post('/forgot-password', { email: sampleUser.email });

      setEmailSender(async () => {
        throw Object.assign(new Error(`550 rejected ${sampleUser.email}`), { code: 'EENVELOPE' });
      });
      const failing = await post('/forgot-password', { email: sampleUser.email });
      await flushPendingEmails();

      let release;
      setEmailSender(() => new Promise((resolve) => { release = resolve; }));
      // Would time out here if the response waited for the provider.
      const slow = await post('/forgot-password', { email: sampleUser.email });
      release();

      for (const res of [known, failing, slow]) {
        expect(res.status).toBe(unknown.status);
        expect(res.body).toEqual(unknown.body);
      }
      expect(unknown.status).toBe(200);
      expect(unknown.body.data).toBeUndefined();

      const logged = errorLog.mock.calls.flat().join('\n');
      expect(logged).toContain('EENVELOPE');
      expect(logged).not.toContain(sampleUser.email);
    } finally {
      env.NODE_ENV = original;
      errorLog.mockRestore();
    }
  });

  it('still registers the account when the verification email fails', async () => {
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});
    setEmailSender(async () => {
      throw new Error('provider down');
    });
    expect((await post('/register', sampleUser)).status).toBe(201);
    await flushPendingEmails();
    expect(errorLog).toHaveBeenCalled();
    errorLog.mockRestore();
  });

  it('resends verification to the signed-in user and replaces the old link', async () => {
    const { accessToken, sent } = await registerAndClearOutbox();
    const resend = () =>
      post('/resend-verification').set('Authorization', `Bearer ${accessToken}`);

    expect((await post('/resend-verification')).status).toBe(401);
    expect((await resend()).status).toBe(200);
    expect(outbox).toHaveLength(1);

    const oldToken = linkFrom(sent[0]).searchParams.get('token');
    const newToken = linkFrom(outbox[0]).searchParams.get('token');
    expect((await post('/verify-email', { token: oldToken })).status).toBe(400);
    expect((await post('/verify-email', { token: newToken })).status).toBe(200);
    expect((await resend()).status).toBe(409);
  });

  it('reports a failed resend to the signed-in user', async () => {
    const { accessToken } = await registerAndClearOutbox();
    const errorLog = vi.spyOn(console, 'error').mockImplementation(() => {});
    setEmailSender(async () => {
      throw new Error('provider down');
    });
    const res = await post('/resend-verification').set('Authorization', `Bearer ${accessToken}`);
    expect(res.status).toBe(503);
    expect(res.body.message).not.toContain('provider down');
    expect((await User.findOne({ email: sampleUser.email })).isEmailVerified).toBe(false);
    errorLog.mockRestore();
  });
});

describe('SMTP configuration', () => {
  const config = {
    NODE_ENV: 'production',
    SMTP_HOST: 'smtp.example.com',
    SMTP_PORT: 587,
    SMTP_USER: 'user',
    SMTP_PASSWORD: 'secret',
    EMAIL_FROM: 'PortfolioHub <no-reply@example.com>',
  };

  it('needs both a host and a sender', () => {
    expect(isEmailConfigured(config)).toBe(true);
    expect(isEmailConfigured({ ...config, SMTP_HOST: '' })).toBe(false);
    expect(isEmailConfigured({ ...config, EMAIL_FROM: '' })).toBe(false);
  });

  it('always encrypts in production', () => {
    expect(buildSmtpOptions(config)).toMatchObject({
      secure: false,
      requireTLS: true,
      auth: { user: 'user', pass: 'secret' },
    });
    expect(buildSmtpOptions({ ...config, SMTP_PORT: 465 })).toMatchObject({ secure: true });
    expect(buildSmtpOptions({ ...config, SMTP_PORT: 2465 })).toMatchObject({ secure: true });
  });
});
