import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import * as controller from './certificate.controller.js';
import {
  createCertificateSchema,
  objectIdParamSchema,
  updateCertificateSchema,
} from './certificate.validation.js';

const router = Router();

router.use(requireAuth);

router.get('/', controller.list);
router.post('/', validate({ body: createCertificateSchema }), controller.create);
router.patch('/:id', validate({ params: objectIdParamSchema, body: updateCertificateSchema }), controller.update);
router.delete('/:id', validate({ params: objectIdParamSchema }), controller.remove);

export default router;
