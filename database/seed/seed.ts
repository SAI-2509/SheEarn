/**
 * Seeds MongoDB with the SheEarn demo dataset.
 *
 *   npm run seed            (from /backend)
 *
 * Every document is written with `isDemo: true`, and every payout is written
 * with `simulated: true`, so the application can label demo data honestly.
 *
 * Running this wipes the collections it manages.
 */
import mongoose from 'mongoose';
import { connectDatabase, disconnectDatabase } from '../../backend/src/config/database';
import { env } from '../../backend/src/config/env';
import { User, hashPassword, IUser } from '../../backend/src/models/User';
import { CreatorProfile, ICreatorProfile } from '../../backend/src/models/CreatorProfile';
import { Brand, IBrand } from '../../backend/src/models/Brand';
import { Campaign } from '../../backend/src/models/Campaign';
import { Application } from '../../backend/src/models/Application';
import { AffiliateLink } from '../../backend/src/models/AffiliateLink';
import { Transaction } from '../../backend/src/models/Transaction';
import { LearningCourse } from '../../backend/src/models/LearningCourse';
import { CreatorProgress } from '../../backend/src/models/CreatorProgress';
import { ContentPerformance } from '../../backend/src/models/ContentPerformance';
import { Notification } from '../../backend/src/models/Notification';
import { computeCreatorScore } from '../../backend/src/services/creatorScore';
import { DEMO_PASSWORD, brands, creators, campaigns } from './data';
import { creatorPortfolios } from './portfolios';
import { courses } from './courses';

const daysFromNow = (n: number) => new Date(Date.now() + n * 24 * 60 * 60 * 1000);
const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

async function wipe() {
  await Promise.all([
    User.deleteMany({}),
    CreatorProfile.deleteMany({}),
    Brand.deleteMany({}),
    Campaign.deleteMany({}),
    Application.deleteMany({}),
    AffiliateLink.deleteMany({}),
    Transaction.deleteMany({}),
    LearningCourse.deleteMany({}),
    CreatorProgress.deleteMany({}),
    ContentPerformance.deleteMany({}),
    Notification.deleteMany({}),
  ]);
}

/**
 * Writes the full demo dataset. Assumes a database connection is already open.
 * Exported so the dev server can seed its in-memory database on first boot.
 */
