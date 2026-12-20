import { Router } from 'express';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import { listThemes } from './themes.service.js';

const router = Router();

router.get(
  '/',
  asyncHandler(async (_req, res) => {
    const themes = await listThemes();
    sendSuccess(res, {
      message: 'Themes fetched',
      data: { themes },
    });
  }),
);

export default router;
