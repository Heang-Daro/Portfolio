import app from './app.js';
import { env } from './config/env.js';
import { connectDatabase, disconnectDatabase } from './config/db.js';
import { logger } from './utils/logger.js';
import { flushPendingEmails, isEmailConfigured } from './utils/mailer.js';

let server;

async function startServer() {
  try {
    await connectDatabase();
  } catch (err) {
    if (env.NODE_ENV === 'production') {
      logger.error('Failed to connect to MongoDB in production, exiting', { error: err.message });
      process.exit(1);
    }
    logger.warn('MongoDB connection failed in development; starting server without active DB', {
      error: err.message,
    });
  }

  if (!isEmailConfigured()) {
    logger.warn('SMTP_HOST or EMAIL_FROM is not set; password reset and verification emails will not be sent');
  }

  server = app.listen(env.PORT, () => {
    logger.info(`PortfolioHub API server listening on port ${env.PORT}`, { env: env.NODE_ENV });
  });
}

async function shutdown(signal) {
  logger.info(`Received ${signal}, shutting down gracefully`);
  if (server) {
    server.close(async () => {
      await flushPendingEmails();
      await disconnectDatabase();
      process.exit(0);
    });
  } else {
    await disconnectDatabase();
    process.exit(0);
  }
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

startServer();
