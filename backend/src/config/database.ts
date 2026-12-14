import mongoose from 'mongoose';
import { env } from './env';

/**
 * Connects to MongoDB.
 *
 * A real MONGODB_URI is required for every environment. This prevents the API
 * from reporting successful persistence against an ephemeral database.
 */
export async function connectDatabase(): Promise<{ uri: string; ephemeral: boolean }> {
  mongoose.set('strictQuery', true);
  if (!env.mongoUri) throw new Error('MONGODB_URI is required. Configure a local MongoDB or Atlas URI in backend/.env.');
  await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 15000 });
  console.log('  MongoDB connected');
  return { uri: env.mongoUri, ephemeral: false };
}

export async function disconnectDatabase(): Promise<void> {
  await mongoose.disconnect();
}
