import Anthropic from '@anthropic-ai/sdk';
import { zodOutputFormat } from '@anthropic-ai/sdk/helpers/zod';
import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { AIProvider, AIRequest, AIResult } from './provider';

/**
 * Anthropic Messages API provider.
 *
 * The API key is read from the server environment only - it is never sent to
 * the browser, and no frontend code imports this module.
 */
export class AnthropicProvider implements AIProvider {
  readonly name = 'anthropic';
  private client: Anthropic;

  constructor() {
    this.client = new Anthropic({
      apiKey: env.ai.apiKey,
      ...(env.ai.baseUrl && env.ai.baseUrl !== 'https://api.anthropic.com'
        ? { baseURL: env.ai.baseUrl }
        : {}),
      maxRetries: 2,
      timeout: 60_000,
    });
  }

  async generate<T>(request: AIRequest<T>): Promise<AIResult<T>> {
    try {
      const response = await this.client.messages.parse({
        model: env.ai.model,
        max_tokens: request.maxTokens ?? 4000,
        system: request.system,
        messages: [{ role: 'user', content: request.prompt }],
        output_config: { format: zodOutputFormat(request.schema) },
      });

      if (!response.parsed_output) {
        throw ApiError.upstream('The AI returned a response we could not read. Please try again.');
      }

      return {
        data: response.parsed_output as T,
        fallback: false,
        provider: this.name,
        model: response.model,
      };
    } catch (err) {
      // Typed SDK errors, most specific first.
      if (err instanceof Anthropic.AuthenticationError) {
        throw ApiError.upstream('The AI service rejected our credentials. Check AI_API_KEY.');
      }
      if (err instanceof Anthropic.RateLimitError) {
        throw ApiError.tooManyRequests('The AI service is busy right now. Please try again in a moment.');
      }
      if (err instanceof Anthropic.BadRequestError) {
        throw ApiError.badRequest('The AI could not process that request. Try rephrasing it.');
      }
      if (err instanceof Anthropic.APIError) {
        throw ApiError.upstream(`The AI service returned an error (${err.status}).`);
      }
      if (err instanceof ApiError) throw err;
      throw ApiError.upstream('We could not reach the AI service. Please try again.');
    }
  }
}
