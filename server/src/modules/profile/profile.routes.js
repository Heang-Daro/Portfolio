import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as profileController from './profile.controller.js';
import { updateProfileSchema } from './profile.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/me', profileController.getMe);
router.patch('/me', validate({ body: updateProfileSchema }), profileController.updateMe);

export default router;
