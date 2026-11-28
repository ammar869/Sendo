import { Router } from 'express';
import { validate } from '../../core/middleware/validate';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import { registerDeviceSchema, updateDeviceSchema } from './devices.validation';
import * as controller from './devices.controller';

const router = Router();

router.use(authMiddleware);

router.post('/', validate(registerDeviceSchema), controller.registerDeviceHandler);
router.get('/', controller.getDevicesHandler);
router.patch('/:id', validate(updateDeviceSchema), controller.updateDeviceHandler);
router.post('/:id/deactivate', controller.deactivateDeviceHandler);
router.delete('/:id', controller.deleteDeviceHandler);

export default router;