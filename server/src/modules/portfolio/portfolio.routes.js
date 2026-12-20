import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './portfolio.controller.js';
import { updatePortfolioSchema, updatePortfolioThemeSchema } from './portfolio.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/me', controller.getMe);
router.patch('/me', validate({ body: updatePortfolioSchema }), controller.updateMe);
router.patch('/theme', validate({ body: updatePortfolioThemeSchema }), controller.updateTheme);
router.post('/publish', controller.publish);
router.post('/unpublish', controller.unpublish);
router.get('/qr', controller.getQrCode);

export default router;
