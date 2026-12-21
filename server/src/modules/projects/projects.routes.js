import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './projects.controller.js';
import {
  createProjectSchema,
  objectIdParamSchema,
  previewLinkSchema,
  updateProjectSchema,
} from './projects.validation.js';

const router = Router();

router.use(requireAuth);

router.post('/preview-link', validate({ body: previewLinkSchema }), controller.previewLink);
router.get('/', controller.list);
router.post('/', validate({ body: createProjectSchema }), controller.create);
router.get('/:id', validate({ params: objectIdParamSchema }), controller.getOne);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateProjectSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);

export default router;
