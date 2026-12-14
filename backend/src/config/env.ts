import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../.env') });

function required(name: string, fallback?: string): string {
  const value = process.env[name] ?? fallback;
  if (value === undefined || value === '') {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const configuredProvider = process.env.AI_PROVIDER ?? 'openai-compatible';
if (!['anthropic', 'openai-compatible', 'mock'].includes(configuredProvider)) {
  throw new Error(`Unsupported AI_PROVIDER: ${configuredProvider}`);
}

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  port: Number(process.env.PORT ?? 4000),

  /** Blank in development triggers the in-memory MongoDB fallback. */
  mongoUri: process.env.MONGODB_URI ?? '',

  jwtSecret: required('JWT_SECRET', process.env.NODE_ENV === 'production' ? undefined : 'kalaa-dev-secret-change-me'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',

  ai: {
    provider: configuredProvider as 'anthropic' | 'openai-compatible' | 'mock',
    apiKey: process.env.AI_API_KEY ?? '',
    baseUrl: process.env.AI_API_BASE_URL ?? 'https://generativelanguage.googleapis.com/v1beta/openai',
    model: process.env.AI_MODEL ?? 'gemini-2.0-flash',
  },

  clientOrigin: process.env.CLIENT_ORIGIN ?? 'http://localhost:3000',
  affiliateWebhookSecret: process.env.AFFILIATE_WEBHOOK_SECRET ?? '',
  isProd: (process.env.NODE_ENV ?? 'development') === 'production',
};

export const isAiConfigured = () => env.ai.provider !== 'mock' && env.ai.apiKey.length > 0;
