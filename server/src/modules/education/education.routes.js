import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './education.controller.js';
import {
  createEducationSchema,
  objectIdParamSchema,
  updateEducationSchema,
} from './education.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', controller.list);
router.post('/', validate({ body: createEducationSchema }), controller.create);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateEducationSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);

export default router;
