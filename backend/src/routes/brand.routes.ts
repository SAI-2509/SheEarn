import { Router } from 'express';
import * as brand from '../controllers/brandController';
import * as application from '../controllers/applicationController';
import { requireAuth, requireRole } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/http';

const router = Router();

router.use(requireAuth, requireRole('BRAND'));

router.get('/profile', asyncHandler(brand.getBrandProfile));
router.put('/profile', validate(brand.updateBrandSchema), asyncHandler(brand.updateBrandProfile));
router.get('/dashboard', asyncHandler(brand.getBrandDashboard));

router.get('/campaigns', asyncHandler(brand.listBrandCampaigns));
router.post('/campaigns', validate(brand.campaignSchema), asyncHandler(brand.createCampaign));
router.get('/campaigns/:id', asyncHandler(brand.getBrandCampaign));
router.patch('/campaigns/:id/status', asyncHandler(brand.updateCampaignStatus));

router.get('/applications', asyncHandler(brand.listBrandApplications));
router.patch(
  '/applications/:id/review',
  validate(application.reviewSchema),
  asyncHandler(application.reviewApplication)
);
router.post(
  '/applications/:id/approve-content',
  validate(application.approveContentSchema),
  asyncHandler(application.approveContent)
);

router.get('/creators', asyncHandler(brand.discoverCreators));

export default router;
