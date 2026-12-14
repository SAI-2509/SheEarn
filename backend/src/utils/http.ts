import { Request, Response, NextFunction, RequestHandler } from 'express';

/** Every successful response has the same shape so the client never guesses. */
export function ok<T>(res: Response, data: T, status = 200) {
  return res.status(status).json({ success: true, data });
}

export function created<T>(res: Response, data: T) {
  return ok(res, data, 201);
}

export function paginated<T>(
  res: Response,
  items: T[],
  meta: { page: number; limit: number; total: number }
) {
  return res.status(200).json({
    success: true,
    data: items,
    meta: { ...meta, pages: Math.max(1, Math.ceil(meta.total / meta.limit)) },
  });
}

/** Wraps async handlers so rejected promises reach the error middleware. */
export function asyncHandler(fn: RequestHandler): RequestHandler {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