export async function runSeed() {
  console.log('\n  Seeding SheEarn demo data...\n');

  if (env.isProd) {
    throw new Error('Refusing to run the seed script against a production environment.');
  }

  await wipe();
  const passwordHash = await hashPassword(DEMO_PASSWORD);

  /* ------------------------------- Admin ------------------------------- */
  await User.create({
    name: 'SheEarn Admin',
    email: 'admin@sheearn.demo',
    passwordHash,
    role: 'ADMIN',
    location: 'Bengaluru, Karnataka',
    onboardingComplete: true,
    isDemo: true,
  });

  /* ------------------------------- Brands ------------------------------ */
  const brandDocs: { user: IUser; brand: IBrand }[] = [];
  for (const b of brands) {
    const user = await User.create({
      name: b.name,
      email: b.email,
      passwordHash,
      role: 'BRAND',
      location: b.location,
      onboardingComplete: true,
      isDemo: true,
    });
    const brand = await Brand.create({
      userId: user._id,
      companyName: b.companyName,
      description: b.description,
      website: b.website,
      industry: b.industry,
      location: b.location,
      verified: b.verified,
      isDemo: true,
    });
    brandDocs.push({ user, brand });
  }
  console.log(`  ${brandDocs.length} brands`);

  /* ------------------------------ Creators ----------------------------- */
  const creatorDocs: { user: IUser; profile: ICreatorProfile; source: (typeof creators)[number] }[] = [];
  for (const c of creators) {
    const user = await User.create({
      name: c.name,
      email: c.email,
      passwordHash,
      role: 'CREATOR',
      location: c.location,
      onboardingComplete: true,
      isDemo: true,
    });
    const profile = await CreatorProfile.create({
      userId: user._id,
      bio: c.bio,
      skills: c.skills,
      categories: c.categories,
      experienceLevel: c.experienceLevel,
      goal: c.goal,
      followers: c.followers,
      hoursPerWeek: c.hoursPerWeek,
      socialLinks: c.socialLinks,
      rating: c.rating,
      ratingCount: c.ratingCount,
      campaignsCompleted: c.campaignsCompleted,
      onTimeDeliveries: c.onTimeDeliveries,
      totalEarnings: c.totalEarnings,
      totalSalesGenerated: c.totalSalesGenerated,
      verified: c.verified,
      isDemo: true,
    });
    creatorDocs.push({ user, profile, source: c });
  }
  console.log(`  ${creatorDocs.length} creators`);

  const byEmail = (email: string) => {
    const found = creatorDocs.find((c) => c.user.email === email);
    if (!found) throw new Error(`Seed creator not found: ${email}`);
    return found;
  };

  const priya = byEmail('priya@sheearn.demo');
  const ananya = byEmail('ananya@sheearn.demo');
  const meera = byEmail('meera@sheearn.demo');
  const fatima = byEmail('fatima@sheearn.demo');
  const sneha = byEmail('sneha@sheearn.demo');
  const ritu = byEmail('ritu@sheearn.demo');
  const kavya = byEmail('kavya@sheearn.demo');
  const nisha = byEmail('nisha@sheearn.demo');
  const aarti = byEmail('aarti@sheearn.demo');
  const lakshmi = byEmail('lakshmi@sheearn.demo');

  /* ------------------------------ Courses ------------------------------ */
  const courseDocs = await LearningCourse.insertMany(
    courses.map((c) => ({
      ...c,
      durationMinutes: c.modules.reduce((sum, m) => sum + m.durationMinutes, 0),
      enrolledCount: 40 + Math.floor(Math.random() * 200),
      isDemo: true,
    }))
  );
  console.log(`  ${courseDocs.length} courses`);

  /* ----------------------------- Campaigns ----------------------------- */
  const openCampaigns = [];
  for (const c of campaigns) {
    const { brand, inDays, ...rest } = c;
    const campaign = await Campaign.create({
      ...rest,
      brandId: brandDocs[brand].brand._id,
      deadline: daysFromNow(inDays),
      status: 'OPEN',
      remote: true,
      isDemo: true,
    });
    openCampaigns.push(campaign);
  }

  // Past work, kept out of discovery (status COMPLETED) so the creators'
  // completed-campaign counts and earnings are backed by real records.
  const history = [
    {
      brand: 0,
      title: 'Diwali gift set unboxing reel',
      productName: 'GlowHer Festive Gift Box',
      category: 'Beauty & Skincare',
      description: 'A short unboxing reel for our Diwali gift set, shot in warm evening light.',
      deliverables: ['1 vertical reel, 30 seconds'],
      requiredSkills: ['Video Editing', 'Content Creation'],
      budget: 2000,
      paymentType: 'FIXED_PLUS_AFFILIATE' as const,
      affiliateCommission: 8,
      completedDaysAgo: 62,
    },
    {
      brand: 1,
      title: 'Winter collection styling reel',
      productName: 'Thread & Roots Winter Edit',
      category: 'Fashion',
      description: 'Three ways to style one handloom shawl, shot as a single reel.',
      deliverables: ['1 vertical reel, 40 seconds', '4 stills'],
      requiredSkills: ['Video Editing', 'Content Creation', 'Social Media'],
      budget: 2500,
      paymentType: 'FIXED_PLUS_AFFILIATE' as const,
      affiliateCommission: 12,
      completedDaysAgo: 38,
    },
    {
      brand: 2,
      title: 'Poha kit morning routine video',
      productName: 'Masala Mornings Poha Kit',
      category: 'Food & Beverage',
      description: 'A quick morning routine video featuring the poha kit.',
      deliverables: ['1 vertical reel, 30 seconds'],
      requiredSkills: ['Video Editing', 'Content Creation'],
      budget: 1500,
      paymentType: 'PERFORMANCE' as const,
      affiliateCommission: 0,
      completedDaysAgo: 20,
    },
  ];

  const pastCampaigns = [];
  for (const h of history) {
    const { brand, completedDaysAgo, ...rest } = h;
    pastCampaigns.push(
      await Campaign.create({
        ...rest,
        brandId: brandDocs[brand].brand._id,
        targetAudience: 'Existing customers and warm audiences',
        difficulty: 'Beginner',
        beginnerFriendly: true,
        remote: true,
        slots: 1,
        deadline: daysAgo(completedDaysAgo),
        status: 'COMPLETED',
        selectedCreators: [priya.profile._id],
        applicationCount: 1,
        isDemo: true,
      })
    );
  }
  console.log(`  ${openCampaigns.length} open opportunities, ${pastCampaigns.length} completed campaigns`);

  /* ---------------------------- Applications --------------------------- */
  type AppSpec = {
    creator: (typeof creatorDocs)[number];
    campaign: (typeof openCampaigns)[number];
    status: string;
    proposal: string;
    contentUrl?: string;
    rating?: number;
    daysAgo: number;
    agreedAmount?: number;
  };

  const applicationSpecs: AppSpec[] = [
    // --- Campaign 0: GlowHer serum reel. The brand-review demo happens here. ---
    {
      creator: priya,
      campaign: openCampaigns[0],
      status: 'APPROVED',
      proposal:
        'My idea is a "getting ready with a 9am class" reel - the serum goes on in the middle of a rushed routine rather than being the whole video. I would end on the four-week line spoken plainly, not on screen text. I can deliver in 5 days and I will send raw files.',
      daysAgo: 4,
      agreedAmount: 2000,
    },
    {
      creator: ananya,
      campaign: openCampaigns[0],
      status: 'SHORTLISTED',
      proposal:
        'I would shoot it as a split screen - the same girl on day 1 and day 28, doing the identical routine. Simple to follow and it makes the four-week point without saying it. This would be my third paid project.',
      daysAgo: 5,
    },
    {
      creator: kavya,
      campaign: openCampaigns[0],
      status: 'PENDING',
      proposal:
        'I would like to shoot this as a slow, quiet morning reel with a lot of natural texture - water, glass, skin - rather than a fast cutting style. I can also give you the stills from the same shoot so it all matches.',
      daysAgo: 2,
    },
    {
      creator: sneha,
      campaign: openCampaigns[0],
      status: 'PENDING',
      proposal:
        'I have not done a paid project yet but I have finished the reels course here and made three practice reels for products I own. My idea is to open on the dropper close-up with the sound turned up, then cut to the routine.',
      daysAgo: 1,
    },
    {
      creator: ritu,
      campaign: openCampaigns[0],
      status: 'PENDING',
      proposal:
        'Hook: "Nobody tells you a vitamin C serum takes a month." Then the routine, then an honest line about the fragrance-free part, which genuinely matters to people with reactive skin. I would push the affiliate link in my stories too.',
      daysAgo: 3,
    },
    {
      creator: nisha,
      campaign: openCampaigns[0],
      status: 'REJECTED',
      proposal:
        'I could do the voiceover for this reel in Hindi or English if you want a version for a wider audience.',
      daysAgo: 6,
    },

    // --- Other open campaigns ---
    {
      creator: meera,
      campaign: openCampaigns[2],
      status: 'APPROVED',
      proposal:
        'I have shot handloom before and the thing most people get wrong is flattening the texture with a ring light. I would shoot entirely in window light in the late afternoon so the weave casts its own shadow. Happy to travel to Jaipur.',
      daysAgo: 6,
      agreedAmount: 8000,
    },
    {
      creator: kavya,
      campaign: openCampaigns[3],
      status: 'SUBMITTED',
      proposal:
        'I design and shoot, so I can make the carousels sit properly with your existing photography rather than fighting it. I would keep the type to two weights and let the fabric do the work.',
      daysAgo: 9,
      contentUrl: 'https://drive.example.com/threadandroots-carousels-kavya',
      agreedAmount: 1750,
    },
    {
      creator: ritu,
      campaign: openCampaigns[4],
      status: 'APPROVED',
      proposal:
        'I would pick the puttu kit and film it on a genuinely rushed Tuesday morning, with my kid asking for breakfast in the background. The under-ten-minutes claim lands harder when the kitchen is not staged.',
      daysAgo: 5,
      agreedAmount: 625,
    },
    {
      creator: aarti,
      campaign: openCampaigns[4],
      status: 'PENDING',
      proposal:
        'I would shoot the upma kit as a "what I make when I have twenty minutes and no plan" video. I have a good south-facing kitchen window which is ideal for morning food shots.',
      daysAgo: 2,
    },
    {
      creator: ritu,
      campaign: openCampaigns[5],
      status: 'APPROVED',
      proposal:
        'Commission-only suits me - I already post food content twice a week and I would rather earn on results. I can commit to two posts a month comfortably.',
      daysAgo: 12,
    },
    {
      creator: nisha,
      campaign: openCampaigns[6],
      status: 'APPROVED',
      proposal:
        'I record Hindi voiceover from a treated corner at home and I can turn around all six scripts within a week. Warm and conversational is the register I am most comfortable in.',
      daysAgo: 7,
      agreedAmount: 4200,
    },
    {
      creator: lakshmi,
      campaign: openCampaigns[7],
      status: 'PENDING',
      proposal:
        'I illustrate and I am learning animation through the courses here. Flat illustration is exactly the style I work in, and having a script and storyboard would make this a good first animation project for me.',
      daysAgo: 1,
    },
    {
      creator: sneha,
      campaign: openCampaigns[7],
      status: 'SHORTLISTED',
      proposal:
        'I have done three practice explainer animations for my course work. I would keep it to four scenes so the pacing does not rush the middle, and deliver both aspect ratios.',
      daysAgo: 4,
    },
    {
      creator: aarti,
      campaign: openCampaigns[8],
      status: 'APPROVED',
      proposal:
        'I have about two years of home and kitchen footage, including a lot of refill and decanting clips I shot for my own posts. I filmed all of it myself. Happy to send a folder for you to pick from.',
      daysAgo: 8,
      agreedAmount: 1500,
    },
    {
      creator: aarti,
      campaign: openCampaigns[9],
      status: 'SUBMITTED',
      proposal:
        'I would explain the water monitor through the bill rather than the technology - open on last month\'s water bill, then show what the monitor found. My audience is mostly homeowners in their thirties and forties.',
      daysAgo: 10,
      contentUrl: 'https://youtube.example.com/watch?v=nivaan-flow-aarti',
      agreedAmount: 1500,
    },
    {
      creator: fatima,
      campaign: openCampaigns[1],
      status: 'PENDING',
      proposal:
        'I write, I do not post - so I would deliver the written summary and the scripts for your three updates, and you could pair me with a creator who shoots. I have written honest-review copy for two wellness brands.',
      daysAgo: 3,
    },
    {
      creator: meera,
      campaign: openCampaigns[1],
      status: 'PENDING',
      proposal:
        'Three weeks is long enough to show something real. I would shoot the updates at the same time of day in the same spot so the comparison is genuine rather than lighting.',
      daysAgo: 4,
    },
  ];

  const applicationDocs = [];
  for (const spec of applicationSpecs) {
    const app = await Application.create({
      campaignId: spec.campaign._id,
      creatorId: spec.creator.profile._id,
      proposal: spec.proposal,
      status: spec.status,
      agreedAmount: spec.agreedAmount,
      submittedAt: daysAgo(spec.daysAgo),
      reviewedAt: spec.status === 'PENDING' ? undefined : daysAgo(Math.max(0, spec.daysAgo - 1)),
      submission: spec.contentUrl
        ? { contentUrl: spec.contentUrl, submittedAt: daysAgo(Math.max(0, spec.daysAgo - 2)) }
        : undefined,
      isDemo: true,
    });
    applicationDocs.push(app);
  }

  // Completed history: Priya delivered all three past campaigns.
  const pastApplications = [];
  for (let i = 0; i < pastCampaigns.length; i++) {
    const c = pastCampaigns[i];
    pastApplications.push(
      await Application.create({
        campaignId: c._id,
        creatorId: priya.profile._id,
        proposal: 'Delivered as briefed, on time, with raw files included.',
        status: 'CONTENT_APPROVED',
        rating: [5, 5, 4][i],
        agreedAmount: c.budget,
        submittedAt: history[i] ? daysAgo(history[i].completedDaysAgo + 6) : daysAgo(60),
        reviewedAt: daysAgo(history[i].completedDaysAgo),
        submission: {
          contentUrl: `https://instagram.example.com/reel/sheearn-demo-${i + 1}`,
          creativeConcept: 'Shot in natural light, delivered with raw footage.',
          submittedAt: daysAgo(history[i].completedDaysAgo + 2),
        },
        brandFeedback: [
          'Exactly what we asked for and delivered two days early. We used it as our main festive advertisement.',
          'Lovely handling of the fabric. We will be booking her again for the spring collection.',
          'Good work. We would have liked one more alternate cut, but the main video performed well.',
        ][i],
        isDemo: true,
      })
    );
  }

  // Keep the denormalised counter honest.
  for (const campaign of [...openCampaigns, ...pastCampaigns]) {
    const count = await Application.countDocuments({ campaignId: campaign._id });
    const approved = await Application.find({
      campaignId: campaign._id,
      status: { $in: ['APPROVED', 'SUBMITTED', 'CONTENT_APPROVED'] },
    }).distinct('creatorId');
    campaign.applicationCount = count;
    campaign.selectedCreators = approved;
    // A campaign only leaves discovery once every slot is filled.
    if (approved.length >= campaign.slots && campaign.status === 'OPEN') {
      campaign.status = 'IN_PROGRESS';
    }
    await campaign.save();
  }
  console.log(`  ${applicationDocs.length + pastApplications.length} applications`);

  /* --------------------------- Affiliate links -------------------------- */
  const affiliateSpecs = [
    {
      creator: priya,
      campaign: pastCampaigns[0],
      code: 'PRIYA82',
      clicks: 342,
      conversions: 28,
      revenue: 28000,
      rate: 8,
      commission: 2240,
    },
    {
      creator: priya,
      campaign: pastCampaigns[1],
      code: 'PRIYA47',
      clicks: 118,
      conversions: 9,
      revenue: 8000,
      rate: 12,
      commission: 960,
    },
    {
      creator: ritu,
      campaign: openCampaigns[5],
      code: 'RITU19',
      clicks: 806,
      conversions: 61,
      revenue: 64000,
      rate: 15,
      commission: 9600,
    },
    {
      creator: aarti,
      campaign: openCampaigns[9],
      code: 'AARTI30',
      clicks: 412,
      conversions: 22,
      revenue: 44000,
      rate: 10,
      commission: 4400,
    },
    {
      creator: meera,
      campaign: openCampaigns[2],
      code: 'MEERA55',
      clicks: 289,
      conversions: 17,
      revenue: 78000,
      rate: 12,
      commission: 9360,
    },
  ];

  for (const a of affiliateSpecs) {
    await AffiliateLink.create({
      creatorId: a.creator.profile._id,
      campaignId: a.campaign._id,
      productName: a.campaign.productName,
      destinationUrl: `https://${a.campaign.productName.toLowerCase().replace(/[^a-z0-9]/g, '')}.example.com/product`,
      uniqueCode: a.code,
      clicks: a.clicks,
      conversions: a.conversions,
      revenueGenerated: a.revenue,
      commissionRate: a.rate,
      commissionEarned: a.commission,
      simulated: true,
      lastClickAt: daysAgo(1),
      isDemo: true,
    });
  }
  console.log(`  ${affiliateSpecs.length} affiliate links`);

  /* ---------------------------- Transactions ---------------------------- */
  const txSpecs: {
    creator: (typeof creatorDocs)[number];
    brandIndex?: number;
    campaign?: mongoose.Types.ObjectId;
    type: string;
    amount: number;
    description: string;
    daysAgo: number;
  }[] = [
    // Priya: 5,250 in UGC payments + 3,200 in commission = 8,450 total earnings.
    { creator: priya, brandIndex: 0, campaign: pastCampaigns[0]._id, type: 'UGC_PAYMENT', amount: 1800, description: 'Diwali gift set unboxing reel - content approved', daysAgo: 60 },
    { creator: priya, brandIndex: 1, campaign: pastCampaigns[1]._id, type: 'UGC_PAYMENT', amount: 2250, description: 'Winter collection styling reel - content approved', daysAgo: 36 },
    { creator: priya, brandIndex: 2, campaign: pastCampaigns[2]._id, type: 'UGC_PAYMENT', amount: 1200, description: 'Poha kit morning routine - content approved', daysAgo: 18 },
    { creator: priya, campaign: pastCampaigns[0]._id, type: 'AFFILIATE_COMMISSION', amount: 2240, description: '8% commission on GlowHer Festive Gift Box (Rs 28,000 in sales)', daysAgo: 30 },
    { creator: priya, campaign: pastCampaigns[1]._id, type: 'AFFILIATE_COMMISSION', amount: 960, description: '12% commission on Thread & Roots Winter Edit (Rs 8,000 in sales)', daysAgo: 12 },

    { creator: ritu, campaign: openCampaigns[5]._id, type: 'AFFILIATE_COMMISSION', amount: 9600, description: '15% commission on Masala Mornings subscriptions', daysAgo: 8 },
    { creator: ritu, brandIndex: 2, type: 'UGC_PAYMENT', amount: 3200, description: 'Earlier cook-along reels', daysAgo: 45 },

    { creator: aarti, campaign: openCampaigns[9]._id, type: 'AFFILIATE_COMMISSION', amount: 4400, description: '10% commission on Nivaan Flow Water Monitor', daysAgo: 6 },
    { creator: aarti, brandIndex: 4, type: 'LICENSING_PAYMENT', amount: 1500, description: 'Home footage licensing - 5 clips', daysAgo: 5 },
    { creator: aarti, brandIndex: 4, type: 'UGC_PAYMENT', amount: 42700, description: 'Previous home and wellness campaigns', daysAgo: 70 },

    { creator: meera, campaign: openCampaigns[2]._id, type: 'AFFILIATE_COMMISSION', amount: 9360, description: '12% commission on Thread & Roots handloom collection', daysAgo: 9 },
    { creator: meera, brandIndex: 1, type: 'UGC_PAYMENT', amount: 64840, description: 'Photography across 15 completed campaigns', daysAgo: 75 },

    { creator: fatima, brandIndex: 3, type: 'UGC_PAYMENT', amount: 21400, description: 'Copywriting across 6 completed campaigns', daysAgo: 50 },
    { creator: ananya, brandIndex: 1, type: 'UGC_PAYMENT', amount: 3200, description: 'Carousel design work - 2 campaigns', daysAgo: 33 },
    { creator: kavya, brandIndex: 1, type: 'UGC_PAYMENT', amount: 5600, description: 'Photography and design - 3 campaigns', daysAgo: 28 },
    { creator: nisha, brandIndex: 3, type: 'UGC_PAYMENT', amount: 2400, description: 'Voiceover work - 2 campaigns', daysAgo: 22 },
  ];

  for (const t of txSpecs) {
    await Transaction.create({
      creatorId: t.creator.profile._id,
      brandId: t.brandIndex !== undefined ? brandDocs[t.brandIndex].brand._id : undefined,
      campaignId: t.campaign,
      type: t.type,
      amount: t.amount,
      status: 'PAID',
      description: t.description,
      simulated: true,
      isDemo: true,
      createdAt: daysAgo(t.daysAgo),
    });
  }

  // Platform fees - the platform's own revenue line, 10% of each UGC payout.
  for (const t of txSpecs.filter((t) => t.type === 'UGC_PAYMENT')) {
    await Transaction.create({
      brandId: t.brandIndex !== undefined ? brandDocs[t.brandIndex].brand._id : undefined,
      campaignId: t.campaign,
      type: 'PLATFORM_FEE',
      amount: Math.round(t.amount * 0.1),
      status: 'PAID',
      description: `Platform fee (10%) - ${t.description}`,
      simulated: true,
      isDemo: true,
      createdAt: daysAgo(t.daysAgo),
    });
  }
  console.log(`  ${txSpecs.length} creator transactions + platform fees`);

  /* -------------------------- Content performance ------------------------ */
  const performanceSpecs = [
    {
      creator: priya,
      campaign: pastCampaigns[0],
      application: pastApplications[0],
      title: 'GlowHer festive gift box reel',
      views: 12430,
      clicks: 342,
      engagement: 1876,
      conversions: 28,
      revenue: 28000,
      affiliateEarnings: 2240,
      rating: 5,
      daysAgo: 60,
    },
    {
      creator: priya,
      campaign: pastCampaigns[1],
      application: pastApplications[1],
      title: 'Thread & Roots winter styling reel',
      views: 5820,
      clicks: 118,
      engagement: 743,
      conversions: 9,
      revenue: 8000,
      affiliateEarnings: 960,
      rating: 5,
      daysAgo: 36,
    },
    {
      creator: priya,
      campaign: pastCampaigns[2],
      application: pastApplications[2],
      title: 'Masala Mornings poha routine',
      views: 3140,
      clicks: 96,
      engagement: 412,
      conversions: 7,
      revenue: 6500,
      affiliateEarnings: 0,
      rating: 4,
      daysAgo: 18,
    },
  ];

  for (const p of performanceSpecs) {
    await ContentPerformance.create({
      creatorId: p.creator.profile._id,
      campaignId: p.campaign._id,
      applicationId: p.application._id,
      title: p.title,
      contentUrl: p.application.submission?.contentUrl,
      views: p.views,
      clicks: p.clicks,
      engagement: p.engagement,
      conversions: p.conversions,
      revenue: p.revenue,
      affiliateEarnings: p.affiliateEarnings,
      contentRating: p.rating,
      publishedAt: daysAgo(p.daysAgo),
      simulated: true,
      isDemo: true,
    });
  }

  /* ---------------------------- Portfolio items -------------------------- */
  priya.profile.portfolioItems.push(
    {
      kind: 'CAMPAIGN',
      skills: ['Video Editing', 'Content Creation'],
      images: [],
      category: 'Beauty & Skincare',
      title: 'GlowHer festive gift box reel',
      description: 'Warm evening unboxing, shot on a phone in a single take with cutaways.',
      mediaUrl: 'https://instagram.example.com/reel/sheearn-demo-1',
      mediaType: 'link',
      campaignId: pastCampaigns[0]._id,
      brandName: 'GlowHer Skincare',
      metrics: { views: 12430, conversions: 28, revenue: 28000 },
      createdAt: daysAgo(60),
    },
    {
      kind: 'CAMPAIGN',
      skills: ['Video Editing', 'Social Media'],
      images: [],
      category: 'Fashion',
      title: 'Thread & Roots winter styling reel',
      description: 'Three ways to style one handloom shawl.',
      mediaUrl: 'https://instagram.example.com/reel/sheearn-demo-2',
      mediaType: 'link',
      campaignId: pastCampaigns[1]._id,
      brandName: 'Thread & Roots',
      metrics: { views: 5820, conversions: 9, revenue: 8000 },
      createdAt: daysAgo(36),
    },
    {
      kind: 'CAMPAIGN',
      skills: ['Video Editing', 'Content Creation'],
      images: [],
      category: 'Food & Beverage',
      title: 'Masala Mornings poha routine',
      description: 'A real Tuesday morning, timer visible start and end.',
      mediaUrl: 'https://instagram.example.com/reel/sheearn-demo-3',
      mediaType: 'link',
      campaignId: pastCampaigns[2]._id,
      brandName: 'Masala Mornings',
      metrics: { views: 3140, conversions: 7, revenue: 6500 },
      createdAt: daysAgo(18),
    }
  );
  await priya.profile.save();

  // Everyone else's portfolio is work they did before joining SheEarn.
  for (const { user, profile } of creatorDocs) {
    const items = creatorPortfolios[user.email];
    if (!items?.length) continue;
    for (const item of items) {
      profile.portfolioItems.push({
        ...item,
        kind: 'PROOF_OF_WORK',
        skills: item.skills ?? [],
        images: [],
        createdAt: daysAgo(60 + Math.floor(Math.random() * 300)),
        completedAt: daysAgo(60 + Math.floor(Math.random() * 300)),
      });
    }
    await profile.save();
  }

  /* ------------------------------ Progress ------------------------------ */
  const progressSpecs = [
    { creator: priya, course: 0, completed: 'all' },
    { creator: priya, course: 3, completed: 'all' },
    { creator: priya, course: 1, completed: 2 },
    { creator: sneha, course: 1, completed: 'all' },
    { creator: sneha, course: 4, completed: 'all' },
    { creator: sneha, course: 0, completed: 2 },
    { creator: lakshmi, course: 4, completed: 1 },
    { creator: lakshmi, course: 3, completed: 2 },
    { creator: ananya, course: 3, completed: 'all' },
    { creator: ritu, course: 2, completed: 'all' },
    { creator: kavya, course: 5, completed: 1 },
    { creator: nisha, course: 4, completed: 2 },
  ] as const;

  for (const p of progressSpecs) {
    const course = courseDocs[p.course];
    const total = course.modules.length;
    const count = p.completed === 'all' ? total : Math.min(p.completed as number, total);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const moduleIds = (course.modules as any[]).slice(0, count).map((m) => m._id);

    await CreatorProgress.create({
      creatorId: p.creator.profile._id,
      courseId: course._id,
      completedLessons: moduleIds,
      progressPercentage: Math.round((count / total) * 100),
      completedAt: count === total ? daysAgo(Math.floor(Math.random() * 30) + 1) : undefined,
      startedAt: daysAgo(45),
    });
  }
  console.log(`  ${progressSpecs.length} course progress records`);

  /* --------------------------- Creator scores --------------------------- */
  for (const { profile } of creatorDocs) {
    const coursesCompleted = await CreatorProgress.countDocuments({
      creatorId: profile._id,
      progressPercentage: 100,
    });
    profile.creatorScore = computeCreatorScore(profile, coursesCompleted).total;
    await profile.save();
  }

  /* --------------------------- Notifications ---------------------------- */
  await Notification.insertMany([
    {
      userId: priya.user._id,
      type: 'APPLICATION_APPROVED',
      title: 'You got the opportunity',
      message: 'GlowHer Skincare selected you for the vitamin C serum reel. Time to create.',
      link: '/creator/applications',
      read: false,
      createdAt: daysAgo(3),
    },
    {
      userId: priya.user._id,
      type: 'AFFILIATE_SALE',
      title: 'You made a sale',
      message: 'Someone bought GlowHer Festive Gift Box through your link. You earned Rs 640.',
      link: '/creator/affiliate',
      read: false,
      createdAt: daysAgo(1),
    },
    {
      userId: priya.user._id,
      type: 'CONTENT_APPROVED',
      title: 'Your content was approved',
      message: 'Masala Mornings approved your poha routine video. Rs 1,200 has been added to your earnings.',
      link: '/creator/earnings',
      read: true,
      createdAt: daysAgo(18),
    },
    {
      userId: brandDocs[0].user._id,
      type: 'APPLICATION_RECEIVED',
      title: 'New application received',
      message: 'Kavya Reddy applied to "30-second product reel for our vitamin C serum".',
      link: `/brand/campaigns/${openCampaigns[0]._id}`,
      read: false,
      createdAt: daysAgo(2),
    },
    {
      userId: brandDocs[0].user._id,
      type: 'APPLICATION_RECEIVED',
      title: 'New application received',
      message: 'Sneha Patil applied to "30-second product reel for our vitamin C serum".',
      link: `/brand/campaigns/${openCampaigns[0]._id}`,
      read: false,
      createdAt: daysAgo(1),
    },
    {
      userId: sneha.user._id,
      type: 'COURSE_COMPLETED',
      title: 'You finished "UGC Content Creation"',
      message: 'New skill unlocked. It counts towards your creator score.',
      link: '/creator/learn',
      read: false,
      createdAt: daysAgo(4),
    },
  ]);

  /* ------------------------------ Summary ------------------------------- */
  console.log('\n  Demo accounts (password for all: ' + DEMO_PASSWORD + ')\n');
  console.log('    Creator  priya@sheearn.demo      established, has earnings and portfolio');
  console.log('    Creator  sneha@sheearn.demo      just starting, no earnings yet');
  console.log('    Creator  fatima@sheearn.demo     zero followers, still earning');
  console.log('    Brand    hello@glowher.demo    has an active campaign with applications');
  console.log('    Admin    admin@sheearn.demo      platform overview');
  console.log('\n  Seed complete.\n');
}

/** CLI entry point: `npm run seed` from /backend. */
if (require.main === module) {
  connectDatabase()
    .then(runSeed)
    .then(async () => {
      await disconnectDatabase();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('\n  Seed failed:', err);
      await disconnectDatabase().catch(() => undefined);
      process.exit(1);
    });
}
