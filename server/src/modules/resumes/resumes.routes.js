import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './resumes.controller.js';
import {
  createResumeSchema,
  objectIdParamSchema,
  updateResumeSchema,
} from './resumes.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', controller.list);
router.post('/', validate({ body: createResumeSchema }), controller.create);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateResumeSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);
router.post('/:id/export', validate({ params: objectIdParamSchema }), controller.exportPdf);

export default router;
