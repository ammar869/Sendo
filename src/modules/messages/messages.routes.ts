import { Router } from 'express';
import { validate } from '../../core/middleware/validate';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import {
  createConversationSchema,
  sendMessageSchema,
  updateMessageSchema,
  getMessagesQuerySchema,
  getConversationsQuerySchema,
} from './messages.validation';
import * as controller from './messages.controller';

const router = Router();

router.use(authMiddleware);

router.post(
  '/conversations',
  validate(createConversationSchema),
  controller.createConversationHandler
);
router.get(
  '/conversations',
  validate(getConversationsQuerySchema),
  controller.getConversationsHandler
);
router.get('/conversations/:id', controller.getConversationHandler);
router.post('/conversations/:id/participants', controller.addParticipantsHandler);
router.post('/conversations/:id/leave', controller.leaveConversationHandler);

router.post('/messages', validate(sendMessageSchema), controller.sendMessageHandler);
router.get(
  '/conversations/:id/messages',
  validate(getMessagesQuerySchema),
  controller.getMessagesHandler
);
router.patch('/messages/:id', validate(updateMessageSchema), controller.updateMessageHandler);
router.delete('/messages/:id', controller.deleteMessageHandler);

export default router;