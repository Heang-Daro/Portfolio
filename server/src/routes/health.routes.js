import { Router } from 'express';
import { getDatabaseStatus } from '../config/db.js';
import { sendSuccess } from '../utils/ApiResponse.js';

const router = Router();

router.get('/', (_req, res) => {
  sendSuccess(res, {
    message: 'PortfolioHub API is healthy',
    data: {
      status: 'healthy',
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      database: getDatabaseStatus(),
    },
  });
});

export default router;
