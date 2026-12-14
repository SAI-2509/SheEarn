import { ZodSchema } from 'zod';

/**
 * One narrow interface every AI provider implements.
 *
 * Controllers only ever see this. Swapping Anthropic for another provider is a
 * change to one file plus an env var - no controller is touched.
 */
export interface AIRequest<T> {
  system: string;
  prompt: string;
  schema: ZodSchema<T>;
  maxTokens?: number;
}

export interface AIResult<T> {
  data: T;
  /** True when the response came from the offline fallback, not a live model. */
  fallback: boolean;
  provider: string;
  model?: string;
}

export interface AIProvider {
  readonly name: string;
  generate<T>(request: AIRequest<T>): Promise<AIResult<T>>;
}
