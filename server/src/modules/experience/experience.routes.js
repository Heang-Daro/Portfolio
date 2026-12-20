import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './experience.controller.js';
import {
  createExperienceSchema,
  objectIdParamSchema,
  updateExperienceSchema,
} from './experience.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', controller.list);
router.post('/', validate({ body: createExperienceSchema }), controller.create);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateExperienceSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);

export default router;
