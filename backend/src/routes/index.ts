import { Router } from 'express';
import rateLimit from 'express-rate-limit';

import authRoutes from './auth.routes';
import creatorRoutes from './creator.routes';
import brandRoutes from './brand.routes';

import * as campaign from '../controllers/campaignController';
import * as application from '../controllers/applicationController';
import * as learning from '../controllers/learningController';
import * as notification from '../controllers/notificationController';
import * as admin from '../controllers/adminController';
import * as ai from '../controllers/aiController';
import * as affiliate from '../controllers/affiliateController';
import * as uploadCtrl from '../controllers/uploadController';

import { requireAuth, requireRole, optionalAuth } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { upload } from '../middleware/upload';
import { asyncHandler } from '../utils/http';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    data: { status: 'ok', service: 'sheearn-api', time: new Date().toISOString() },
  });
});

router.use('/auth', authRoutes);
router.use('/creators', creatorRoutes);
router.use('/brands', brandRoutes);

/* ------------------------------ Campaigns ------------------------------ */
router.get('/campaigns/facets', asyncHandler(campaign.getCampaignFacets));
router.get(
  '/campaigns',
  optionalAuth,
  validate(campaign.listCampaignsQuery, 'query'),
  asyncHandler(campaign.listCampaigns)
);
router.get('/campaigns/:id', optionalAuth, asyncHandler(campaign.getCampaign));
router.post(
  '/campaigns/:id/apply',
  requireAuth,
  requireRole('CREATOR'),
  validate(application.applySchema),
  asyncHandler(application.applyToCampaign)
);

/* ----------------------------- Applications ---------------------------- */
router.get('/applications/:id', requireAuth, asyncHandler(application.getApplicationById));
router.post(
  '/applications/:id/submit',
  requireAuth,
  requireRole('CREATOR'),
  validate(application.submitContentSchema),
  asyncHandler(application.submitContent)
);

/* ------------------------------- Uploads ------------------------------- */
router.post(
  '/uploads',
  requireAuth,
  upload.single('file'),
  asyncHandler(uploadCtrl.uploadFile)
);

/* ------------------------------ Affiliate ------------------------------ */
// Merchant webhook. Public by design; a production build verifies a signature here.
router.post(
  '/affiliate/webhook',
  validate(affiliate.webhookSchema),
  asyncHandler(affiliate.conversionWebhook)
);

/* ------------------------------- Learning ------------------------------ */
router.get('/learning/courses', optionalAuth, asyncHandler(learning.listCourses));
router.get('/learning/courses/:idOrSlug', optionalAuth, asyncHandler(learning.getCourse));
router.post(
  '/learning/courses/:id/complete-lesson',
  requireAuth,
  requireRole('CREATOR'),
  validate(learning.completeLessonSchema),
  asyncHandler(learning.completeLesson)
);
router.get('/learning/progress', requireAuth, requireRole('CREATOR'), asyncHandler(learning.myProgress));

/* ----------------------------- Notifications --------------------------- */
router.get('/notifications', requireAuth, asyncHandler(notification.listNotifications));
router.patch('/notifications/read-all', requireAuth, asyncHandler(notification.markAllRead));
router.patch('/notifications/:id/read', requireAuth, asyncHandler(notification.markRead));

/* --------------------------------- AI ---------------------------------- */
// AI calls are metered separately - they cost money per request.
const aiLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: { code: 'RATE_LIMITED', message: 'You are using AI features quickly. Please wait a moment.' },
  },
});

router.get('/ai/status', asyncHandler(ai.aiStatus));
router.post(
  '/ai/creator-coach',
  requireAuth,
  requireRole('CREATOR'),
  aiLimiter,
  validate(ai.coachSchema),
  asyncHandler(ai.creatorCoach)
);
router.post(
  '/ai/content-ideas',
  requireAuth,
  aiLimiter,
  validate(ai.contentIdeaSchema),
  asyncHandler(ai.contentIdeas)
);
router.post(
  '/ai/campaign-match',
  requireAuth,
  requireRole('CREATOR'),
  aiLimiter,
  asyncHandler(ai.campaignMatch)
);
router.post(
  '/ai/brand-assistant',
  requireAuth,
  requireRole('BRAND'),
  aiLimiter,
  validate(ai.brandAssistantInputSchema),
  asyncHandler(ai.brandAssistant)
);

/* -------------------------------- Admin -------------------------------- */
router.use('/admin', requireAuth, requireRole('ADMIN'));
router.get('/admin/stats', asyncHandler(admin.getStats));
router.get('/admin/users', asyncHandler(admin.listUsers));
router.get('/admin/campaigns', asyncHandler(admin.listAdminCampaigns));
router.get('/admin/transactions', asyncHandler(admin.listTransactions));
router.patch('/admin/verify/:id', validate(admin.verifySchema), asyncHandler(admin.setVerification));

export default router;
