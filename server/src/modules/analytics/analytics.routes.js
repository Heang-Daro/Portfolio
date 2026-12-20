import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as analyticsService from './analytics.service.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/overview',
  asyncHandler(async (req, res) => {
    const overview = await analyticsService.getAnalyticsOverview(req.user.id);
    sendSuccess(res, { message: 'Analytics overview fetched', data: overview });
  }),
);

router.get(
  '/visitors',
  asyncHandler(async (req, res) => {
    const visitors = await analyticsService.getVisitorBreakdown(req.user.id);
    sendSuccess(res, { message: 'Visitor breakdown fetched', data: visitors });
  }),
);

router.get(
  '/projects',
  asyncHandler(async (req, res) => {
    const projects = await analyticsService.getProjectAnalytics(req.user.id);
    sendSuccess(res, { message: 'Project analytics fetched', data: { projects } });
  }),
);

export default router;
