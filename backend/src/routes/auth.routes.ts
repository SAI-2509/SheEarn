import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import * as auth from '../controllers/authController';
import { validate } from '../middleware/validate';
import { requireAuth } from '../middleware/auth';
import { asyncHandler } from '../utils/http';

const router = Router();

// Credential endpoints get a tighter limit than the rest of the API.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'Too many attempts. Please try again in a few minutes.' },
  },
});

router.post('/register', authLimiter, validate(auth.registerSchema), asyncHandler(auth.register));
router.post('/login', authLimiter, validate(auth.loginSchema), asyncHandler(auth.login));
router.post('/logout', asyncHandler(auth.logout));
router.get('/me', requireAuth, asyncHandler(auth.me));
// Shared by every role for name, location and profile photo.
router.put(
  '/profile',
  requireAuth,
  validate(auth.updateAccountSchema),
  asyncHandler(auth.updateAccount)
);

export default router;
