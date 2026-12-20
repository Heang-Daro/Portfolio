import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './skills.controller.js';
import {
  createSkillSchema,
  objectIdParamSchema,
  updateSkillSchema,
} from './skills.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', controller.list);
router.post('/', validate({ body: createSkillSchema }), controller.create);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateSkillSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);

export default router;
