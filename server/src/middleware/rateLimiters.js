import rateLimit from 'express-rate-limit';
import { env } from '../config/env.js';

const isTest = env.NODE_ENV === 'test';

export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 200 : 25,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many authentication attempts. Please try again later.',
  },
});

// Tighter than authLimiter because each request can send an email to someone's inbox.
export const emailLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 200 : 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many email requests. Please try again later.',
  },
});

export const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: isTest ? 100 : 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many messages sent. Please wait before trying again.',
  },
});

export const analyticsLimiter = rateLimit({
  windowMs: 5 * 60 * 1000,
  max: isTest ? 500 : 60,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Analytics rate limit exceeded.',
  },
});
