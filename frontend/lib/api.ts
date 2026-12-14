/**
 * Thin client for the SheEarn REST API.
 *
 * Auth: the API issues a JWT and also sets it as an httpOnly cookie. In this
 * split-origin dev setup the browser client sends the token as a bearer header;
 * when the app and API share a domain in production, the cookie alone is enough
 * and the token never needs to touch client storage.
 *
 * No AI keys or secrets exist on this side of the wire - every AI call is a
 * request to our own backend.
 */

const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000';
const TOKEN_KEY = 'sheearn_token';

export class ApiError extends Error {
  status: number;
  code: string;
  details?: { field: string; message: string }[];

  constructor(status: number, message: string, code = 'ERROR', details?: { field: string; message: string }[]) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null) {
  if (typeof window === 'undefined') return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

type RequestOptions = {
  method?: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined | null>;
  signal?: AbortSignal;
};

export async function api<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${path.startsWith('/') ? path : `/${path}`}`);

  if (options.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value));
      }
    }
  }

  const token = getToken();
  const isFormData = options.body instanceof FormData;

  const response = await fetch(url.toString(), {
    method: options.method ?? 'GET',
    credentials: 'include',
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: isFormData ? (options.body as FormData) : options.body ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  }).catch(() => {
    throw new ApiError(0, 'We could not reach the server. Check that the API is running on port 4000.', 'NETWORK');
  });

  let payload: { success?: boolean; data?: T; meta?: unknown; error?: { code: string; message: string; details?: { field: string; message: string }[] } } = {};
  try {
    payload = await response.json();
  } catch {
    // Empty bodies are fine on some responses.
  }

  if (!response.ok || payload.success === false) {
    const error = payload.error;
    throw new ApiError(
      response.status,
      error?.message ?? 'Something went wrong. Please try again.',
      error?.code ?? 'ERROR',
      error?.details
    );
  }

  return payload.data as T;
}

/** Variant for list endpoints that return pagination metadata. */
export async function apiList<T>(
  path: string,
  options: RequestOptions = {}
): Promise<{ data: T[]; meta: { page: number; limit: number; total: number; pages: number } }> {
  const url = new URL(`${BASE_URL}${path}`);
  if (options.query) {
    for (const [key, value] of Object.entries(options.query)) {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
    }
  }

  const token = getToken();
  const response = await fetch(url.toString(), {
    credentials: 'include',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    signal: options.signal,
  }).catch(() => {
    throw new ApiError(0, 'We could not reach the server. Check that the API is running on port 4000.', 'NETWORK');
  });

  const payload = await response.json();
  if (!response.ok || payload.success === false) {
    throw new ApiError(response.status, payload.error?.message ?? 'Something went wrong.', payload.error?.code);
  }

  return { data: payload.data, meta: payload.meta };
}

export const API_BASE_URL = BASE_URL;

/** Uploaded files are served by the API, not by Next. */
export function mediaUrl(path: string | undefined) {
  if (!path) return '';
  if (path.startsWith('http')) return path;
  return `${BASE_URL}${path}`;
}
