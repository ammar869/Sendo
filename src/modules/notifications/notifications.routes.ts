import { Router } from 'express';
import { validate } from '../../core/middleware/validate';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import {
  createNotificationSchema,
  updateNotificationPreferencesSchema,
  getNotificationsQuerySchema,
} from './notifications.validation';
import * as controller from './notifications.controller';

const router = Router();

router.use(authMiddleware);

router.post('/', validate(createNotificationSchema), controller.createNotificationHandler);
router.get('/', validate(getNotificationsQuerySchema), controller.getNotificationsHandler);
router.get('/unread-count', controller.getUnreadCountHandler);
router.patch('/:id/read', controller.markAsReadHandler);
router.post('/read-all', controller.markAllAsReadHandler);
router.delete('/:id', controller.deleteNotificationHandler);

router.get('/preferences', controller.getPreferencesHandler);
router.patch('/preferences', validate(updateNotificationPreferencesSchema), controller.updatePreferencesHandler);

export default router;