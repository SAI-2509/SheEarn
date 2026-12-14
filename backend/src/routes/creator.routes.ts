import { Router } from 'express';
import * as creator from '../controllers/creatorController';
import * as affiliate from '../controllers/affiliateController';
import { requireAuth, requireRole } from '../middleware/auth';
import { validate } from '../middleware/validate';
import { asyncHandler } from '../utils/http';

const router = Router();

// Public: a creator's portfolio can be shared with a brand as a plain link.
router.get('/:id/portfolio', asyncHandler(creator.getPublicPortfolio));

router.use(requireAuth, requireRole('CREATOR'));

router.post('/onboarding', validate(creator.onboardingSchema), asyncHandler(creator.completeOnboarding));
router.get('/profile', asyncHandler(creator.getProfile));
router.put('/profile', validate(creator.updateProfileSchema), asyncHandler(creator.updateProfile));
router.post('/portfolio', validate(creator.portfolioItemSchema), asyncHandler(creator.addPortfolioItem));
router.put(
  '/portfolio/:itemId',
  validate(creator.portfolioItemSchema),
  asyncHandler(creator.updatePortfolioItem)
);
router.delete('/portfolio/:itemId', asyncHandler(creator.removePortfolioItem));

router.get('/dashboard', asyncHandler(creator.getDashboard));
router.get('/opportunities', asyncHandler(creator.getOpportunities));
router.get('/applications', asyncHandler(creator.getApplications));
router.get('/earnings', asyncHandler(creator.getEarnings));
router.get('/performance', asyncHandler(creator.getPerformance));
router.get('/portfolio', asyncHandler(creator.getMyPortfolio));

router.get('/affiliate', asyncHandler(affiliate.listMyLinks));
router.post('/affiliate', validate(affiliate.generateLinkSchema), asyncHandler(affiliate.generateLink));
router.post(
  '/affiliate/simulate',
  validate(affiliate.simulateSchema),
  asyncHandler(affiliate.simulateConversion)
);

export default router;
