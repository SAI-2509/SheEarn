import { createApp } from './app';
import { connectDatabase, disconnectDatabase } from './config/database';
import { env, isAiConfigured } from './config/env';

async function start() {
  const { ephemeral } = await connectDatabase();

  const app = createApp();

  const server = app.listen(env.port, () => {
    console.log('');
    console.log(`  SheEarn API running at http://localhost:${env.port}`);
    console.log(`  Environment : ${env.nodeEnv}`);
    console.log('  Database    : MongoDB');
    console.log(
      `  AI provider : ${isAiConfigured() ? env.ai.provider : 'not configured - using labelled fallback responses'}`
    );
    console.log('');
  });

  const shutdown = async (signal: string) => {
    console.log(`\n  ${signal} received, shutting down.`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
}

start().catch((err) => {
  console.error('Failed to start SheEarn API:', err);
  process.exit(1);
});
