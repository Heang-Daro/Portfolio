import nodemailer from 'nodemailer';
import { env } from '../config/env.js';
import { logger } from './logger.js';

const IMPLICIT_TLS_PORTS = new Set([465, 2465]);

export function isEmailConfigured(config = env) {
  return Boolean(config.SMTP_HOST && config.EMAIL_FROM);
}

export function buildSmtpOptions(config = env) {
  const secure = IMPLICIT_TLS_PORTS.has(config.SMTP_PORT);
  return {
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure,
    // Never send credentials or tokens in clear text in production.
    requireTLS: !secure && config.NODE_ENV === 'production',
    ...(config.SMTP_USER
      ? { auth: { user: config.SMTP_USER, pass: config.SMTP_PASSWORD } }
      : {}),
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 15_000,
  };
}

function createDefaultSender() {
  // Tests must never reach a real provider, even when server/.env has SMTP settings.
  if (env.NODE_ENV === 'test') return async () => {};

  if (!isEmailConfigured()) {
    return async () => {
      throw Object.assign(new Error('Email is not configured'), { code: 'EMAIL_NOT_CONFIGURED' });
    };
  }
  const transport = nodemailer.createTransport(buildSmtpOptions());
  return (message) => transport.sendMail({ from: env.EMAIL_FROM, ...message });
}

const defaultSender = createDefaultSender();
let sender = defaultSender;
const pending = new Set();

/** Replace the sender, e.g. with a fake in tests. Call without arguments to restore the default. */
export function setEmailSender(nextSender = defaultSender) {
  sender = nextSender;
}

/**
 * Send `{ to, subject, text, html }`. Resolves to whether the provider accepted it; never rejects.
 * `kind` labels the log entry. Provider error messages can contain the recipient, so only
 * error codes are logged.
 */
export async function sendEmail(kind, message) {
  try {
    await sender(message);
    return true;
  } catch (err) {
    logger.error('Failed to send email', {
      kind,
      code: err?.code,
      responseCode: err?.responseCode,
    });
    return false;
  }
}

/** Send without making the caller wait, so response time does not depend on the provider. */
export function sendEmailInBackground(kind, message) {
  const task = sendEmail(kind, message).finally(() => pending.delete(task));
  pending.add(task);
}

/** Wait for background emails; used on shutdown and in tests. */
export async function flushPendingEmails() {
  await Promise.all(pending);
}
