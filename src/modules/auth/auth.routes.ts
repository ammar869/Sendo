import { Router } from 'express';
import { validate } from '../../core/middleware/validate';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import { signupSchema, loginSchema } from './auth.validation';
import * as controller from './auth.controller';

const router = Router();

router.post('/signup', validate(signupSchema), controller.signupHandler);
router.post('/login', validate(loginSchema), controller.loginHandler);
router.post('/logout', authMiddleware, controller.logoutHandler);
router.get('/me', authMiddleware, controller.meHandler);

export default router;
