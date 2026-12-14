import { Request, Response } from 'express';
import { z } from 'zod';
import { User, hashPassword } from '../models/User';
import { CreatorProfile } from '../models/CreatorProfile';
import { Brand } from '../models/Brand';
import { signToken } from '../middleware/auth';
import { ApiError } from '../utils/ApiError';
import { ok, created } from '../utils/http';
import { env } from '../config/env';
import { notify } from '../services/notifications';

export const registerSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.'),
  password: z
    .string()
    .min(8, 'Use at least 8 characters.')
    .max(72, 'Passwords can be at most 72 characters.'),
  role: z.enum(['CREATOR', 'BRAND']).default('CREATOR'),
  companyName: z.string().trim().min(2).max(120).optional(),
  location: z.string().trim().max(120).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Please enter a valid email address.'),
  password: z.string().min(1, 'Please enter your password.'),
});

/**
 * Account basics every role shares: display name, location and profile photo.
 * Creators, brands and admins all use this, so the photo feature does not have
 * to be reimplemented per role.
 */
export const updateAccountSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80).optional(),
  location: z.string().max(120).optional(),
  // Set from the URL returned by POST /api/uploads. Empty string removes it.
  profileImage: z.string().max(500).optional().or(z.literal('')),
});

const COOKIE_NAME = 'sheearn_token';

function setAuthCookie(res: Response, token: string) {
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    secure: env.isProd,
    sameSite: env.isProd ? 'none' : 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/',
  });
}

async function buildSession(userId: string) {
  const user = await User.findById(userId).lean();
  if (!user) throw ApiError.notFound('Account not found.');

  const profile =
    user.role === 'CREATOR'
      ? await CreatorProfile.findOne({ userId: user._id }).lean()
      : user.role === 'BRAND'
        ? await Brand.findOne({ userId: user._id }).lean()
        : null;

  return {
    user: {
      id: String(user._id),
      name: user.name,
      email: user.email,
      role: user.role,
      profileImage: user.profileImage,
      location: user.location,
      onboardingComplete: user.onboardingComplete,
      isDemo: user.isDemo,
    },
    profile,
  };
}

export async function register(req: Request, res: Response) {
  const { name, email, password, role, companyName, location } = req.body as z.infer<
    typeof registerSchema
  >;

  if (role === 'BRAND' && !companyName) {
    throw ApiError.badRequest('Please tell us your company name.', [
      { field: 'companyName', message: 'Company name is required for brand accounts.' },
    ]);
  }

  const existing = await User.findOne({ email }).lean();
  if (existing) throw ApiError.conflict('An account with that email already exists.');

  const user = await User.create({
    name,
    email,
    passwordHash: await hashPassword(password),
    role,
    location,
    onboardingComplete: role === 'BRAND',
  });

  if (role === 'CREATOR') {
    await CreatorProfile.create({ userId: user._id, bio: '', skills: [] });
    await notify({
      userId: user._id,
      type: 'SYSTEM',
      title: 'Welcome to SheEarn',
      message: 'Tell us what you are good at and we will find opportunities that fit.',
      link: '/onboarding',
    });
  } else {
    await Brand.create({ userId: user._id, companyName: companyName!, description: '', location });
    await notify({
      userId: user._id,
      type: 'SYSTEM',
      title: 'Welcome to SheEarn',
      message: 'Post your first campaign and start receiving creator applications.',
      link: '/brand/campaigns/new',
    });
  }

  const token = signToken(String(user._id));
  setAuthCookie(res, token);
  return created(res, { token, ...(await buildSession(String(user._id))) });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as z.infer<typeof loginSchema>;

  const user = await User.findOne({ email }).select('+passwordHash');
  // Same message either way so the endpoint cannot be used to enumerate accounts.
  if (!user) throw ApiError.unauthorized('Email or password is incorrect.');

  const valid = await user.comparePassword(password);
  if (!valid) throw ApiError.unauthorized('Email or password is incorrect.');

  user.lastLoginAt = new Date();
  await user.save();

  const token = signToken(String(user._id));
  setAuthCookie(res, token);
  return ok(res, { token, ...(await buildSession(String(user._id))) });
}

export async function me(req: Request, res: Response) {
  return ok(res, await buildSession(req.user!.id));
}

export async function updateAccount(req: Request, res: Response) {
  const body = req.body as z.infer<typeof updateAccountSchema>;

  const update: Record<string, unknown> = {};
  if (body.name !== undefined) update.name = body.name;
  if (body.location !== undefined) update.location = body.location;
  if (body.profileImage !== undefined) update.profileImage = body.profileImage;

  if (Object.keys(update).length > 0) {
    await User.findByIdAndUpdate(req.user!.id, update);
  }

  return ok(res, await buildSession(req.user!.id));
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie(COOKIE_NAME, { path: '/' });
  return ok(res, { message: 'Signed out.' });
}
