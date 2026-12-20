import { Router } from 'express';
import { requireAuth } from '../../middleware/auth.js';
import { validate } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { sendSuccess } from '../../utils/ApiResponse.js';
import * as contactService from './contact.service.js';
import { objectIdParamSchema, updateMessageStatusSchema } from './contact.validation.js';

const router = Router();

router.use(requireAuth);

router.get(
  '/messages',
  asyncHandler(async (req, res) => {
    const { messages, meta } = await contactService.listOwnerMessages(req.user.id, req.query);
    sendSuccess(res, { message: 'Messages fetched', data: { messages }, meta });
  }),
);

router.patch(
  '/messages/:id/read',
  validate({ params: objectIdParamSchema, body: updateMessageStatusSchema }),
  asyncHandler(async (req, res) => {
    const msg = await contactService.updateMessageStatus(req.user.id, req.params.id, req.body.status);
    sendSuccess(res, { message: 'Message status updated', data: { message: msg } });
  }),
);

router.delete(
  '/messages/:id',
  validate({ params: objectIdParamSchema }),
  asyncHandler(async (req, res) => {
    await contactService.deleteOwnerMessage(req.user.id, req.params.id);
    sendSuccess(res, { message: 'Message deleted' });
  }),
);

export default router;
