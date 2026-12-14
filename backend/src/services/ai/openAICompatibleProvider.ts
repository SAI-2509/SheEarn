import { env } from '../../config/env';
import { ApiError } from '../../utils/ApiError';
import { AIProvider, AIRequest, AIResult } from './provider';
import { toJSONSchema } from 'zod';

/**
 * Adapter for any OpenAI-compatible /chat/completions endpoint
 * (OpenAI, Groq, OpenRouter, a local model server).
 *
 * Kept deliberately dependency-free so switching providers is only an env change:
 *   AI_PROVIDER=openai-compatible
 *   AI_API_BASE_URL=https://api.openai.com/v1
 *   AI_MODEL=gpt-4o-mini
 */
export class OpenAICompatibleProvider implements AIProvider {
  readonly name = 'openai-compatible';

  async generate<T>(request: AIRequest<T>): Promise<AIResult<T>> {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 60_000);

    try {
      const response = await fetch(`${env.ai.baseUrl.replace(/\/$/, '')}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${env.ai.apiKey}`,
        },
        body: JSON.stringify({
          model: env.ai.model,
          max_tokens: request.maxTokens ?? 4000,
          response_format: { type: 'json_object' },
          messages: [
            {
              role: 'system',
              content: `${request.system}\n\nRespond with a single JSON object matching this schema and nothing else:\n${JSON.stringify(toJSONSchema(request.schema))}`,
            },
            { role: 'user', content: request.prompt },
          ],
        }),
        signal: controller.signal,
      });

      if (response.status === 401) {
        throw ApiError.upstream('The AI service rejected our credentials. Check AI_API_KEY.');
      }
      if (response.status === 429) {
        throw ApiError.tooManyRequests('The AI service is busy right now. Please try again in a moment.');
      }
      if (response.status === 503) {
        throw ApiError.upstream('The AI service is temporarily unavailable. Please try again.');
      }
      if (!response.ok) {
        throw ApiError.upstream(`The AI service returned an error (${response.status}).`);
      }

      const body = (await response.json()) as {
        model?: string;
        choices?: { message?: { content?: string } }[];
      };
      const text = body.choices?.[0]?.message?.content;
      if (!text) throw ApiError.upstream('The AI returned an empty response.');

      const parsed = request.schema.safeParse(JSON.parse(text));
      if (!parsed.success) {
        throw ApiError.upstream('The AI returned a response we could not read. Please try again.');
      }

      return { data: parsed.data, fallback: false, provider: this.name, model: body.model };
    } catch (err) {
      if (err instanceof ApiError) throw err;
      if (err instanceof SyntaxError) {
        throw ApiError.upstream('The AI returned a response we could not read. Please try again.');
      }
      throw ApiError.upstream('We could not reach the AI service. Please try again.');
    } finally {
      clearTimeout(timer);
    }
  }
}
