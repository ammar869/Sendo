import { Router } from 'express';
import { validate } from '../../core/middleware/validate';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import { updateProfileSchema } from './users.validation';
import * as controller from './users.controller';

const router = Router();

router.get('/me', authMiddleware, controller.getMeHandler);
router.patch('/me', authMiddleware, validate(updateProfileSchema), controller.updateMeHandler);
router.get('/:id', authMiddleware, controller.getPublicProfileHandler);

export default router;
