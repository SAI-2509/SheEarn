import { env, isAiConfigured } from '../../config/env';
import { AIProvider, AIRequest, AIResult } from './provider';
import { AnthropicProvider } from './anthropicProvider';
import { OpenAICompatibleProvider } from './openAICompatibleProvider';
import { ApiError } from '../../utils/ApiError';

let cached: AIProvider | null = null;

function buildProvider(): AIProvider | null {
  if (!isAiConfigured()) return null;
  switch (env.ai.provider) {
    case 'anthropic':
      return new AnthropicProvider();
    case 'openai-compatible':
      return new OpenAICompatibleProvider();
    default:
      return null;
  }
}

export function getProvider(): AIProvider | null {
  if (cached) return cached;
  cached = buildProvider();
  return cached;
}

/**
 * Runs a request through the configured server-side provider. Provider errors
 * are returned to the API so the UI never presents fabricated guidance.
 */
export async function generate<T>(
  request: AIRequest<T>,
  fallbackBuilder: () => T
): Promise<AIResult<T>> {
  const provider = getProvider();

  if (!provider) {
    throw ApiError.serviceUnavailable('AI is not configured. Add a server-side AI_API_KEY and restart the API.');
  }

  try {
    return await provider.generate(request);
  } catch (err) {
    if (err instanceof ApiError) throw err;
    throw ApiError.serviceUnavailable('The AI provider is unavailable or returned an invalid response. Please try again.');
  }
}

export { isAiConfigured };
