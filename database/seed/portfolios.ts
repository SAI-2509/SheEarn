/**
 * Proof of Work entries seeded onto creator portfolios, keyed by account email.
 *
 * This is work done before joining SheEarn, which is why it is not tied to a
 * campaign record. Priya's portfolio is built from her actual completed
 * campaigns instead, in the seed script.
 */
export interface ProofOfWorkSeed {
  title: string;
  description: string;
  mediaUrl: string;
  mediaType: 'image' | 'video' | 'link';
  brandName?: string;
  skills?: string[];
  projectUrl?: string;
  repoUrl?: string;
  outcome?: string;
  category?: string;
}

export const creatorPortfolios: Record<string, ProofOfWorkSeed[]> = {
  'meera@sheearn.demo': [
    {
      title: 'Cold brew launch photography',
      description: '14 images for a Bengaluru coffee brand, shot entirely in window light over two mornings.',
      mediaUrl: 'https://portfolio.example.com/meera/cold-brew',
      mediaType: 'link',
      brandName: 'Third Wave Roasters',
      skills: ['Photography', 'Content Creation'],
      projectUrl: 'https://portfolio.example.com/meera/cold-brew',
      category: 'Food & Beverage',
      outcome:
        'Used across the launch campaign and the packaging refresh. The brand reported a 3x lift in add-to-cart on the product page.',
    },
    {
      title: 'Ceramic tableware catalogue',
      description: 'Full product catalogue, 40 SKUs, consistent lighting across three shoot days.',
      mediaUrl: 'https://portfolio.example.com/meera/ceramics',
      mediaType: 'link',
      brandName: 'Mitti Studio',
      skills: ['Photography', 'Graphic Design'],
      projectUrl: 'https://portfolio.example.com/meera/ceramics',
      category: 'Home & Living',
      outcome:
        'Delivered 40 SKUs in three days with a single lighting setup, so the catalogue is visually consistent end to end.',
    },
    {
      title: 'Skincare texture series',
      description: 'Macro texture shots used across packaging and paid social.',
      mediaUrl: 'https://portfolio.example.com/meera/textures',
      mediaType: 'link',
      brandName: 'Aloe & Co.',
      skills: ['Photography'],
      category: 'Beauty & Skincare',
      outcome:
        'Licensed for paid advertising for 12 months, and still running as their best-performing static creative.',
    },
  ],
  'aarti@sheearn.demo': [
    {
      title: 'Refill routine series',
      description: 'A six-part series on switching a kitchen to refillable cleaners.',
      mediaUrl: 'https://portfolio.example.com/aarti/refill-series',
      mediaType: 'link',
      brandName: 'Clean Slate Home',
      skills: ['Content Creation', 'Photography', 'Writing'],
      projectUrl: 'https://portfolio.example.com/aarti/refill-series',
      category: 'Sustainable Living',
      outcome: 'My most saved content: 4,100 saves and roughly 180 direct enquiries to the brand.',
    },
    {
      title: 'Wellness brand launch copy and film',
      description: 'Wrote and shot the launch film for a magnesium supplement brand.',
      mediaUrl: 'https://portfolio.example.com/aarti/launch-film',
      mediaType: 'link',
      brandName: 'Rooted Wellness',
      skills: ['Writing', 'Content Creation'],
      projectUrl: 'https://portfolio.example.com/aarti/launch-film',
      category: 'Health & Wellness',
      outcome: 'The launch film carried their first month of paid advertising and sold through the opening stock.',
    },
  ],
  'ritu@sheearn.demo': [
    {
      title: 'Local bakery social relaunch',
      description: 'Rebuilt the content calendar for a neighbourhood bakery over four months.',
      mediaUrl: 'https://portfolio.example.com/ritu/bakery',
      mediaType: 'link',
      brandName: 'Crumb & Co.',
      skills: ['Social Media', 'Marketing', 'Content Creation'],
      projectUrl: 'https://portfolio.example.com/ritu/bakery',
      category: 'Food & Beverage',
      outcome: 'Orders coming through Instagram roughly doubled over four months.',
    },
    {
      title: 'Affiliate content library',
      description: 'A running set of food and home posts built specifically to keep earning after posting.',
      mediaUrl: 'https://portfolio.example.com/ritu/affiliate-library',
      mediaType: 'link',
      skills: ['Social Media', 'Marketing'],
      category: 'Home & Living',
      outcome:
        '61 sales from 806 clicks across the library, most of it from posts more than two months old.',
    },
  ],
  'kavya@sheearn.demo': [
    {
      title: 'Flat-lay set for a jewellery label',
      description: 'Shot and designed the posts, so the photography and layout were planned together.',
      mediaUrl: 'https://portfolio.example.com/kavya/jewellery',
      mediaType: 'link',
      brandName: 'Silver Line',
      skills: ['Photography', 'Graphic Design'],
      projectUrl: 'https://portfolio.example.com/kavya/jewellery',
      category: 'Fashion',
      outcome: 'One shoot produced both the catalogue images and a month of social posts.',
    },
    {
      title: 'Festive campaign designs',
      description: 'Three carousels and a story set for a small clothing label.',
      mediaUrl: 'https://portfolio.example.com/kavya/festive',
      mediaType: 'link',
      brandName: 'Kora Label',
      skills: ['Graphic Design', 'Social Media'],
      category: 'Fashion',
      outcome: 'The carousel format became their template for every drop since.',
    },
  ],
  'ananya@sheearn.demo': [
    {
      title: 'Packaging illustration for a tea brand',
      description: 'Hand-drawn botanical illustrations across a six-flavour range.',
      mediaUrl: 'https://portfolio.example.com/ananya/tea-packaging',
      mediaType: 'link',
      brandName: 'Hill Leaf Tea',
      skills: ['Illustration', 'Graphic Design'],
      projectUrl: 'https://portfolio.example.com/ananya/tea-packaging',
      category: 'Food & Beverage',
      outcome: 'Six illustrations now printed across the full range and reused on their website.',
    },
    {
      title: 'Social template system',
      description: 'A reusable template set so a small team could post without a designer every time.',
      mediaUrl: 'https://portfolio.example.com/ananya/templates',
      mediaType: 'link',
      skills: ['Graphic Design'],
      category: 'Education',
      outcome: 'The team went from one post a week to four, with no designer involved.',
    },
  ],
  'fatima@sheearn.demo': [
    {
      title: 'Email sequence for an ed-tech launch',
      description: 'Five-email sequence written in plain Hindi and English.',
      mediaUrl: 'https://portfolio.example.com/fatima/email-sequence',
      mediaType: 'link',
      brandName: 'Padho Digital',
      skills: ['Writing', 'Marketing'],
      projectUrl: 'https://portfolio.example.com/fatima/email-sequence',
      category: 'Education',
      outcome: 'Open rate held above 40% across all five emails, roughly double their previous average.',
    },
    {
      title: 'Product copy for a wellness range',
      description: 'Wrote the full range of product descriptions, ingredient explanations and FAQs.',
      mediaUrl: 'https://portfolio.example.com/fatima/wellness-copy',
      mediaType: 'link',
      brandName: 'Rooted Wellness',
      skills: ['Writing'],
      category: 'Health & Wellness',
      outcome: 'Support tickets asking what is in the product dropped noticeably after the FAQs went live.',
    },
  ],
  'nisha@sheearn.demo': [
    {
      title: 'Hindi voiceover reel',
      description: 'A two-minute reel covering warm, instructional and announcement reads.',
      mediaUrl: 'https://portfolio.example.com/nisha/voice-reel',
      mediaType: 'link',
      skills: ['Voiceover'],
      category: 'Education',
      outcome: 'Recorded at home in a treated corner, with same-day turnaround on every booking so far.',
    },
  ],
  'sneha@sheearn.demo': [
    {
      title: 'Practice reels - three products I own',
      description: 'Speculative work made while learning.',
      mediaUrl: 'https://portfolio.example.com/sneha/practice-reels',
      mediaType: 'link',
      skills: ['Video Editing', 'Animation'],
      projectUrl: 'https://portfolio.example.com/sneha/practice-reels',
      category: 'Technology',
      outcome: 'Speculative work, not a paid campaign. It shows how I cut and pace a reel.',
    },
  ],
  'lakshmi@sheearn.demo': [
    {
      title: 'Illustration sketchbook',
      description: 'Character and botanical work from the last year, mostly ink and digital colour.',
      mediaUrl: 'https://portfolio.example.com/lakshmi/sketchbook',
      mediaType: 'link',
      skills: ['Illustration'],
      category: 'Education',
      outcome: 'Personal work, and the basis for the animation exercises I am working through now.',
    },
  ],
};
