export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly details?: unknown;

  constructor(statusCode: number, message: string, code = 'ERROR', details?: unknown) {
    super(message);
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
    Error.captureStackTrace(this, this.constructor);
  }

  static badRequest(message: string, details?: unknown) {
    return new ApiError(400, message, 'BAD_REQUEST', details);
  }

  static unauthorized(message = 'You need to sign in to do that.') {
    return new ApiError(401, message, 'UNAUTHORIZED');
  }

  static forbidden(message = 'You do not have access to this.') {
    return new ApiError(403, message, 'FORBIDDEN');
  }

  static notFound(message = 'We could not find what you were looking for.') {
    return new ApiError(404, message, 'NOT_FOUND');
  }

  static conflict(message: string) {
    return new ApiError(409, message, 'CONFLICT');
  }

  static serviceUnavailable(message: string) {
    return new ApiError(503, message, 'SERVICE_UNAVAILABLE');
  }

  static tooManyRequests(message = 'Too many requests. Please try again shortly.') {
    return new ApiError(429, message, 'RATE_LIMITED');
  }

  static upstream(message: string, details?: unknown) {
    return new ApiError(502, message, 'UPSTREAM_ERROR', details);
  }
}
